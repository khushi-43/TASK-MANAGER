document.addEventListener('DOMContentLoaded', async () => {
  const taskList = document.getElementById('task-list');

  async function loadTasks() {
    const res = await fetch('/tasks');
    const tasks = await res.json();
    taskList.innerHTML = '';
    tasks.forEach(task => {
      const li = document.createElement('li');
      li.innerHTML = `
        ${task.title}
        <form action="/delete-task/${task._id}" method="POST" style="display:inline;">
          <button type="submit">Delete</button>
        </form>
      `;
      taskList.appendChild(li);
    });
  }

  loadTasks();
});
