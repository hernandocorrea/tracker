# To-Do List Application

A simple, client-side to-do list application designed to help you manage your tasks and sub-tasks efficiently. It features a clean interface, persistent storage, and a focus on essential functionalities.

## Features

*   **Add/Remove Tasks:** Easily add new main tasks to your list and remove them when completed.
*   **Add/Remove Sub-tasks:** Organize your tasks further by adding sub-tasks under each main task.
*   **Editable Text:** Click on any task, sub-task, or even the main title to edit its text directly.
*   **Dark Mode:** The application defaults to a dark mode theme for a comfortable viewing experience.
*   **Local Storage Persistence:** All your tasks and sub-tasks are automatically saved in your browser's local storage, so your data remains even after closing and reopening the tab.
*   **High Priority Sub-task Tracking:** Mark important sub-tasks as high priority, and view them separately in a dedicated sidebar.
*   **Local Storage Usage Progress Bar:** Keep an eye on your local storage consumption with a visual progress bar, showing used space and remaining percentage.

## Setup

This is a client-side application and does not require any backend setup or `npm`/`Node.js` dependencies.

To run the application:

1.  **Clone or download** this repository to your local machine.
2.  **Open `index.html`** directly in your web browser.

Alternatively, for a local server environment (which can sometimes resolve browser security restrictions for local files):

1.  Navigate to the project root directory in your terminal.
2.  Run a simple Python web server:
    ```bash
    python3 -m http.server 8000
    ```
3.  Open your web browser and go to `http://localhost:8000`.

## Usage

*   **Adding a Task:** Type your task in the input field at the top and press `Enter`.
*   **Adding a Sub-task:** Below each main task, there's an input field. Type your sub-task and press `Enter`.
*   **Editing Text:** Click on the main title, a task, or a sub-task to make it editable. Press `Enter` or click outside the input field to save your changes.
*   **Deleting Tasks/Sub-tasks:** Click the `Delete` button next to the item you wish to remove.
*   **Marking High Priority Sub-tasks:** Click the star icon (&#9733;) next to a sub-task to toggle its high-priority status. High-priority sub-tasks will appear in the right-hand sidebar.

Enjoy organizing your tasks!