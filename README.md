# 🚀 Optimistic Task Board (Trello-Style Kanban)

A highly interactive task management board built with **React + Zustand** that demonstrates **Optimistic UI updates**, **rollback handling**, **drag-and-drop interactions**, and **robust client-side state management**.

This project focuses on perceived performance, resilience under network failure, and clean frontend architecture.

---

## 📌 Project Overview

This application simulates a real-world task management board similar to Trello or Kanban.

It implements:

- Optimistic UI updates (Add, Delete, Move)
- Rollback on API failure
- Drag & Drop with reordering
- Global state management using Zustand
- Local persistence
- Accessibility improvements
- Unit and integration testing
- Dockerized production build

---

## 🧠 Architecture

### Frontend Stack

- React (Vite)
- Zustand (global state)
- dnd-kit (drag and drop)
- Vitest (testing)
- Nginx (production server)
- Docker (containerization)

---

### Folder Structure

src/
├── components/
│ ├── Column.jsx
│ ├── TaskCard.jsx
│ ├── AddTaskForm.jsx
│
├── services/
│ └── mockApi.js
│
├── store/
│ └── taskStore.js
│
├── tests/
│ ├── taskStore.test.js
│ └── optimistic.test.jsx

yaml
Copy code

---

## ⚡ Optimistic UI Strategy

All mutating operations follow this pattern:

1. Capture previous state snapshot
2. Immediately update UI (optimistic update)
3. Trigger API request (simulated delay + failure rate)
4. If success → keep state
5. If failure → restore snapshot (rollback)

Example (Move Task):

```js
const previousTasks = [...get().tasks]
set({ tasks: updatedTasks })

try {
  await api.moveTaskApi(...)
} catch {
  set({ tasks: previousTasks })
}
This ensures:

Instant UI response

No inconsistent states

Proper rollback handling

Atomic state updates

💾 Local Persistence
Zustand persist middleware is used.

State is stored in:

javascript
Copy code
localStorage → task-board-storage
This ensures:

Tasks survive page refresh

Session continuity

No backend required

🎯 Features Implemented
Add Task (Optimistic)

Delete Task (Optimistic)

Move Task Between Columns (Optimistic)

Reorder Tasks Within Column

Rollback on API failure

Drag & Drop using dnd-kit

Responsive layout (mobile/tablet/desktop)

Accessible components (ARIA roles + keyboard focus)

Unit tests for store

Integration test for rollback logic

Dockerized production build

🧪 Testing
Run Tests
bash
Copy code
npx vitest
Includes:

Unit tests (Zustand store logic)

Integration test (Optimistic rollback)

🐳 Running with Docker
Build & Run
bash
Copy code
docker-compose up --build
Open:

arduino
Copy code
http://localhost
Production build is served using Nginx.

💻 Local Development
Install dependencies:

bash
Copy code
npm install
Run development server:

bash
Copy code
npm run dev
📱 Responsive Design
The layout uses CSS Grid:

Mobile (375px+) → stacked columns

Tablet (768px+) → auto-fit columns

Desktop (1280px+) → 3-column layout

♿ Accessibility Improvements
Semantic regions for columns

ARIA labels on buttons

Focus-visible outlines

Keyboard navigable elements

Screen reader-friendly headings

🚧 Known Limitations
No real backend (mock API used)

No authentication

Drag keyboard reordering limited

No animations for rollback transitions

🔮 Future Improvements
Real backend integration

User authentication

WebSocket real-time sync

Undo/Redo history stack

Animation improvements

Dark mode toggle

🏆 Why This Project Matters
This project demonstrates:

Advanced optimistic UI handling

Robust rollback architecture

Clean separation of concerns

Testable state management

Production-ready Docker deployment

Real-world frontend engineering patterns



👨‍💻 Author
shaik mahaboob subhani.
Built as part of an advanced frontend architecture challenge focusing on performance, resilience, and user experience.