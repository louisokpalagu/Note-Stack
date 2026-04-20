import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
import { StickyNote } from "lucide-react";

function App() {
  const [notes, setNotes] = useState([]);

  function addNote(newNote) {
    setNotes(prevNotes => [...prevNotes, newNote]);
  }

  function deleteNote(id) {
    setNotes(prevNotes => prevNotes.filter((_, index) => index !== id));
  }

  function editNote(id, updatedNote) {
    setNotes(prevNotes =>
      prevNotes.map((note, index) =>
        index === id ? { ...note, ...updatedNote } : note
      )
    );
  }

  return (
    <div>
      <Header />
      <CreateArea onAdd={addNote} />
      {notes.length === 0 ? (
        <div className="empty-state">
          <StickyNote size={44} strokeWidth={1} />
          <p>No notes yet. Start adding one above!</p>
        </div>
      ) : (
        notes.map((noteItem, index) => (
          <Note
            key={index}
            id={index}
            title={noteItem.title}
            content={noteItem.content}
            color={noteItem.color}
            onDelete={deleteNote}
            onEdit={editNote}
          />
        ))
      )}
      <Footer />
    </div>
  );
}

export default App;
