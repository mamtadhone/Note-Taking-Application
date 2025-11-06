const notesContainer = document.getElementById("notes");
const form = document.getElementById("noteForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");

let editId = null; // to track which note is being edited

// 👉 Fetch and show only note titles
async function fetchNotes() {
  const res = await fetch("/api/notes");
  const notes = await res.json();

  notesContainer.innerHTML = "";
  notes.forEach((note) => {
    const noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    // Note title (click to toggle)
    const titleEl = document.createElement("h3");
    titleEl.textContent = note.title;
    titleEl.style.cursor = "pointer";

    // Hidden content + buttons
    const detailsDiv = document.createElement("div");
    detailsDiv.style.display = "none"; // hidden initially

    const contentEl = document.createElement("p");
    contentEl.textContent = note.content;

    const modifyBtn = document.createElement("button");
    modifyBtn.textContent = "Modify";
    modifyBtn.onclick = () => editNote(note.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteNote(note.id);

    detailsDiv.appendChild(contentEl);
    detailsDiv.appendChild(modifyBtn);
    detailsDiv.appendChild(deleteBtn);

    // Toggle show/hide when title is clicked
    titleEl.addEventListener("click", () => {
      detailsDiv.style.display =
        detailsDiv.style.display === "none" ? "block" : "none";
    });

    noteDiv.appendChild(titleEl);
    noteDiv.appendChild(detailsDiv);
    notesContainer.appendChild(noteDiv);
  });
}

// 👉 Add or Update note
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert("Please fill in both fields");
    return;
  }

  const newNote = { title, content };

  if (editId === null) {
    // Add new note
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNote),
    });
  } else {
    // Update existing note
    await fetch(`/api/notes/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNote),
    });
    editId = null;
    document.querySelector("#noteForm button").textContent = "Add Note";
  }

  form.reset();
  fetchNotes();
});

// 👉 Delete a note
async function deleteNote(id) {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
  fetchNotes();
}

// 👉 Modify a note (fill the form with existing data)
async function editNote(id) {
  const res = await fetch("/api/notes");
  const notes = await res.json();
  const note = notes.find((n) => n.id === id);

  titleInput.value = note.title;
  contentInput.value = note.content;

  editId = id;
  document.querySelector("#noteForm button").textContent = "Update Note";
}

// Load notes when the page opens
fetchNotes();
