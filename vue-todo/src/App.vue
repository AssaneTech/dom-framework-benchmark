<script setup>
import { ref } from 'vue';

const tasks = ref([]);

function addTasks(count) {
  tasks.value = Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Task ${i}`,
    priority: 'Medium'
  }));
}

function updateTasks() {
  for (let i = 0; i < 50; i++) {
    tasks.value[i].priority = 'High';
  }
}

function deleteTasks() {
  tasks.value.splice(0, 50);
}
</script>

<template>
  <button @click="addTasks(1000)">Render 1000</button>
  <button @click="updateTasks">Update 50</button>
  <button @click="deleteTasks">Delete 50</button>

  <ul>
    <li v-for="task in tasks" :key="task.id">
      {{ task.name }} - {{ task.priority }}
    </li>
  </ul>
</template>
