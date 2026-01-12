import React, { useEffect, useState } from "react";
import {
  getNotes,
  addNote,
  updateNote,
  deleteNote,
  toggleFavorite,
  clearToken,
} from "../services/api";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

/* ---------- Sortable Item ---------- */
function SortableItem({ note, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: note.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li ref={setNodeRef} style={style} className="border p-2 rounded bg-gray-50">
      <div {...attributes} {...listeners} className="cursor-move text-xs text-gray-400 mb-1 select-none">
        ⠿ Drag
      </div>
      {children}
    </li>
  );
}

// Main Component
export default function Notes({ onLogout }) {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingContent, setEditingContent] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState(null);

  //Fetch Notes
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await getNotes();
      sortNotes(data);
      setNotes(data);
    } catch (err) {
      handleError(err);
    }
  };

  //Utils 
  const sortNotes = (list) => {
    list.sort((a, b) => {
      if (b.favorite !== a.favorite) return b.favorite - a.favorite;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  };

  const handleError = (err) => {
    console.error(err);
    if (err.message?.includes("Unauthorized")) {
      alert("Session expired. Please login again.");
      clearToken();
      localStorage.removeItem("jwt");
      onLogout();
    } else {
      setError(err.message || "Something went wrong");
    }
  };

  //CRUD Handlers
  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    try {
      const note = await addNote(newNote);
      const updated = [note, ...notes];
      sortNotes(updated);
      setNotes(updated);
      setNewNote("");
    } catch (err) {
      handleError(err);
    }
  };

  const handleUpdateNote = async (id) => {
    setSavingId(id);
    try {
      const updated = await updateNote(id, editingContent);
      const updatedList = notes.map((n) => (n.id === id ? updated : n));
      sortNotes(updatedList);
      setNotes(updatedList);
      setEditingId(null);
      setEditingContent("");
    } catch (err) {
      handleError(err);
    } finally {
      setSavingId(null);
    }
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await deleteNote(id);
      setNotes(notes.filter((n) => n.id !== id));
    } catch (err) {
      handleError(err);
    }
  };

  const handleFavorite = async (id) => {
    try {
      const updated = await toggleFavorite(id);
      const updatedList = notes.map((n) => (n.id === id ? updated : n));
      sortNotes(updatedList);
      setNotes(updatedList);
    } catch (err) {
      handleError(err);
    }
  };

  //Drag & Drop 
  const onDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;

    setNotes((items) => {
      const oldIndex = items.findIndex((n) => n.id === active.id);
      const newIndex = items.findIndex((n) => n.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  const visibleNotes = notes.filter((n) =>
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  //Render
  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Your Notes</h2>
          <button
            id="logout-btn"
            onClick={onLogout}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <input
          id="search-input"
          name="search"
          placeholder="Search notes..."
          className="border p-2 w-full mb-4 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <form onSubmit={handleAddNote} className="flex mb-4">
          <input
            id="new-note-input"
            name="newNote"
            placeholder="New note"
            className="border p-2 flex-1 mr-2 rounded"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            required
          />
          <button className="bg-blue-600 text-white px-4 rounded" type="submit">
            Add
          </button>
        </form>

        <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext
            items={visibleNotes.map((n) => n.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="space-y-2">
              {visibleNotes.map((note) => {
                const isEditing = editingId === note.id;
                const isSaving = savingId === note.id;

                return (
                  <SortableItem key={note.id} note={note}>
                    <div className="flex justify-between items-center mb-1">
                      <span>{note.content}</span>
                      <div className="flex space-x-2">
                        <button
                          type="button"
                          id={`favorite-btn-${note.id}`}
                          onClick={() => handleFavorite(note.id)}
                          className={note.favorite ? "text-yellow-500" : "text-gray-400"}
                        >
                          ★
                        </button>

                        <button
                          type="button"
                          id={`edit-btn-${note.id}`}
                          onClick={() => {
                            setEditingId(note.id);
                            setEditingContent(note.content);
                          }}
                          className="bg-yellow-500 text-white px-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          id={`delete-btn-${note.id}`}
                          onClick={() => handleDeleteNote(note.id)}
                          className="bg-red-500 text-white px-2 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="flex items-center mb-1">
                        <input
                          id={`edit-note-${note.id}`}
                          name={`editNote-${note.id}`}
                          className="border p-1 flex-1 rounded"
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                        />
                        <button
                          disabled={isSaving}
                          id={`save-btn-${note.id}`}
                          onClick={() => handleUpdateNote(note.id)}
                          className="bg-gray-500 text-white px-2 ml-1 rounded"
                        >
                          Save
                        </button>
                        {isSaving && (
                          <span className="ml-2 text-sm text-blue-500">Saving...</span>
                        )}
                      </div>
                    )}

                    <span className="text-gray-400 text-xs">
                      Created: {new Date(note.createdAt).toLocaleString()}
                    </span>
                    <span className="text-gray-400 text-xs">
                      Updated: {new Date(note.updatedAt || note.createdAt).toLocaleString()}
                    </span>
                  </SortableItem>
                );
              })}
            </ul>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
