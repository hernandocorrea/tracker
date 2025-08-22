document.addEventListener('DOMContentLoaded', () => {
    const newTaskInput = document.getElementById('new-task');
    const todoListTitle = document.getElementById('todo-list-title');

    // Load title from localStorage
    const savedTitle = localStorage.getItem('todoListTitle');
    if (savedTitle) {
        todoListTitle.textContent = savedTitle;
    } else {
        localStorage.setItem('todoListTitle', 'To-Do List');
    }
    
    const taskList = document.getElementById('task-list');
    const highPriorityList = document.getElementById('high-priority-list');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        updateProgressBar(); // Update progress bar after saving
    };

    const progressBarFill = document.getElementById('progress-bar-fill');
    const progressBarText = document.getElementById('progress-bar-text');
    const MAX_LOCAL_STORAGE_BYTES = 5 * 1024 * 1024; // 5 MB

    const calculateLocalStorageSize = () => {
        let totalBytes = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const value = localStorage.getItem(key);
            totalBytes += (key.length + value.length) * 2; // UTF-16
        }
        return totalBytes;
    };

    const updateProgressBar = () => {
        const currentBytes = calculateLocalStorageSize();
        const percentage = (currentBytes / MAX_LOCAL_STORAGE_BYTES) * 100;

        progressBarFill.style.width = `${percentage}%`;
        const remainingPercentage = (100 - percentage).toFixed(2);
        progressBarText.textContent = `${(currentBytes / 1024).toFixed(2)} KB / ${(MAX_LOCAL_STORAGE_BYTES / (1024 * 1024)).toFixed(2)} MB Used (${remainingPercentage}% Remaining)`;

        // Optional: Change color if nearly full
        if (percentage > 80) {
            progressBarFill.style.backgroundColor = '#ffc107'; // Warning color
        } else if (percentage > 95) {
            progressBarFill.style.backgroundColor = '#dc3545'; // Danger color
        } else {
            progressBarFill.style.backgroundColor = '#4CAF50'; // Default green
        }
    };

    const renderTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const taskItem = document.createElement('li');
            taskItem.className = 'task-item';
            taskItem.dataset.index = index; // Add index as a data attribute

            const taskHeader = document.createElement('div');
            taskHeader.className = 'task-header';

            const taskText = document.createElement('span');
            taskText.textContent = task.text;
            taskHeader.appendChild(taskText);

            taskText.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent task item click from interfering
                makeEditable(taskText, task.text, (newText) => {
                    tasks[index].text = newText;
                    saveTasks();
                    renderTasks(); // Re-render to update UI
                });
            });

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            taskHeader.appendChild(deleteBtn);

            taskItem.appendChild(taskHeader);

            const subtaskList = document.createElement('ul');
            subtaskList.className = 'sub-task-list';
            task.subtasks.forEach((subtask, subIndex) => {
                const subtaskItem = document.createElement('li');
                subtaskItem.className = 'sub-task-item';
                subtaskItem.dataset.subIndex = subIndex; // Add sub-index as a data attribute
                const priorityBtn = document.createElement('button');
                priorityBtn.className = `priority-toggle-btn ${subtask.isHighPriority ? 'active' : ''}`;
                priorityBtn.innerHTML = '&#9733;'; // Star character
                subtaskItem.appendChild(priorityBtn);

                const subtaskSpan = document.createElement('span');
                subtaskSpan.textContent = subtask.text;
                subtaskItem.appendChild(subtaskSpan);

                const deleteSubtaskBtn = document.createElement('button');
                deleteSubtaskBtn.className = 'delete-subtask-btn';
                deleteSubtaskBtn.textContent = 'Delete';
                subtaskItem.appendChild(deleteSubtaskBtn);

                if (subtask.isHighPriority) {
                    subtaskItem.classList.add('high-priority-subtask');
                }

                subtaskSpan.addEventListener('click', (e) => {
                    e.stopPropagation(); // Prevent subtask item click from interfering
                    makeEditable(subtaskSpan, subtask.text, (newText) => {
                        tasks[index].subtasks[subIndex].text = newText;
                        saveTasks();
                        renderTasks(); // Re-render to update UI
                        renderHighPrioritySubtasks(); // Update high priority list
                    });
                });
                subtaskList.appendChild(subtaskItem);
            });
            taskItem.appendChild(subtaskList);

            const subtaskInput = document.createElement('input');
            subtaskInput.type = 'text';
            subtaskInput.className = 'subtask-input';
            subtaskInput.placeholder = 'Add a subtask...';
            subtaskInput.dataset.taskIndex = index;
            taskItem.appendChild(subtaskInput);

            taskList.appendChild(taskItem);
        });
    };

    const renderHighPrioritySubtasks = () => {
        highPriorityList.innerHTML = '';
        tasks.forEach((task, taskIndex) => {
            // Only add a header if there are high-priority subtasks for this task
            const highPrioritySubtasksForTask = task.subtasks.filter(subtask => subtask.isHighPriority);

            if (highPrioritySubtasksForTask.length > 0) {
                const groupHeader = document.createElement('h3');
                groupHeader.className = 'high-priority-group-header';
                groupHeader.textContent = task.text;
                highPriorityList.appendChild(groupHeader);

                highPrioritySubtasksForTask.forEach((subtask, subIndex) => {
                    const li = document.createElement('li');
                    li.className = 'sub-task-item'; // Apply sub-task-item class
                    li.dataset.taskIndex = taskIndex;
                    li.dataset.subIndex = subIndex;

                    const subtaskSpan = document.createElement('span');
                    subtaskSpan.textContent = subtask.text; // Only subtask text here
                    li.appendChild(subtaskSpan);

                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'delete-subtask-btn';
                    deleteBtn.textContent = 'Delete';
                    deleteBtn.dataset.taskIndex = taskIndex; // Add data attributes
                    deleteBtn.dataset.subIndex = subIndex; // Add data attributes
                    li.appendChild(deleteBtn);

                    highPriorityList.appendChild(li);
                });
            }
        });
    };

            

    const editTitle = () => {
        const currentTitle = todoListTitle.textContent;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentTitle;
        input.className = 'title-edit-input'; // Add a class for styling

        todoListTitle.replaceWith(input);
        input.focus();

        const saveTitle = () => {
            const newTitle = input.value.trim();
            if (newTitle) {
                todoListTitle.textContent = newTitle;
                localStorage.setItem('todoListTitle', newTitle);
            } else {
                todoListTitle.textContent = 'To-Do List'; // Revert to default if empty
                localStorage.setItem('todoListTitle', 'To-Do List');
            }
            input.replaceWith(todoListTitle);
        };

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveTitle();
            }
        });

        input.addEventListener('blur', saveTitle);
    };

    const makeEditable = (element, initialText, saveCallback, inputClass = 'editable-input') => {
        const input = document.createElement('input');
        input.type = 'text';
        input.value = initialText;
        input.className = inputClass;

        element.replaceWith(input);
        input.focus();

        const handleSave = () => {
            const newText = input.value.trim();
            if (newText) {
                saveCallback(newText);
            } else {
                saveCallback(initialText); // Revert to original if empty
            }
            input.replaceWith(element);
        };

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleSave();
            } else if (e.key === 'Escape') {
                input.replaceWith(element); // Cancel editing
            }
        });

        input.addEventListener('blur', handleSave);
    };

    const addTask = () => {
        const taskText = newTaskInput.value.trim();
        if (taskText) {
            tasks.push({ text: taskText, subtasks: [] });
            newTaskInput.value = '';
            saveTasks();
            renderTasks();
        }
    };

    const deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        renderHighPrioritySubtasks(); // Update high priority list after task deletion
    };

    

    const deleteSubtask = (taskIndex, subtaskIndex) => {
        if (tasks[taskIndex] && tasks[taskIndex].subtasks) { // Add check here
            tasks[taskIndex].subtasks.splice(subtaskIndex, 1);
            saveTasks();
            renderTasks();
            renderHighPrioritySubtasks(); // Ensure high priority list is updated
        } else {
            // Log an error or handle the case where task or subtasks are not found
            console.error('Attempted to delete a subtask from a non-existent task or subtask list.');
            // Re-render to clean up potentially stale UI elements
            renderTasks();
            renderHighPrioritySubtasks();
        }
    };

    newTaskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const taskItem = target.closest('.task-item');
        if (!taskItem) return;
        const taskIndex = parseInt(taskItem.dataset.index, 10);

        if (target.classList.contains('delete-btn')) {
            deleteTask(taskIndex);
        } else if (target.classList.contains('delete-subtask-btn')) {
            const subtaskItem = target.closest('.sub-task-item');
            if (!subtaskItem) return;
            const subtaskIndex = parseInt(subtaskItem.dataset.subIndex, 10);
            deleteSubtask(taskIndex, subtaskIndex);
        } else if (target.classList.contains('priority-toggle-btn')) {
            const subtaskItem = target.closest('.sub-task-item');
            if (!subtaskItem) return;
            const subtaskIndex = parseInt(subtaskItem.dataset.subIndex, 10);
            tasks[taskIndex].subtasks[subtaskIndex].isHighPriority = !tasks[taskIndex].subtasks[subtaskIndex].isHighPriority;
            saveTasks();
            renderTasks();
            renderHighPrioritySubtasks();
        }
    });

    taskList.addEventListener('keydown', (e) => {
        const target = e.target;
        if (target.classList.contains('subtask-input') && e.key === 'Enter') {
            const taskIndex = parseInt(target.dataset.taskIndex, 10);
            const subtaskText = target.value.trim();
            if (subtaskText) {
                tasks[taskIndex].subtasks.push({ text: subtaskText, isHighPriority: false });
                saveTasks();
                renderTasks();
                renderHighPrioritySubtasks(); // Update high priority list
            }
        }
    });

    highPriorityList.addEventListener('click', (e) => {
        const target = e.target;
        if (target.classList.contains('delete-subtask-btn')) {
            const taskIndex = parseInt(target.dataset.taskIndex, 10);
            const subIndex = parseInt(target.dataset.subIndex, 10);
            deleteSubtask(taskIndex, subIndex);
        }
    });

    // Dark Mode
    document.body.classList.add('dark-mode');

    todoListTitle.addEventListener('click', editTitle);

    renderTasks();
    renderHighPrioritySubtasks(); // Initial update for high priority list
    updateProgressBar(); // Initial update
});
