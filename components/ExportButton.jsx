// // components/ExportButton.jsx
// // CSV export uses expo-sharing on mobile, direct download on web.
// // PDF export uses Share on native; window.print on web.

// import { useState } from "react";
// import { View, Text, TouchableOpacity, StyleSheet, Platform, Share, Alert } from "react-native";
// import { exportToCSVString } from "../utils/exportHelpers";

// export default function ExportButton({ tasks }) {
//   const [open, setOpen] = useState(false);

//   const handleCSV = async () => {
//     setOpen(false);
//     const csv = exportToCSVString(tasks);

//     if (Platform.OS === "web") {
//       // Web: trigger browser download
//       const blob = new Blob([csv], { type: "text/csv" });
//       const url  = URL.createObjectURL(blob);
//       const a    = document.createElement("a");
//       a.href     = url;
//       a.download = "tasks.csv";
//       a.click();
//       URL.revokeObjectURL(url);
//     } else {
//       // Mobile: share sheet
//       try {
//         await Share.share({ message: csv, title: "TodoPro Tasks" });
//       } catch (e) {
//         Alert.alert("Export failed", e.message);
//       }
//     }
//   };

//   const handlePDF = async () => {
//     setOpen(false);
//     if (Platform.OS === "web") {
//       // Web: same print-iframe technique as original
//       const { exportToPDFWeb } = await import("../utils/exportHelpers");
//       exportToPDFWeb(tasks);
//     } else {
//       Alert.alert("PDF Export", "PDF export is available on web. On mobile, use CSV export to share your tasks.");
//     }
//   };

//   if (tasks.length === 0) return null;

//   return (
//     <View style={styles.wrapper}>
//       <TouchableOpacity onPress={() => setOpen((o) => !o)} style={styles.btn}>
//         <Text style={styles.btnText}>⬇ Export</Text>
//       </TouchableOpacity>

//       {open && (
//         <View style={styles.dropdown}>
//           <TouchableOpacity onPress={handleCSV} style={styles.dropItem}>
//             <Text style={styles.dropText}>📄 Download CSV</Text>
//           </TouchableOpacity>
//           <View style={styles.divider} />
//           <TouchableOpacity onPress={handlePDF} style={styles.dropItem}>
//             <Text style={styles.dropText}>🖨 Export PDF</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper:  { position: "relative" },
//   btn: {
//     backgroundColor: "#4338ca",
//     paddingHorizontal: 14,
//     paddingVertical: 7,
//     borderRadius: 10,
//   },
//   btnText: { color: "#fff", fontWeight: "700", fontSize: 12 },
//   dropdown: {
//     position: "absolute",
//     right: 0,
//     top: 38,
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//     zIndex: 999,
//     minWidth: 160,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   dropItem: { paddingHorizontal: 16, paddingVertical: 12 },
//   dropText: { fontSize: 13, color: "#374151" },
//   divider:  { height: 1, backgroundColor: "#f3f4f6" },
// });



// components/ExportButton.jsx
// Handles: CSV download, PDF print, and Send via Email (EmailJS).
// Email modal collects recipient address, sends a styled HTML task report.

import { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  Platform, Share, Alert, Modal,
  TextInput, ActivityIndicator, Pressable,
} from "react-native";
import emailjs from "@emailjs/browser";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from "../config/emailjs";
import { exportToCSVString, buildEmailHTML } from "../utils/exportHelpers";

export default function ExportButton({ tasks }) {
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [sending,   setSending]   = useState(false);
  const [sent,      setSent]      = useState(false);

  if (tasks.length === 0) return null;

  // ── CSV ────────────────────────────────────────────────────────────────────
  const handleCSV = async () => {
    setMenuOpen(false);
    const csv = exportToCSVString(tasks);
    if (Platform.OS === "web") {
      const blob = new Blob([csv], { type: "text/csv" });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement("a");
      a.href = url; a.download = "tasks.csv"; a.click();
      URL.revokeObjectURL(url);
    } else {
      try { await Share.share({ message: csv, title: "TodoPro Tasks" }); }
      catch (e) { Alert.alert("Export failed", e.message); }
    }
  };

  // ── PDF ────────────────────────────────────────────────────────────────────
  const handlePDF = async () => {
    setMenuOpen(false);
    if (Platform.OS === "web") {
      const { exportToPDFWeb } = await import("../utils/exportHelpers");
      exportToPDFWeb(tasks);
    } else {
      Alert.alert(
        "PDF Export",
        "PDF printing is available on the web version. On mobile, use CSV or Email to share your tasks."
      );
    }
  };

  // ── Email ──────────────────────────────────────────────────────────────────
  const openEmailModal = () => {
    setMenuOpen(false);
    setSent(false);
    setRecipient("");
    setEmailOpen(true);
  };

  const handleSendEmail = async () => {
    if (!recipient.trim() || !recipient.includes("@")) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email:  recipient.trim(),
          subject:   `📋 TodoPro Task Report — ${new Date().toLocaleDateString()}`,
          html_body: buildEmailHTML(tasks),
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
    } catch (err) {
      console.error("EmailJS error:", err);
      Alert.alert(
        "Send failed",
        "Could not send the email. Check your EmailJS credentials in config/emailjs.js."
      );
    } finally {
      setSending(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <View style={styles.wrapper}>
      {/* Main button */}
      <TouchableOpacity onPress={() => setMenuOpen((o) => !o)} style={styles.btn}>
        <Text style={styles.btnText}>⬇ Export</Text>
      </TouchableOpacity>

      {/* Dropdown menu */}
      {/* {menuOpen && (
        <>
          <Pressable style={styles.overlay} onPress={() => setMenuOpen(false)} />
          <View style={styles.dropdown}>
            <TouchableOpacity onPress={handleCSV} style={styles.dropItem}>
              <Text style={styles.dropIcon}>📄</Text>
              <Text style={styles.dropText}>Download CSV</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity onPress={handlePDF} style={styles.dropItem}>
              <Text style={styles.dropIcon}>🖨</Text>
              <Text style={styles.dropText}>Export PDF</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity onPress={openEmailModal} style={styles.dropItem}>
              <Text style={styles.dropIcon}>✉️</Text>
              <Text style={styles.dropText}>Send via Email</Text>
            </TouchableOpacity>
          </View>
        </>
      )} */}
      {/* Dropdown menu (FIXED using Modal) */}
{menuOpen && (
  <Modal transparent animationType="fade">
    <Pressable
      style={{ flex: 1 }}
      onPress={() => setMenuOpen(false)}
    >
      <View
        style={{
          position: "absolute",
          top: 70,   // adjust if needed
          right: 20, // adjust if needed
          backgroundColor: "#fff",
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#e5e7eb",
          minWidth: 180,
          paddingVertical: 6,
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.12,
          shadowRadius: 10,
        }}
      >
        <TouchableOpacity onPress={handleCSV} style={styles.dropItem}>
          <Text style={styles.dropIcon}>📄</Text>
          <Text style={styles.dropText}>Download CSV</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={handlePDF} style={styles.dropItem}>
          <Text style={styles.dropIcon}>🖨</Text>
          <Text style={styles.dropText}>Export PDF</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity onPress={openEmailModal} style={styles.dropItem}>
          <Text style={styles.dropIcon}>✉️</Text>
          <Text style={styles.dropText}>Send via Email</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  </Modal>
)}

      {/* Email Modal */}
      <Modal
        visible={emailOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setEmailOpen(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => !sending && setEmailOpen(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>

            {sent ? (
              /* ── Success state ── */
              <View style={styles.successWrap}>
                <Text style={styles.successIcon}>✅</Text>
                <Text style={styles.successTitle}>Email Sent!</Text>
                <Text style={styles.successSub}>
                  Task report delivered to{"\n"}{recipient}
                </Text>
                <TouchableOpacity
                  onPress={() => setEmailOpen(false)}
                  style={styles.doneBtn}
                >
                  <Text style={styles.doneBtnText}>Done</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* ── Input state ── */
              <>
                <Text style={styles.modalTitle}>✉️  Send Task Report</Text>
                <Text style={styles.modalSub}>
                  Sends all {tasks.length} tasks (pending + completed) as a styled HTML email.
                </Text>

                <Text style={styles.inputLabel}>Recipient Gmail address</Text>
                <TextInput
                  value={recipient}
                  onChangeText={setRecipient}
                  placeholder="example@gmail.com"
                  placeholderTextColor="#9ca3af"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.emailInput}
                  editable={!sending}
                />

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    onPress={() => setEmailOpen(false)}
                    style={styles.cancelBtn}
                    disabled={sending}
                  >
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleSendEmail}
                    style={[styles.sendBtn, sending && styles.sendBtnDisabled]}
                    disabled={sending}
                  >
                    {sending ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <Text style={styles.sendBtnText}>Send Email</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </>
            )}

          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {

  position: "relative",
  overflow: "visible", // important for dropdown to overflow outside
  zIndex: 1000,       // 🔥 important
  elevation: 1000,    // 🔥 Android/native
},

  btn: {
    backgroundColor: "#4338ca",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  overlay: {
    position: "absolute",
    top: -9999, left: -9999,
    right: -9999, bottom: -9999,
    zIndex: 998,
  },
  dropdown: {
  position: "absolute",
  right: 0,
  top: 38,
  backgroundColor: "#fff",
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#e5e7eb",

  zIndex: 9999,       // 🔥 increase a lot
  elevation: 9999,    // 🔥 required for Android

  minWidth: 175,
  shadowColor: "#000",
  shadowOpacity: 0.12,
  shadowRadius: 10,
},
  dropItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  dropIcon: { fontSize: 15 },
  dropText: { fontSize: 13, color: "#374151", fontWeight: "500" },
  divider:  { height: 1, backgroundColor: "#f3f4f6" },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
  },
  modalTitle: { fontSize: 16, fontWeight: "700", color: "#1f2937", marginBottom: 6 },
  modalSub:   { fontSize: 12, color: "#6b7280", marginBottom: 16, lineHeight: 18 },
  inputLabel: { fontSize: 12, color: "#374151", fontWeight: "600", marginBottom: 6 },
  emailInput: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: "#1f2937",
    marginBottom: 20,
  },
  modalActions: { flexDirection: "row", gap: 10 },
  cancelBtn: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelBtnText: { color: "#374151", fontWeight: "600", fontSize: 13 },
  sendBtn: {
    flex: 1,
    backgroundColor: "#4f46e5",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: { opacity: 0.6 },
  sendBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },

  // Success
  successWrap:  { alignItems: "center", paddingVertical: 12 },
  successIcon:  { fontSize: 40, marginBottom: 12 },
  successTitle: { fontSize: 18, fontWeight: "700", color: "#1f2937", marginBottom: 6 },
  successSub:   { fontSize: 13, color: "#6b7280", textAlign: "center", lineHeight: 20, marginBottom: 20 },
  doneBtn: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 32,
    paddingVertical: 11,
    borderRadius: 10,
  },
  doneBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
