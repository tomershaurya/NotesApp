let addBtn = document.getElementById("add-btn");
let noteInput = document.getElementById("note-input");
let notesContainer = document.getElementById("notes-container");

// Load saved notes from localStorage
let notes = JSON.parse(localStorage.getItem("notes")) || [];
showNotes();

addBtn.addEventListener("click", function () {
    let noteText = noteInput.value;
    if (noteText.trim() !== "") {
        notes.push(noteText);
        localStorage.setItem("notes", JSON.stringify(notes));
        noteInput.value = "";
        showNotes();
    }
});

function showNotes() {
    notesContainer.innerHTML = "";
    notes.forEach((note, index) => {
        let noteDiv = document.createElement("div");
        noteDiv.classList.add("note");
        noteDiv.innerHTML = `${note} <button onclick="deleteNote(${index})">Delete</button>`;
        notesContainer.appendChild(noteDiv);
    });
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}
