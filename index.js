let tasks = [];

function addTask(text) {
    const id = tasks.length + 1;
    const task = { id, text, done: false };
    tasks.push(task);
    return task;
}

function listTasks() {
    return tasks.slice();
}

if (require.main === module) {
    addTask("Buy milk");
    addTask("Read a book");
    console.log(listTasks());
}

module.exports = { addTask, listTasks };
