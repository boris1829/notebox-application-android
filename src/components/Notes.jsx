import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { registerPlugin, Capacitor } from '@capacitor/core';
import Header from './Header';
import NoteForm from './NoteForm';
import NoteCard from './NoteCard';
import SearchBar from './SearchBar';

import { loadNotes, saveNotes } from '../utils/storage';
import { toast } from 'react-toastify';
import Home from './pages/Home';
import ViewNotes from './pages/ViewNotes';
import CreateNote from './pages/CreateNote';
import Search from './pages/Search';
import Settings from './pages/Settings';
import Appearance from './pages/Appearance';
import AppInfo from './pages/AppInfo';
import PinnedNotes from './pages/PinnedNotes';
import EditNote from './pages/EditNote';
import NoteDetails from './pages/NoteDetails';

const FolderAccess = registerPlugin('FolderAccess');

const Notes = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [page, setPage] = useState(() => {
    const path = location.pathname;
    if (path === '/view/details') return 'details';
    if (path === '/edit') return 'create';
    if (path === '/' || path === '/home') return 'home';
    return path.replace('/', '') || 'home';
  });
  const [selectedNote, setSelectedNote] = useState(null);
  const [notes, setNotes] = useState(loadNotes);
  const [searchText, setSearchText] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [showUnPinned, setShowUnPinned] = useState(false);
  const [searchShowPinnedOnly, setSearchShowPinnedOnly] = useState(false);
  const [searchShowUnPinned, setSearchShowUnPinned] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem('notebox-theme') || 'light'
  );
  const [selectedFolder, setSelectedFolder] = useState(
    localStorage.getItem('notebox-folder') || ''
  );
  const [updateInfo, setUpdateInfo] = useState({
    status: 'checking',
    version: ''
  });

  // App Update Status Listener
  useEffect(() => {
    const handleUpdateStatus = (event) => {
      setUpdateInfo(event.detail);
    };

    window.addEventListener(
      'notebox-update-status',
      handleUpdateStatus
    );

    if (window.noteboxUpdateInfo) {
      setUpdateInfo(window.noteboxUpdateInfo);
    }

    return () => {
      window.removeEventListener(
        'notebox-update-status',
        handleUpdateStatus
      );
    };
  }, []);

  const handleChooseFolder = async () => {
    try {
      if (!Capacitor.isNativePlatform()) {
        toast.info('Folder selection is available in Android App only.');
        return;
      }
      const result = await FolderAccess.chooseFolder();
      if (result.uri) {
        setSelectedFolder(result.uri);
        localStorage.setItem('notebox-folder', result.uri);
        toast.success('Folder Selected Successfully!');
      }
    } catch (error) {
      console.log('Folder selection:', error);
    }
  };

  // Theme Effects
  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('notebox-theme', theme);
  }, [theme]);

  // Sync page with URL navigation
  useEffect(() => {
    const path = location.pathname;

    if (path === '/view/details') {
      setPage('details');
    } else if (path === '/view') {
      setPage('view');
      setSelectedNote(null);
    } else if (path === '/pinned') {
      setPage('pinned');
      setSelectedNote(null);
    } else if (path === '/search') {
      setPage('search');
    } else if (path === '/settings') {
      setPage('settings');
    } else if (path === '/info') {
      setPage('info');
    } else if (path === '/create' || path === '/edit') {
      setPage('create');
      setSelectedNote(null);
    } else if (path === '/' || path === '/home') {
      setPage('home');
      setSelectedNote(null);
    }
  }, [location.pathname]);

  //Page Navigation
  const handlePageChange = (p) => {
    setPage(p);
    navigate(p === 'home' ? '/' : `/${p}`);
    setSelectedNote(null);
    setSearchText('');
    setShowPinnedOnly(false);
    setShowUnPinned(false);
    if (p === 'view' || p === 'pinned' || p === 'home') {
      setEditingNote(null);
    }
  };

  // Save notes in Local Storage
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const saveNoteAsText = async (note) => {
    try {
      if (!Capacitor.isNativePlatform()) return;
      if (!selectedFolder) {
        toast.info('Note saved. Choose a folder to export as TXT.');
        return;
      }
      // Use Note Title as File Name
      const safeTitle = note.title
        .replace(/[\\/:*?"<>|]/g, '_')
        .trim();
      const fileName = `${safeTitle}.txt`;

      // Title at top and content below
      const content = `${note.title}\n\n${note.content}`;
      const result = await FolderAccess.saveTextFile({
        folderUri: selectedFolder,
        fileName,
        content
      });
      if (result.success) {
        toast.success('TXT File Saved Successfully!');
      }
    } catch (error) {
      console.error('TXT Export Error:', error);
      toast.error('Unable to export TXT file.');
    }
  };

  // Add and Update Note
  const handleSave = async (data) => {
    if (editingNote) {
      const updatedNote = {
        ...editingNote,
        ...data,
        updatedAt: new Date().toISOString()
      };
      setNotes(oldNotes =>
        oldNotes.map(note =>
          note.id === editingNote.id ? updatedNote : note
        )
      );
      await saveNoteAsText(updatedNote);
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
      await saveNoteAsText(newNote);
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

    const activePinnedOnly = page === 'search'
      ? searchShowPinnedOnly
      : showPinnedOnly;

    const activeUnPinned = page === 'search'
      ? searchShowUnPinned
      : showUnPinned;

    return notes
      .filter(note =>
        page !== 'pinned' || note.pinned
      )
      .filter(note =>
        !activePinnedOnly || note.pinned
      )
      .filter(note =>
        !activeUnPinned || !note.pinned
      )
      .filter(note =>
        note.title.toLowerCase().includes(query)
      )
      .sort((a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        new Date(b.updatedAt) - new Date(a.updatedAt)
      );

  }, [
    notes,
    searchText,
    showPinnedOnly,
    showUnPinned,
    searchShowPinnedOnly,
    searchShowUnPinned,
    page
  ]);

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

        {/* HOME PAGE */}
        {page === 'home' && (
          <Home
            notes={notes}
            handlePageChange={handlePageChange}
            handleViewDetails={handleViewDetails}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
          />
        )}

        {/* SEARCH PAGE */}
        {page === 'search' && (
          <Search
            searchText={searchText}
            setSearchText={setSearchText}
            showPinnedOnly={searchShowPinnedOnly}
            setShowPinnedOnly={setSearchShowPinnedOnly}
            showUnPinned={searchShowUnPinned}
            setShowUnPinned={setSearchShowUnPinned}
            filteredNotes={filteredNotes}
            handleViewDetails={handleViewDetails}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
          />
        )}

        {/* SETTINGS PAGE */}
        {page === 'settings' && (
          <Settings
            theme={theme}
            setTheme={setTheme}
            handleChooseFolder={handleChooseFolder}
            handlePageChange={handlePageChange}
          />
        )}

        {/* Appearance page */}
        {page === 'appearance' && (
          <Appearance />
        )}

        {/* APP INFO PAGE */}
        {page === 'info' && (
          <AppInfo updateInfo={updateInfo} />
        )}

        {/* CREATE NOTE PAGE */}
        {page === 'create' && !editingNote && (
          <CreateNote
            editingNote={null}
            handleSave={handleSave}
            setEditingNote={setEditingNote}
            setPage={setPage}
          />
        )}

        {page === 'create' && editingNote && (
          <EditNote
            editingNote={editingNote}
            handleSave={handleSave}
            setEditingNote={setEditingNote}
            setPage={setPage}
          />
        )}


        {/* VIEW NOTES PAGE */}
        {(page === 'view') && (
          <ViewNotes
            page={page}
            setPage={setPage}
            notes={notes}
            selectedNote={selectedNote}
            setSelectedNote={setSelectedNote}
            showPinnedOnly={showPinnedOnly}
            setShowPinnedOnly={setShowPinnedOnly}
            showUnPinned={showUnPinned}
            setShowUnPinned={setShowUnPinned}
            searchText={searchText}
            setSearchText={setSearchText}
            filteredNotes={filteredNotes}
            navigate={navigate}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
            handleViewDetails={handleViewDetails}
          />
        )}

        {page === 'details' && selectedNote && (
          <NoteDetails
            selectedNote={selectedNote}
            setSelectedNote={setSelectedNote}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
            navigate={navigate}
            setPage={setPage}
          />
        )}

        {page === 'pinned' && (
          <PinnedNotes
            notes={notes}
            searchText={searchText}
            setSearchText={setSearchText}
            showPinnedOnly={showPinnedOnly}
            setShowPinnedOnly={setShowPinnedOnly}
            showUnPinned={showUnPinned}
            setShowUnPinned={setShowUnPinned}
            handleViewDetails={handleViewDetails}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
          />
        )}

      </main>

    </>

  );

}

export default Notes;