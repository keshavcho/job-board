TALENTFLOW – A MINI HIRING PLATFORM

📑 Table of Contents

1. 📌 Overview
2. 💼 Core Flows Implemented
3. 🌐 Data & API Simulation
4. 📊 Seed Data
5. ⚙️ Tech Stack
6. 📂 Project Structure
7. 🚀 Key Deliverables
8. 📝 Evaluation Criteria
9. 🔑 Challenges Faced & Learnings
10. ✅ Conclusion


📌 Overview
TALENTFLOW is a mini hiring platform built from scratch with React and Vite. 
It allows HR teams to manage jobs, candidates, and assessments effectively. 
The primary goal was to simulate real-world hiring workflows entirely on the front-end.

💼 Core Flows Implemented
• Jobs Board – Create, edit, archive, reorder jobs with validation and drag-and-drop support.
• Job Deep Linking – Access jobs directly via /jobs/:jobId.
• Candidates – Virtualized list of 1000+ candidates with search and filters.
• Candidate Profile – Timeline of status changes with kanban-style drag-and-drop stage transitions.
• Notes & Mentions – Attach notes with @mentions (local suggestions).
• Assessments – Job-specific quizzes/forms with multiple question types and live preview.
• Form Runtime – Validation rules, conditional logic, and file upload stubs.

🌐 Data & API Simulation
The project uses MSW/MirageJS to simulate REST APIs for jobs, candidates, and assessments. 
Persistence is handled locally using IndexedDB via Dexie/localForage. 
Artificial latency (200–1200ms) and error rates (5–10%) were introduced to mimic real-world API conditions and to test optimistic UI rollback.

📊 Seed Data
• 25 jobs with mixed active/archived status.
• 1,000 candidates distributed across jobs and hiring stages.
• 3+ assessments with 10+ questions each.

⚙️ Tech Stack
• Frontend: React, TypeScript, Vite
• Styling: Tailwind CSS
• Routing: React Router
• API Simulation: MirageJS / MSW
• Persistence: IndexedDB (Dexie/localForage)

📂 Project Structure
• src/components/ – Reusable UI components.
• src/pages/ – Page-level components (Jobs, Candidates, Assessments).
• src/services/ – API simulation and persistence logic.
• src/App.tsx – Root component and router setup.
• src/main.tsx – Entry point, rendering the React app.

🚀 Key Deliverables
• Deployed App Link Vercel.
• GitHub Repository with complete codebase.
• README with setup, architecture decisions, and issues faced.

📝 Evaluation Criteria
• Code Quality and Readability
• App Structure and Modularity
• Functionality Coverage (Jobs, Candidates, Assessments)
• UI/UX and Responsiveness
• State Management
• Deployment and Documentation


🔑 Challenges Faced & Learnings
• Handling optimistic updates and rollback logic for job reordering.
• Simulating latency and error conditions to mimic real-world APIs.
• Ensuring smooth drag-and-drop UX for candidates and jobs.
• Managing large data sets (1000+ candidates) with virtualization for performance.
• Designing reusable components adaptable to multiple workflows.
• Key learning: Importance of state management and persistence strategies.

✅ Conclusion
This project shows how a front-end only application can simulate complex hiring workflows realistically. 
By combining API simulation, IndexedDB persistence, and React best practices, TALENTFLOW demonstrates a scalable approach to building modern HR tools. 
The hands-on experience from scratch significantly improved my skills in React, system design, and frontend architecture.

