# Todo List

A clean, responsive todo app for adding and managing daily tasks in the browser.

## Features

- Add and delete tasks
- Mark tasks as active or completed
- Filter tasks by All, Active, or Completed
- Clear all completed tasks
- Track daily completion progress
- Save tasks automatically with browser local storage
- Responsive layout for desktop and mobile

## Getting Started

No build tools or dependencies are required.

### Run locally

From the project directory, start a local HTTP server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in your browser.

## Usage

1. Enter a task in the input field.
2. Select **+** or press Enter to add it.
3. Use the circle button to mark a task complete.
4. Use the trash button to delete a task.
5. Use the filter buttons to view All, Active, or Completed tasks.
6. Select **Clear completed** to remove completed tasks.

Tasks are stored in the browser under the `todo-list-items` local storage key.

## Project Structure

```text
todo-list/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

