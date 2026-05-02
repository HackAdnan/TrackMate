# TodoPro — Mermaid Diagram Code
## Software Re-Engineering Project | FAST-NUCES | May 2026

Copy each block into https://mermaid.live to render.

---

## Diagram 1 — Original System Architecture (Phase 1 — Buggy Web App)

> Red node = monolithic App.jsx (all concerns mixed).
> Yellow = Express server requiring manual startup.
> Hardcoded `localhost:3001` and CORS failure path are shown explicitly.

```mermaid
graph TD
  User[Browser / User]
  User -->|DOM Events| APP[App.jsx\n171 lines — ALL concerns mixed]
  APP -->|renders| NB[Navbar.jsx\nstatic — no props]
  APP -->|renders| Form[Input + Button\ninline JSX]
  APP -->|renders| List[Task List\ninline .map]
  APP -->|useState| S1[todo: string]
  APP -->|useState| S2[todos: Array]
  APP -->|useState| S3[showFinished: bool]
  APP -->|fetch — hardcoded localhost:3001| API[api.js]
  API -->|HTTP — CORS errors outside localhost| EXP[Express Server\nport 3001 — separate process]
  EXP -->|better-sqlite3 — fails on Windows| DB[(SQLite\ntasks.db)]

  style APP fill:#FCA5A5,stroke:#DC2626,color:#000000
  style EXP fill:#FCD34D,stroke:#D97706,color:#000000
  style DB  fill:#D1FAE5,stroke:#059669,color:#000000
```

---

## Diagram 2 — Re-engineered System Architecture (Phase 2 — TodoPro Final)

> Four colour-coded architectural layers.
> All data flows top-to-bottom; events flow bottom-to-top.
> No Presentation component reaches Firestore directly.

```mermaid
graph TD
  User[Mobile or Browser User]
  User --> PRES

  subgraph PRES[Presentation Layer]
    NB2[Navbar.jsx]
    TF[TaskForm.jsx]
    SF[SearchFilter.jsx]
    TL[TaskList.jsx]
    TI[TaskItem.jsx]
    EB[ExportButton.jsx]
    TL --> TI
  end

  subgraph ORC[Orchestration — index.tsx]
    IDX[app/tabs/index.tsx\nthin wiring only]
  end

  subgraph STATE[State / Domain Layer]
    CTX[TaskContext.js\nuseReducer + Firestore triggers]
    UTK[useTasks.js\nuseContext wrapper]
    UF[useFilter.js\nsearch + filter + stats]
  end

  subgraph SVC[Service / Infrastructure Layer]
    TS[taskService.js\nFirestore CRUD]
    TH[taskHelpers.js\npure functions]
    EH[exportHelpers.js\nCSV + email + PDF]
    FB[config/firebase.js]
    EJ[config/emailjs.js]
  end

  CLOUD[(Firebase Firestore\ncloud — real-time)]
  EMAIL[EmailJS\nclient-side email]

  PRES --> ORC
  ORC --> STATE
  STATE --> SVC
  TS --> FB
  FB --> CLOUD
  CLOUD -->|real-time listener| CTX
  EH --> EJ
  EJ --> EMAIL

  style PRES  fill:#EEF2FF,stroke:#3B4FD9,color:#000000
  style ORC   fill:#DBEAFE,stroke:#1D4ED8,color:#000000
  style STATE fill:#D1FAE5,stroke:#059669,color:#000000
  style SVC   fill:#FEF3C7,stroke:#D97706,color:#000000
```

---

## Diagram 3 — Task Creation Data Flow (Sequence Diagram)

> Illustrates the **optimistic UI pattern**: the UI updates immediately via the
> local reducer, while the Firestore write happens asynchronously.
> This eliminates perceived latency without risking data inconsistency.

```mermaid
sequenceDiagram
  participant U  as User
  participant TF as TaskForm
  participant UT as useTasks
  participant TC as TaskContext
  participant TR as taskReducer
  participant TS as taskService
  participant FS as Firebase Firestore

  U->>TF: Tap Add Task
  TF->>UT: addTask(formData)
  UT->>TC: dispatch ADD_TASK
  TC->>TR: taskReducer(state, action)
  TR-->>TC: newState (optimistic)
  TC-->>TF: re-render with new task
  Note over TF,TC: UI updates immediately — no wait
  TC->>TS: taskService.addTask(task)
  TS->>FS: addDoc(collection, task)
  FS-->>TS: DocumentReference
  TS-->>TC: resolved
  Note over TS,FS: Async Firestore write completes in background
```

---

## Diagram 4 — EmailJS Integration Flow (Sequence Diagram)

> EmailJS operates **entirely client-side** — no backend server in this flow.
> HTML is built locally in `exportHelpers.js` and delivered via the EmailJS
> gateway to the connected Gmail service.

```mermaid
sequenceDiagram
  participant U  as User
  participant EB as ExportButton
  participant EH as exportHelpers
  participant EJ as EmailJS SDK
  participant GM as Gmail Service
  participant R  as Recipient

  U->>EB: Tap Send via Email
  EB->>U: Show email input modal
  U->>EB: Enter recipient address + confirm
  EB->>EH: buildEmailHTML(tasks)
  EH-->>EB: Styled HTML string (two tables)
  EB->>EJ: emailjs.send(serviceId, templateId, params)
  Note over EJ: params = { to_email, subject, html_body }
  Note over EJ: Template uses {{{html_body}}} — triple braces for raw HTML
  EJ->>GM: Route via connected Gmail service
  GM->>R: Deliver styled HTML email
  EJ-->>EB: success response
  EB->>U: Show success confirmation state
```

---

## Diagram 5 — SCORE/RM Layer Mapping (Flowchart)

> Maps each SCORE/RM layer to the concrete action taken in this project.
> Top six layers = reverse engineering direction.
> Bottom two layers = forward engineering direction.

```mermaid
flowchart LR
  subgraph RE[Reverse Engineering Direction]
    E1[Encapsulation\nBaseline + git recovery]
    E2[Transformation\nRemove Express + fix CORS]
    E3[Normalization\nFix boolean bug + split Context]
    E4[Interpretation\nAnnotate + name modules]
    E5[Abstraction\nIdentify Task, Service, State objects]
    E6[Causation\nDefine requirements for Phase 2]
    E1 --> E2 --> E3 --> E4 --> E5 --> E6
  end

  subgraph FE[Forward Engineering Direction]
    F1[Regeneration\nExpo + Firebase + EmailJS]
    F2[Certification\nTest all platforms + validate schema]
    F1 --> F2
  end

  E6 --> F1

  style RE fill:#EEF2FF,stroke:#3B4FD9,color:#000000
  style FE fill:#D1FAE5,stroke:#059669,color:#000000
```

---

## Diagram 6 — Export Feature Decision Tree

> Platform-conditional logic in `ExportButton.jsx`.

```mermaid
flowchart TD
  Start([User taps Export])
  Start --> ChooseFormat{Choose format}

  ChooseFormat -->|CSV| CSV_Check{Platform?}
  CSV_Check -->|Mobile| CSV_Share[Share.share native sheet]
  CSV_Check -->|Web| CSV_Download[Browser file download]

  ChooseFormat -->|PDF| PDF_Check{Platform?}
  PDF_Check -->|Mobile| PDF_Alert[Alert: use web version]
  PDF_Check -->|Web| PDF_Print[iframe + window.print]

  ChooseFormat -->|Email| Email_Modal[Show email input modal]
  Email_Modal --> Build[buildEmailHTML tasks]
  Build --> Send[emailjs.send with html_body]
  Send --> Success[Show success state]

  style Start   fill:#1E3A8A,color:#ffffff
  style Success fill:#059669,color:#ffffff
  style PDF_Alert fill:#FCA5A5,color:#000000
```
