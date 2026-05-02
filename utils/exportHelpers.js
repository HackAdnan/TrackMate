// // utils/exportHelpers.js
// import { formatDeadline } from "./taskHelpers";

// /**
//  * Returns tasks as a CSV string (used by both mobile Share and web download).
//  */
// export function exportToCSVString(tasks) {
//   const headers = ["Title", "Category", "Priority", "Deadline", "Status", "Created At"];
//   const rows = tasks.map((t) => [
//     `"${t.title.replace(/"/g, '""')}"`,
//     t.category,
//     t.priority,
//     t.deadline || "",
//     t.isCompleted ? "Completed" : "Pending",
//     new Date(t.createdAt).toLocaleDateString(),
//   ]);
//   return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
// }

// /**
//  * Web-only: injects a styled iframe and calls print().
//  * Called dynamically in ExportButton so it doesn't break on native.
//  */
// export function exportToPDFWeb(tasks) {
//   const rows = tasks.map((t) => {
//     const deadlineLabel = formatDeadline(t.deadline) || "—";
//     const statusColor = t.isCompleted ? "#16a34a" : "#d97706";
//     const priorityColors = { high: "#dc2626", medium: "#d97706", low: "#16a34a" };
//     return `
//       <tr>
//         <td>${escHtml(t.title)}</td>
//         <td>${t.category}</td>
//         <td style="color:${priorityColors[t.priority]};font-weight:600">${capitalize(t.priority)}</td>
//         <td>${deadlineLabel}</td>
//         <td style="color:${statusColor};font-weight:600">${t.isCompleted ? "✓ Done" : "⏳ Pending"}</td>
//       </tr>`;
//   }).join("");

//   const html = `<!DOCTYPE html><html><head><title>TodoPro Export</title>
//     <style>
//       body{font-family:Arial,sans-serif;padding:24px;color:#111}
//       h1{font-size:20px;color:#4f46e5}
//       p{font-size:12px;color:#666;margin-bottom:16px}
//       table{width:100%;border-collapse:collapse;font-size:13px}
//       th{background:#4f46e5;color:#fff;padding:8px 10px;text-align:left}
//       td{padding:7px 10px;border-bottom:1px solid #e5e7eb}
//       tr:nth-child(even) td{background:#f5f3ff}
//     </style></head><body>
//     <h1>TodoPro — Task List</h1>
//     <p>Exported on ${new Date().toLocaleString()} · ${tasks.length} task(s)</p>
//     <table><thead><tr><th>Title</th><th>Category</th><th>Priority</th><th>Deadline</th><th>Status</th></tr></thead>
//     <tbody>${rows}</tbody></table></body></html>`;

//   let iframe = document.getElementById("__todopro_print_frame");
//   if (!iframe) {
//     iframe = document.createElement("iframe");
//     iframe.id = "__todopro_print_frame";
//     iframe.style.cssText = "position:fixed;top:-9999px;left:-9999px;width:0;height:0;border:none;";
//     document.body.appendChild(iframe);
//   }
//   const doc = iframe.contentWindow.document;
//   doc.open(); doc.write(html); doc.close();
//   setTimeout(() => { iframe.contentWindow.focus(); iframe.contentWindow.print(); }, 300);
// }

// function escHtml(str) {
//   return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
// }
// function capitalize(str) {
//   return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
// }
// utils/exportHelpers.js
import { formatDeadline } from "./taskHelpers";

export function exportToCSVString(tasks) {
  const headers = ["Title", "Category", "Priority", "Deadline", "Status", "Created At"];
  const rows = tasks.map((t) => [
    `"${t.title.replace(/"/g, '""')}"`,
    t.category,
    t.priority,
    t.deadline || "",
    t.isCompleted ? "Completed" : "Pending",
    new Date(t.createdAt).toLocaleDateString(),
  ]);
  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

/**
 * Builds a styled HTML string used as the EmailJS html_body variable.
 * Shows pending tasks first, then completed — same order as the app.
 */
export function buildEmailHTML(tasks) {
  const pending   = tasks.filter((t) => !t.isCompleted);
  const completed = tasks.filter((t) =>  t.isCompleted);
  const priorityColors = { high: "#dc2626", medium: "#d97706", low: "#16a34a" };

  const renderRows = (list) =>
    list.map((t) => {
      const deadline = formatDeadline(t.deadline) || "—";
      const pColor   = priorityColors[t.priority] || "#555";
      return `<tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e5e7eb">${escHtml(t.title)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e5e7eb">${t.category}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e5e7eb;color:${pColor};font-weight:600">${capitalize(t.priority)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e5e7eb">${deadline}</td>
      </tr>`;
    }).join("");

  const section = (title, color, list) => {
    if (list.length === 0) return "";
    return `
      <h3 style="color:${color};margin:24px 0 8px">${title} (${list.length})</h3>
      <table style="width:100%;border-collapse:collapse;font-size:13px">
        <thead><tr style="background:${color}">
          <th style="color:#fff;padding:8px 10px;text-align:left">Title</th>
          <th style="color:#fff;padding:8px 10px;text-align:left">Category</th>
          <th style="color:#fff;padding:8px 10px;text-align:left">Priority</th>
          <th style="color:#fff;padding:8px 10px;text-align:left">Deadline</th>
        </tr></thead>
        <tbody>${renderRows(list)}</tbody>
      </table>`;
  };

  return `
    <div style="font-family:Arial,sans-serif;max-width:700px;margin:0 auto;color:#111">
      <div style="background:#4f46e5;padding:20px 24px;border-radius:8px 8px 0 0">
        <h1 style="color:#fff;margin:0;font-size:20px">📋 TodoPro — Task Report</h1>
        <p style="color:#c7d2fe;margin:4px 0 0;font-size:12px">
          Exported on ${new Date().toLocaleString()} · ${tasks.length} total task(s)
        </p>
      </div>
      <div style="background:#fff;padding:20px 24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px">
        <div style="margin-bottom:12px">
          <span style="background:#fef9c3;color:#92400e;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:700;margin-right:8px">
            ⏳ ${pending.length} Pending
          </span>
          <span style="background:#dcfce7;color:#166534;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:700">
            ✓ ${completed.length} Completed
          </span>
        </div>
        ${section("⏳ Pending Tasks", "#d97706", pending)}
        ${section("✅ Completed Tasks", "#16a34a", completed)}
        <p style="margin-top:24px;font-size:11px;color:#9ca3af;text-align:center">
          Sent via TodoPro · Powered by EmailJS
        </p>
      </div>
    </div>`;
}

export function exportToPDFWeb(tasks) {
  const rows = tasks.map((t) => {
    const deadlineLabel = formatDeadline(t.deadline) || "—";
    const statusColor = t.isCompleted ? "#16a34a" : "#d97706";
    const priorityColors = { high: "#dc2626", medium: "#d97706", low: "#16a34a" };
    return `<tr>
      <td>${escHtml(t.title)}</td>
      <td>${t.category}</td>
      <td style="color:${priorityColors[t.priority]};font-weight:600">${capitalize(t.priority)}</td>
      <td>${deadlineLabel}</td>
      <td style="color:${statusColor};font-weight:600">${t.isCompleted ? "✓ Done" : "⏳ Pending"}</td>
    </tr>`;
  }).join("");

  const html = `<!DOCTYPE html><html><head><title>TodoPro Export</title>
    <style>
      body{font-family:Arial,sans-serif;padding:24px;color:#111}
      h1{font-size:20px;color:#4f46e5}p{font-size:12px;color:#666;margin-bottom:16px}
      table{width:100%;border-collapse:collapse;font-size:13px}
      th{background:#4f46e5;color:#fff;padding:8px 10px;text-align:left}
      td{padding:7px 10px;border-bottom:1px solid #e5e7eb}
      tr:nth-child(even) td{background:#f5f3ff}
    </style></head><body>
    <h1>TodoPro — Task List</h1>
    <p>Exported on ${new Date().toLocaleString()} · ${tasks.length} task(s)</p>
    <table><thead><tr>
      <th>Title</th><th>Category</th><th>Priority</th><th>Deadline</th><th>Status</th>
    </tr></thead><tbody>${rows}</tbody></table>
    </body></html>`;

  let iframe = document.getElementById("__todopro_print_frame");
  if (!iframe) {
    iframe = document.createElement("iframe");
    iframe.id = "__todopro_print_frame";
    iframe.style.cssText = "position:fixed;top:-9999px;left:-9999px;width:0;height:0;border:none;";
    document.body.appendChild(iframe);
  }
  const doc = iframe.contentWindow.document;
  doc.open(); doc.write(html); doc.close();
  setTimeout(() => { iframe.contentWindow.focus(); iframe.contentWindow.print(); }, 300);
}

function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function capitalize(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}
