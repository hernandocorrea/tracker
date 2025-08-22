# To-Do List Application - Gemini Context

This file summarizes the current state and key features of the To-Do List application developed with Gemini.

## Current State

The application is a client-side To-Do List with the following functionalities:

*   **Task and Sub-task Management:** Users can add, remove, and edit tasks and sub-tasks.
*   **Persistence:** All data (tasks, sub-tasks, and title) is saved in the browser's `localStorage`.
*   **User Interface:**
    *   **Dark Mode:** Enabled by default.
    *   **Editable Elements:** The main title, task text, and sub-task text are all editable by clicking on them.
    *   **Input Fields:** Tasks are added by typing in an input field and pressing Enter. Sub-tasks are added via an always-visible input field below each main task.
    *   **Delete Buttons:** Tasks and sub-tasks can be deleted using dedicated buttons.
*   **High Priority Sub-tasks:**
    *   Sub-tasks can be marked as high priority using a star icon.
    *   A dedicated sidebar displays all high-priority sub-tasks, grouped by their parent task.
    *   High-priority sub-tasks in the sidebar can also be deleted.
*   **Local Storage Usage Bar:** A progress bar visually indicates the current `localStorage` usage and remaining percentage.
*   **Favicon:** A custom favicon is set for the application.

## Key Decisions/Features Implemented

*   **Client-side only:** No backend or `npm`/`Node.js` required.
*   **`localStorage` for data storage:** Chosen for simplicity and browser-based persistence.
*   **Dynamic UI updates:** All changes (add, remove, edit, priority toggle) trigger re-rendering of relevant parts of the UI.
*   **Error Handling:** Basic error logging for sub-task deletion issues.

## Next Steps / Known Issues

*   The application is currently functional based on the last successful interaction.
*   Further enhancements could include drag-and-drop reordering, due dates, or more advanced filtering/sorting options.
