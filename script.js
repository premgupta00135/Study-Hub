
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Display all notes
function displayNotes(data = notes) {
    let container = document.getElementById("notesContainer");

    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No notes found. Add your first note!</p>";
        return;
    }

    data.forEach(function(note) {
        container.innerHTML += `
            <div class="note-card">
                <h3>${escapeHTML(note.title)}</h3>
                <div class="subject">${escapeHTML(note.subject)}</div>
                <p>${escapeHTML(note.description).replace(/\n/g, "<br>")}</p>
                <button class="delete-btn"
                onclick="deleteNote(${note.id})">
                Delete Note
                </button>
            </div>
        `;
    });
}

// Add new note
document.getElementById("notesForm").addEventListener("submit",
function(event) {
    event.preventDefault();

    let title = document.getElementById("title").value;
    let subject = document.getElementById("subject").value;
    let description = document.getElementById("description").value;

    let newNote = {
        id: Date.now(),
        title: title,
        subject: subject,
        description: description
    };

    notes.push(newNote);

    saveNotes();

    document.getElementById("notesForm").reset();

    displayNotes();

    alert("Note added successfully!");
});

// Save notes in browser
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Delete note
function deleteNote(id) {
    if (confirm("Are you sure you want to delete this note?")) {
        notes = notes.filter(function(note) {
            return note.id !== id;
        });

        saveNotes();
        displayNotes();
    }
}

// Search notes
function searchNotes() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    let filteredNotes = notes.filter(function(note) {
        return note.title.toLowerCase().includes(search) ||
               note.subject.toLowerCase().includes(search) ||
               note.description.toLowerCase().includes(search);
    });

    displayNotes(filteredNotes);
}

// Safely display user-entered text
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Load notes when website opens
displayNotes();
