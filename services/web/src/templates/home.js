const renderTask = (task) => `
  <li class="task">
    <h3>${task.title}</h3>
    <p>${task.description ?? ""}</p>
    <small>Created: ${new Date(task.createdAt).toLocaleString()}</small>
  </li>
`;

const renderHome = (tasks = []) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Tasks Dashboard</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <main>
      <section class="panel">
        <h1>Tasks</h1>
        <p class="intro">
          This UI service calls the API service to list and create tasks stored in MongoDB.
        </p>
        <form method="post" action="/tasks" class="task-form">
          <label>
            Title
            <input name="title" placeholder="Add integration tests..." required />
          </label>
          <label>
            Description
            <textarea name="description" rows="3" placeholder="Optional notes"></textarea>
          </label>
          <button type="submit">Create Task</button>
        </form>
        <ul class="task-list">
          ${tasks.map(renderTask).join("")}
        </ul>
      </section>
    </main>
  </body>
</html>
`;

export default renderHome;
