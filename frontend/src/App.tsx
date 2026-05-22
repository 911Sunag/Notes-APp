import { useEffect, useState } from "react";

import {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} from "./services/noteService";

import type { Note } from "./types/note";

function App() {

  const [notes, setNotes] = useState<Note[]>([]);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [editingId, setEditingId] =
    useState<string | null>(null);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const data = await getNotes();
        setNotes(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadNotes();
  }, []);

  // CREATE OR UPDATE
  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      if (editingId) {

        const updated = await updateNote(
          editingId,
          {
            title,
            content,
          }
        );

        setNotes((prev) =>
          prev.map((note) =>
            note._id === editingId
              ? updated
              : note
          )
        );

        setEditingId(null);

      } else {

        const newNote = await createNote({
          title,
          content,
        });

        setNotes((prev) => [
          newNote,
          ...prev,
        ]);
      }

      setTitle("");
      setContent("");

    } catch (error) {
      console.log(error);
    }
  };

  // DELETE
  const handleDelete = async (
    id: string
  ) => {

    try {

      await deleteNote(id);

      setNotes((prev) =>
        prev.filter(
          (note) => note._id !== id
        )
      );

    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  const handleEdit = (
    note: Note
  ) => {

    setEditingId(note._id);

    setTitle(note.title);

    setContent(note.content);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Notes App
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow mb-6"
        >

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) =>
              setContent(e.target.value)
            }
            className="w-full border p-3 rounded mb-4"
            rows={4}
          />

          <button
            type="submit"
            className="bg-black text-white px-6 py-3 rounded"
          >
            {editingId
              ? "Update Note"
              : "Add Note"}
          </button>

        </form>

        {/* NOTES */}
        <div className="grid gap-4">

          {notes.map((note) => (

            <div
              key={note._id}
              className="bg-white p-5 rounded-lg shadow"
            >

              <h2 className="text-2xl font-semibold">
                {note.title}
              </h2>

              <p className="text-gray-600 mt-2">
                {note.content}
              </p>

              <div className="flex gap-3 mt-4">

                <button
                  onClick={() =>
                    handleEdit(note)
                  }
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(note._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default App;