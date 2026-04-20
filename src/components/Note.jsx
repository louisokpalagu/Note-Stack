import React, { useState } from "react";
import { Trash2, Pencil, Check } from "lucide-react";

function Note(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedNote, setEditedNote] = useState({
    title: props.title,
    content: props.content,
  });

  function handleDelete() {
    props.onDelete(props.id);
  }

  function handleEdit() {
    if (isEditing) {
      props.onEdit(props.id, editedNote);
    }
    setIsEditing(!isEditing);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setEditedNote(prev => ({ ...prev, [name]: value }));
  }

  return (
    <div className="note" style={{ background: props.color || "#fff8ee" }}>
      {isEditing ? (
        <>
          <input
            className="note-edit-input"
            name="title"
            value={editedNote.title}
            onChange={handleChange}
          />
          <textarea
            className="note-edit-textarea"
            name="content"
            value={editedNote.content}
            onChange={handleChange}
            rows="3"
          />
        </>
      ) : (
        <>
          <h1>{props.title}</h1>
          <p>{props.content}</p>
        </>
      )}
      <div className="note-actions">
        <button className="edit-btn" onClick={handleEdit} title={isEditing ? "Save" : "Edit"}>
          {isEditing ? <Check size={15} /> : <Pencil size={15} />}
        </button>
        <button className="delete-btn" onClick={handleDelete} title="Delete">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default Note;
