const notesContainer = document.getElementById("notes");
const form = document.getElementById("noteForm");

const fetchNotes = async () => {
  const res = await fetch("/api/notes");
  const notes = await res.json();
  notesContainer.innerHTML = notes
    .map(
      (note) => `
      <div class="note">
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <button onclick="deleteNote(${note.id})">Delete</button>
      </div>`
    )
    .join("");
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newNote = {
    title: document.getElementById("title").value,
    content: document.getElementById("content").value,
  };
  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newNote),
  });
  form.reset();
  fetchNotes();
});

const deleteNote = async (id) => {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
  fetchNotes();
};

fetchNotes();
