import React, { useEffect, useState } from "react";
import axios from "axios";


function Notes() {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // ✅ Fetch notes
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = () => {
    setLoading(true);
    axios
      .get("http://10.201.14.248:8080/api/notes")
      .then((res) => {
        setNotes(res.data);
        setFilteredNotes(res.data);
      })
      .catch((err) => {
        setError("⚠️ Failed to fetch notes. Please check the server.");
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  // ✅ Add note
  const handleSubmit = (e) => {
    e.preventDefault();
    const newNote = { title, content };

    axios
      .post("http://10.201.14.248:8080/api/notes", newNote)
      .then((res) => {
        console.log("Saved Successfully:", res.data);
        setNotes((prev) => [...prev, res.data]); // update list instantly
        setFilteredNotes((prev) => [...prev, res.data]);
        setTitle("");
        setContent("");
      })
      .catch((err) => {
        console.error("Some Error:", err);
        setError("❌ Failed to save note.");
      });
  };

  // ✅ Search filter
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredNotes(notes);
    } else {
      setFilteredNotes(
        notes.filter(
          (note) =>
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            note.content.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, notes]);

  // ✅ Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-8">
          📒 My Notes
        </h1>

        {/* 📝 Add Note Form */}
        <form
          onSubmit={handleSubmit}
          className="mb-8 p-4 bg-white shadow-md rounded-lg flex flex-col gap-3"
        >
          <input
            type="text"
            placeholder="Enter the title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <textarea
            placeholder="Enter the content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add Note
          </button>
        </form>

        {/* 🔎 Search Bar */}
        <div className="mb-6 flex justify-center">
          <input
            type="text"
            placeholder="🔍 Search notes by title or content..."
            className="w-full max-w-lg px-4 py-2 border border-indigo-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 🌀 Loading State */}
        {loading && (
          <p className="text-center text-indigo-600 text-lg animate-pulse">
            Loading notes...
          </p>
        )}

        {/* ❌ Error State */}
        {error && (
          <p className="text-center text-red-600 bg-red-100 p-4 rounded-md">
            {error}
          </p>
        )}

        {/* 📋 Notes List */}
        {!loading && !error && filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="p-5 bg-white border border-indigo-100 rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transform transition duration-300"
              >
                <h2 className="text-xl font-semibold text-indigo-700 mb-2 truncate">
                  {note.title}
                </h2>
                <p className="text-gray-700 text-sm mb-4 line-clamp-4">
                  {note.content}
                </p>

                <div className="text-xs text-gray-500 border-t pt-2 flex flex-col gap-1">
                  <span>🕒 Created: {formatDate(note.createdAt)}</span>
                  <span>✏️ Updated: {formatDate(note.updatedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading &&
          !error && (
            <p className="text-center text-gray-500 mt-10 text-lg">
              📝 No notes found. Try creating some!
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default Notes;
