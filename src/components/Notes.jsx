import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import Header from './Header';
import NoteForm from './NoteForm';
import NoteCard from './NoteCard';
import SearchBar from './SearchBar';

import { loadNotes, saveNotes } from '../utils/storage';
import { toast } from 'react-toastify';

const Notes = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [page, setPage] = useState(() => {
    const path = location.pathname;
    if (path === '/view/details') return 'details';
    if (path === '/edit') return 'create';
    return path.replace('/', '') || 'create';
  });
  const [selectedNote, setSelectedNote] = useState(null);
  const [notes, setNotes] = useState(loadNotes);
  const [searchText, setSearchText] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [showUnPinned, setShowUnPinned] = useState(false);

  //Page Navigation
  const handlePageChange = (p) => {
    setPage(p);
    navigate(`/${p}`);
    setSelectedNote(null);
    setSearchText('');
    setShowPinnedOnly(false);
    setShowUnPinned(false)
    if (p === 'view' || p === 'pinned') {
      setEditingNote(null);
    }
  };

  // Save notes in Local Storage
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Add and Update Note
  const handleSave = (data) => {
    if (editingNote) {
      setNotes(oldNotes =>
        oldNotes.map(note =>
          note.id === editingNote.id
            ? {
              ...note,
              ...data,
              updatedAt: new Date().toISOString()
            }
            : note
        )
      );
      toast.success("Note Updated Successfully!");
      setEditingNote(null);
    } else {
      const now = new Date().toISOString();
      const newNote = {
        id: Date.now(),
        ...data,
        pinned: false,
        createdAt: now,
        updatedAt: now

      };
      setNotes(oldNotes => [newNote, ...oldNotes]);
      toast.success("Note Created Successfully!");
    }
  };

  // Edit Note
  const handleEdit = (note) => {
    setEditingNote(note);
    setPage('create');
    navigate('/edit');
    window.scrollTo(0, 0);
  };

  // Delete Note
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(oldNotes =>
        oldNotes.filter(note => note.id !== id)
      );
      toast.success("Note Deleted Successfully!");
      if (editingNote?.id === id) {
        setEditingNote(null);
      }
    }
  };

  const handleViewDetails = (note) => {
    setSelectedNote(note);
    setPage('details');
    navigate('/view/details');
  };

  // Pin and Unpin
  const handleTogglePin = (id) => {
    const selected = notes.find(note => note.id === id);
    if (!selected) return;
    setNotes(oldNotes =>
      oldNotes.map(note =>
        note.id === id
          ? { ...note, pinned: !note.pinned }
          : note
      )
    );
    if (selected.pinned) {
      toast.success("Note UnPinned Successfully!");
    } else {
      toast.success("Note Pinned Successfully!");
    }
  };

  // Search and Filter
  const filteredNotes = useMemo(() => {
    const query = searchText.toLowerCase().trim();
    return notes
      .filter(note =>
        page !== 'pinned' || note.pinned
      )
      .filter(note =>
        !showPinnedOnly || note.pinned
      )
      .filter(note =>
        !showUnPinned || !note.pinned
      )
      .filter(note =>
        note.title.toLowerCase().includes(query)
      )
      .sort((a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        new Date(b.updatedAt) - new Date(a.updatedAt)
      );

  }, [notes, searchText, showPinnedOnly, showUnPinned, page]);

  return (
    <>
      <Header
        notesCount={notes.length}
        pinnedCount={notes.filter(note => note.pinned).length}
        page={page}
        editingNote={editingNote}
        setEditingNote={setEditingNote}
        selectedNote={selectedNote}
        setSelectedNote={setSelectedNote}
        setPage={handlePageChange}
      />
      <main className="container">


        {/* CREATE NOTE PAGE */}

        {page === 'create' && (
          <div className='container home-container'>
            <div className='home-heading d-flex justify-content-between align-items-center'>

              <div>
                {editingNote ? (
                  <>
                    <p className='tagline'>UPDATE YOUR NOTES</p>

                    <h1>
                      Refine your <span>thoughts.</span>
                    </h1>

                    <p className="subtitle">
                      Make changes to your note and keep your ideas up to date.
                    </p>
                  </>
                ) : (
                  <>
                    <p className='tagline'>YOUR PERSONAL SPACE</p>

                    <h1>
                      Capture your <span>thoughts.</span>
                    </h1>

                    <p className="subtitle">
                      A calm place for ideas, reminders and everything in between.
                    </p>
                  </>
                )}
              </div>

              <div className="home-icon">
                <i className={`bi ${editingNote ? 'bi-pencil-square' : 'bi-journal-text'}`}></i>
              </div>

            </div>
            {/* Create Note Card */}
            <div className="create-note-card">

              <div className="d-flex align-items-center mb-3">

                <div className="pen-icon">
                  <i className="bi bi-pencil"></i>
                </div>

                <div className="ms-3">
                  <h5 className="mb-0">
                    {editingNote ? 'Edit Your Note' : 'Create a New Note'}</h5>
                  <small style={{ color: "black", fontWeight: "bold" }}>What would you like to remember?</small>
                </div>

              </div>
              <NoteForm
                editingNote={editingNote}
                onSave={handleSave}
                onCancel={() => {
                  setEditingNote(null);
                  setPage('view');
                }}
              />
            </div>
          </div>

        )}


        {/* VIEW NOTES PAGE */}

        {(page === 'view' || page === 'pinned' || page === 'details') && (

          <>

            <div className="mb-1">

              <h1 className="fw-bold"
                style={
                  {
                    color: selectedNote
                      ? "orangered"
                      : page === 'pinned'
                        ? 'darkgoldenrod'
                        : 'navy'
                  }}>
                {selectedNote
                  ? selectedNote.title
                  : page === 'pinned'
                    ? 'Pinned Notes'
                    : 'Your Notes'}
              </h1>
            </div>

            {/* NOTE DETAILS PAGE */}
            {page === 'details' && selectedNote ? (

              <div className="card border-0 mb-0 mt-0 bg-transparent">
                <div className="card-body px-5">
                  <p className="note-content fs-5 p-3"
                    style={{
                      width: "500px",
                      backgroundColor: "bisque",
                    }}>
                    {selectedNote.content}
                  </p>
                  <div className="mt-1 d-flex gap-2">

                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        handleEdit(selectedNote);
                        setSelectedNote(null);
                      }}
                    >
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        handleDelete(selectedNote.id);
                        setSelectedNote(null);
                      }}
                    >
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </button>

                    <button
                      className={`btn btn-sm ${selectedNote.pinned ? 'btn-warning' : 'btn-outline-warning'}`}
                      onClick={
                        () => {
                          handleTogglePin(selectedNote.id);
                          setSelectedNote({ ...selectedNote, pinned: !selectedNote.pinned });
                        }}
                    >
                      <i className="bi bi-pin-angle-fill me-2"></i>
                      {selectedNote.pinned ? 'Unpin' : 'Pin'}
                    </button>

                  </div>
                </div>
                <div className='mt-0'>
                  <button
                    className="btn btn-dark mt-4 d-flex "
                    onClick={() => {
                      setSelectedNote(null);
                      navigate('/view');
                      setPage('view');
                    }}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Notes
                  </button>
                </div>
              </div>

            ) : (
              <>
                {/* SEARCH BAR */}

                <SearchBar
                  searchText={searchText}
                  setSearchText={setSearchText}
                  showPinnedOnly={showPinnedOnly}
                  setShowPinnedOnly={setShowPinnedOnly}
                  showUnPinned={showUnPinned}
                  setShowUnPinned={setShowUnPinned}
                />
                {/* NOTES HEADING ONLY */}

                {filteredNotes.length > 0 ? (

                  <div className="row g-3">

                    {filteredNotes.map(note => (

                      <div className="col-12 col-md-6 col-lg-4" key={note.id}>

                        <NoteCard
                          note={note}
                          onView={() => handleViewDetails(note)}
                          onEdit={handleEdit}
                          onDelete={handleDelete}
                          onTogglePin={handleTogglePin}
                        />

                      </div>

                    ))}

                  </div>

                ) : (

                  <div className="text-center bg-white p-5 rounded shadow-sm">

                    <i className="bi bi-journal-x display-4 text-purple"></i>

                    <h5 className="mt-3 fw-bold">
                      No Notes Found
                    </h5>

                    <p className="text-secondary">
                      No matching notes available.
                    </p>

                  </div>

                )}

              </>

            )}

          </>

        )}

      </main>

    </>

  );

}

export default Notes;