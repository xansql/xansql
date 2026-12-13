<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { TodoModel } from "../xansql/main/index";

const todos = ref<Array<{ id: number; title: string; completed: boolean }>>([]);
const title = ref("");
let controller: AbortController | null = null;

onMounted(async () => {
  controller = new AbortController();
  const initial = await TodoModel.find({
    order: { id: "desc" },
    realtime: {
      bucket: "nuxt-todos",
      signal: controller.signal,
      onUpdate: (rows) => {
        if (!controller?.signal.aborted) {
          todos.value = rows as typeof todos.value;
        }
      },
    },
  });
  if (!controller.signal.aborted) {
    todos.value = initial as typeof todos.value;
  }
});

onBeforeUnmount(() => controller?.abort());

async function createTodo() {
  if (!title.value.trim()) return;
  await TodoModel.create({ data: { title: title.value } });
  title.value = "";
}
</script>

<template>
  <main>
    <h1>Nuxt 3 + Vue + Xansql</h1>
    <form @submit.prevent="createTodo">
      <input v-model="title" placeholder="Add todo..." />
      <button type="submit">Add</button>
    </form>
    <ul>
      <li v-for="t in todos" :key="t.id">{{ t.title }}</li>
    </ul>
  </main>
</template>
