**Task Tracker Application**

# Overview
This project is a web based Task Tracker application developed using HTML, CSS, TypeScript, Node.js, and Browser local storage. The application allows user to manage daily tasks efficiently through a simple and intutive interface.
The project was initially developed with core task management features such as adding, viewing,, completing, and deleting tasks. It was then enhanced with keyboard support, persistent storage and advanced drag and drop functionality, enabling users to record tasks while maintaining the updated order across browser sessions.

# Technology Used
HTML
CSS
TypeScript
Node.js
Browser Local Storage
Visual Studio Code

# Project Structure
|
|-----src
|    |---app.ts
|    |---style.css
|
|-----dist
|----|---app.js
|
|-----index.html
|-----package.json
|-----tsconfig.json

# Features Implemented 

## Task Management 
The application provides complete task management functionality including:
Add a new task
Mark task as completed
Delete Task
Persist tasks using browser local storage

## Drag and Drop Reordering
Adavanced drag and drop functionality was implemented to allow users to rearrange tasks dynamically.
Users can:
Drag an existing task
Drop the task at new position
Instantly see the updated order
Save the new order automatically

## Touch Device Support
Touch interaction support was added to ensure compatibility with: Mobile devices, Tablets
This allows task reordering using touch gestures in addition to mouse or trackpad interactions.


# Functional Workflow

## Adding a task
## Completing a task
## Deleting a task
## Reordering tasks

## Local storage implementation
The application uses Browser local storage as its storage mechanism. Each task is stored in JSON format.

## Drag and Drop implementation
Drag and Drop functionality was implemented using native browser drag events

## Mouse and Trackpad support
The following events are used:
dragstart
dragover
dragleave
drop
dragend

## Touch Support
The following events are used:
touchstart
touchend
These events enable task reordering on touch enabled devices

The application handles several scenarios to ensure stability.
 
## Task Input Validation
 
Empty tasks are not allowed.
Users receive an alert if they attempt to add a blank task.
 
## Drag and Drop Validation
 
The application safely handles:
 
Reordering multiple times
Dropping in the same position
Dragging completed tasks
Dragging after deleting tasks
Rapid drag operations
Dragging when only one task exists
No task duplication
No task loss
Boundary protection during drag operations
 
## Data Integrity
 
The application ensures:
 
No duplicate tasks are created during reordering.
Completed status remains unchanged after dragging.
Task order is preserved after page refresh.

 
# Test Scenarios Verified
 
The following scenarios were validated during development:
 
## Task Operations
 
Add a task
View tasks
Complete a task
Delete a task
Refresh and verify persistence
 
## Drag and Drop Operations
 
Drag first task to last position
Drag last task to middle position
Reorder tasks multiple times
Drop task into original position
Drag completed task
Drag after deleting another task
Perform rapid drag operations
Reload immediately after drop
 
## Edge Cases
 
Attempt drag with only one task
Attempt drag with no tasks
Verify no duplicate tasks after reorder
Verify no missing tasks after reorder
Verify complete and delete buttons continue functioning correctly
 
## Cross Platform Validation
 
The implementation was designed to work consistently on:
 
Chromium-based browsers
Firefox
WebKit-based browsers
 
## Touch Device Validation
 
The implementation supports:
 
Mobile phones
Tablets
Touch-enabled devices

 
# Setup Instructions
 
## Install Dependencies
 
npm install
 
## Compile TypeScript
 
npx tsc
 
## Launch Application
 
Run using VS Code Live Server.

 
# Future Improvements
 
Possible enhancements include:
 
Task categories
Due dates
Priority levels
Search functionality
Multi-list task boards

 
# Conclusion
 
This project successfully implements a fully functional Task Tracker application with persistent storage, task completion management, deletion functionality, keyboard shortcuts, and drag-and-drop task reordering. The application maintains task order and status across browser refreshes and supports both traditional desktop interactions and touch-based devices, providing a complete and user-friendly task management experience.
