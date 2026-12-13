<script lang="ts">
  import { NoteModel } from "../../xansql/main/index";

  let notes = $state<Array<{ id: number; title: string }>>([]);
  let title = $state("");

  $effect(() => {
    const controller = new AbortController();
    NoteModel.find({
      order: { id: "desc" },
      realtime: {
        bucket: "notes-live",
        signal: controller.signal,
        onUpdate: (rows) => {
          if (!controller.signal.aborted) notes = rows as Array<{ id: number; title: string }>;
        },
      },
    }).then((initial) => {
      if (!controller.signal.aborted) notes = initial as Array<{ id: number; title: string }>;
    });
    return () => controller.abort();
  });

  async function addNote() {
    if (!title.trim()) return;
    await NoteModel.create({ data: { title } });
    title = "";
  }
</script>

<main>
  <h1>SvelteKit + Xansql</h1>
  <form onsubmit={(e) => { e.preventDefault(); addNote(); }}>
    <input bind:value={title} placeholder="New note..." />
    <button type="submit">Save</button>
  </form>
  <ul>
    {#each notes as note (note.id)}
      <li>{note.title}</li>
    {/each}
  </ul>
</main>
