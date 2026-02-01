<script>
  let tasks = [];

  function addTasks(count) {
    tasks = Array.from({ length: count }, (_, i) => ({
      id: i,
      name: `Task ${i}`,
      priority: 'Medium'
    }));
  }

  function updateTasks() {
    tasks = tasks.map((t, i) =>
      i < 50 ? { ...t, priority: 'High' } : t
    );
  }

  function deleteTasks() {
    tasks = tasks.slice(50);
  }
</script>

<button on:click={() => addTasks(1000)}>Render 1000</button>
<button on:click={updateTasks}>Update 50</button>
<button on:click={deleteTasks}>Delete 50</button>

<ul>
  {#each tasks as task (task.id)}
    <li>{task.name} - {task.priority}</li>
  {/each}
</ul>
