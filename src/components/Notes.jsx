import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { registerPlugin, Capacitor } from '@capacitor/core';

import Header from './Header';
import Sidebar from './SideBar';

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

import ExternalSavePrompt from './ExternalSavePrompt';

const FolderAccess = registerPlugin('FolderAccess');

const Notes = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const incomingFileHandled = useRef(false);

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

  const [selectedFolder, setSelectedFolder] = useState(
    localStorage.getItem('notebox-folder') || ''
  );

  const [selectedFolderPath, setSelectedFolderPath] = useState(
    localStorage.getItem('notebox-folder-path') || ''
  );

  const [updateInfo, setUpdateInfo] = useState({
    status: 'checking',
    version: ''
  });

  const [showExternalSavePrompt, setShowExternalSavePrompt] = useState(false);
  const [externalNoteToSave, setExternalNoteToSave] = useState(null);
  const [pendingPage, setPendingPage] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  // DEFAULT NOTebox FOLDER SETUP

  useEffect(() => {

    const setupDefaultFolder = async () => {

      if (!Capacitor.isNativePlatform()) return;

      const existingFolder = localStorage.getItem('notebox-folder');

      if (existingFolder) return;

      try {

        const result = await FolderAccess.chooseDefaultFolder();

        if (result.uri) {

          setSelectedFolder(result.uri);
          setSelectedFolderPath(result.path || '');

          localStorage.setItem('notebox-folder', result.uri);
          localStorage.setItem(
            'notebox-folder-path',
            result.path || ''
          );

          toast.success('NoteBox storage folder is ready!');

        }

      } catch (error) {

        console.log('Default folder setup:', error);

      }

    };

    setupDefaultFolder();

  }, []);


  // Import TXT Files

  useEffect(() => {

    const importTextFiles = async () => {

      if (!selectedFolder || !Capacitor.isNativePlatform()) {
        return;
      }

      try {

        const result = await FolderAccess.readTextFiles({
          folderUri: selectedFolder
        });

        const files = result.files || [];

        if (files.length === 0) return;

        setNotes(oldNotes => {

          const folderUris = new Set(
            files.map(file => file.uri)
          );

          const updatedNotes = oldNotes.filter(note =>
            note.sourceUri && folderUris.has(note.sourceUri)
          );

          files.forEach((file, index) => {

            const title = file.name
              .replace(/\.txt$/i, '')
              .trim();

            const lines = file.content.split(/\r?\n/);

            const exportedTitle = lines[0]?.trim() || '';

            const normalizeTitle = (value) =>
              (value || '')
                .toLowerCase()
                .replace(/\.txt$/i, '')
                .replace(/[^a-z0-9]/g, '');

            const fileTitle = normalizeTitle(title);
            const contentTitle = normalizeTitle(exportedTitle);

            const existingIndex = updatedNotes.findIndex(note => {

              if (note.sourceUri === file.uri) {
                return true;
              }

              const noteTitle = normalizeTitle(note.title);

              return (
                noteTitle === fileTitle ||
                noteTitle === contentTitle
              );
            });

            const content =
              lines.length > 1 &&
                lines[0].trim() === title &&
                lines[1].trim() === ''
                ? lines.slice(2).join('\n')
                : file.content;

            if (existingIndex !== -1) {

              updatedNotes[existingIndex] = {
                ...updatedNotes[existingIndex],
                content,
                sourceUri: file.uri,
                updatedAt: new Date().toISOString()
              };

            } else {

              const now = new Date().toISOString();

              updatedNotes.unshift({
                id: Date.now() + index,
                title,
                content,
                pinned: false,
                createdAt: now,
                updatedAt: now,
                sourceUri: file.uri
              });

            }

          });

          return updatedNotes;

        });

      } catch (error) {

        console.error('TXT Import Error:', error);
        toast.error('Unable to import TXT files');

      }

    };

    importTextFiles();

  }, [selectedFolder]);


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


  // CHOOSE FOLDER

  const handleChooseFolder = async () => {

    try {

      if (!Capacitor.isNativePlatform()) {
        toast.warning('Folder selection is available in Android app');
        return;
      }

      const result = await FolderAccess.chooseFolder();

      if (result.uri) {

        setSelectedFolder(result.uri);
        setSelectedFolderPath(result.path || '');

        localStorage.setItem('notebox-folder', result.uri);

        localStorage.setItem(
          'notebox-folder-path',
          result.path || ''
        );

        toast.success('Folder Selected Successfully!');

      }

    } catch (error) {

      console.log('Folder selection:', error);

    }

  };


  // Reset Scroll Position

  useEffect(() => {

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });

  }, [location.pathname]);


  // Sync Page With URL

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


  // Page Navigation

  const handlePageChange = (p) => {

    if (selectedNote?.isExternal) {

      setExternalNoteToSave(selectedNote);
      setPendingPage(p);
      setShowExternalSavePrompt(true);

      return;
    }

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


  // Android Back Button

  useEffect(() => {

    const handleAndroidBack = (event) => {

      if (selectedNote?.isExternal && page === 'details') {

        event.preventDefault();

        setExternalNoteToSave(selectedNote);
        setPendingPage('view');
        setShowExternalSavePrompt(true);

      }

    };

    window.addEventListener(
      'notebox-android-back',
      handleAndroidBack
    );

    return () => {

      window.removeEventListener(
        'notebox-android-back',
        handleAndroidBack
      );

    };

  }, [selectedNote, page]);


  // External Note Save - Yes

  const handleExternalSaveYes = async () => {

    if (!externalNoteToSave || !selectedFolder) {
      toast.error('Please select a NoteBox folder');
      return;
    }

    try {

      const result = await FolderAccess.readTextFiles({
        folderUri: selectedFolder
      });

      let fileName = `${externalNoteToSave.title}.txt`;

      const fileExists = (name) =>
        (result.files || []).some(
          file => file.name.toLowerCase() === name.toLowerCase()
        );

      if (fileExists(fileName)) {

        const newName = window.prompt(
          'File already exists. Please provide another name:',
          externalNoteToSave.title
        );

        if (!newName || !newName.trim()) {
          return;
        }

        fileName = `${newName.trim()}.txt`;

        if (fileExists(fileName)) {
          toast.warning('File already exists. Please provide another name.');
          return;
        }

      }

      await FolderAccess.saveTextFile({
        folderUri: selectedFolder,
        fileName,
        content: `${fileName.replace(/\.txt$/i, '')}\n\n${externalNoteToSave.content}`
      });

      const savedTitle = fileName.replace(/\.txt$/i, '');

      const {
        isExternal,
        sourceUri,
        ...noteData
      } = externalNoteToSave;

      const savedNote = {
        ...noteData,
        id: Date.now(),
        title: savedTitle,
        pinned: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      setNotes(previous => [savedNote, ...previous]);

      setShowExternalSavePrompt(false);
      setExternalNoteToSave(null);
      setSelectedNote(null);

      if (pendingPage) {

        setPage(pendingPage);

        navigate(
          pendingPage === 'home'
            ? '/'
            : `/${pendingPage}`
        );

      }

      setPendingPage(null);

      toast.success('Note saved successfully!');

    } catch (error) {

      console.error('External Note Save Error:', error);
      toast.error('Unable to save note');

    }

  };


  // External Note Save - No

  const handleExternalSaveNo = () => {

    setShowExternalSavePrompt(false);
    setExternalNoteToSave(null);
    setSelectedNote(null);

    if (pendingPage) {

      setPage(pendingPage);

      navigate(
        pendingPage === 'home'
          ? '/'
          : `/${pendingPage}`
      );

    }

    setPendingPage(null);

  };


  // Save Notes In Local Storage

  useEffect(() => {

    saveNotes(notes);

  }, [notes]);


  // Export Note As TXT

  const saveNoteAsText = async (note) => {

    try {

      if (!Capacitor.isNativePlatform()) return;

      if (!selectedFolder) return;

      const safeTitle = note.title
        .replace(/[\\/:*?"<>|]/g, '_')
        .trim();

      const fileName = `${safeTitle}.txt`;

      const content = `${note.title}\n\n${note.content}`;

      const result = await FolderAccess.saveTextFile({
        folderUri: selectedFolder,
        fileName,
        content
      });

      if (!result.success) {
        console.error('TXT Export Failed');
      }

    } catch (error) {

      console.error('TXT Export Error:', error);

    }

  };


  // Add And Update Note

  const handleSave = async (data) => {

    if (editingNote) {

      const updatedNote = {
        ...editingNote,
        ...data,
        updatedAt: new Date().toISOString()
      };

      setNotes(oldNotes =>
        oldNotes.map(note =>
          note.id === editingNote.id
            ? updatedNote
            : note
        )
      );

      await saveNoteAsText(updatedNote);

      toast.success('Note Updated Successfully!');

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

      toast.success('Note Created Successfully!');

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

  const handleDelete = async (id) => {

    if (window.confirm('Are you sure you want to delete this note?')) {

      const noteToDelete = notes.find(note => note.id === id);

      try {

        if (noteToDelete?.sourceUri && selectedFolder) {

          await FolderAccess.deleteTextFile({
            folderUri: selectedFolder,
            fileName: `${noteToDelete.title}.txt`
          });

        }

        setNotes(oldNotes =>
          oldNotes.filter(note => note.id !== id)
        );

        toast.success('Note Deleted Successfully!');

        if (editingNote?.id === id) {
          setEditingNote(null);
        }

      } catch (error) {

        console.error('Delete TXT Error:', error);
        toast.error('Unable to delete TXT file');

      }

    }

  };


  // View Note Details

  const handleViewDetails = (note) => {

    setSelectedNote(note);
    setPage('details');

    navigate('/view/details');

  };


  // Open Incoming TXT File

  useEffect(() => {

    const openIncomingTextFile = async () => {

      if (!Capacitor.isNativePlatform()) return;
      if (incomingFileHandled.current) return;

      try {

        const result = await FolderAccess.readIncomingText();

        if (!result || !result.uri) return;

        incomingFileHandled.current = true;

        const title = result.name.replace(/\.txt$/i, '');

        const existingNote = notes.find(
          note =>
            note.sourceUri === result.uri ||
            note.title === title
        );

        if (result.isInSelectedFolder !== true) {

          const externalNote = {
            id: Date.now(),
            title,
            content: result.content,
            pinned: false,
            createdAt: new Date(),
            updatedAt: new Date(),
            sourceUri: result.uri,
            isExternal: true
          };

          handleViewDetails(externalNote);

          return;
        }

        if (existingNote) {

          handleViewDetails(existingNote);

          return;
        }

        const now = new Date();

        const newNote = {
          id: Date.now(),
          title,
          content: result.content,
          pinned: false,
          createdAt: now,
          updatedAt: now,
          sourceUri: result.uri
        };

        setNotes(previous => [newNote, ...previous]);

        handleViewDetails(newNote);

      } catch (error) {

        console.error('Open TXT Error:', error);
        toast.error('Unable to open TXT file');

      }

    };


    const handleFileOpen = () => {

      incomingFileHandled.current = false;
      openIncomingTextFile();

    };

    window.addEventListener('fileOpen', handleFileOpen);

    openIncomingTextFile();

    return () => {

      window.removeEventListener('fileOpen', handleFileOpen);

    };

  }, []);


  // Pin And Unpin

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
      toast.success('Note UnPinned Successfully!');
    } else {
      toast.success('Note Pinned Successfully!');
    }

  };


  // Search And Filter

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


  // UI

  return (
    <>

      <Header
        page={page}
        setEditingNote={setEditingNote}
        setSelectedNote={setSelectedNote}
        setPage={handlePageChange}
        setShowSidebar={setShowSidebar}
      />

      <Sidebar
        page={page}
        setPage={handlePageChange}
        notesCount={notes.length}
        pinnedCount={notes.filter(note => note.pinned).length}
        showSidebar={showSidebar}
        setShowSidebar={setShowSidebar}
      />

      <main className="app-main">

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
            setPage={handlePageChange}
          />
        )}


        {/* SETTINGS PAGE */}

        {page === 'settings' && (
          <Settings
            handleChooseFolder={handleChooseFolder}
            selectedFolder={selectedFolderPath}
            handlePageChange={handlePageChange}
          />
        )}


        {/* APPEARANCE PAGE */}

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
            setPage={handlePageChange}
          />
        )}

        {page === 'create' && editingNote && (
          <EditNote
            editingNote={editingNote}
            handleSave={handleSave}
            setEditingNote={setEditingNote}
            setPage={handlePageChange}
          />
        )}


        {/* VIEW NOTES PAGE */}

        {page === 'view' && (
          <ViewNotes
            page={page}
            setPage={handlePageChange}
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


        {/* NOTE DETAILS PAGE */}

        {page === 'details' && selectedNote && (
          <NoteDetails
            selectedNote={selectedNote}
            setSelectedNote={setSelectedNote}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
            navigate={navigate}
            setPage={handlePageChange}
            handlePageChange={handlePageChange}
          />
        )}


        {/* FAVORITES PAGE */}

        {page === 'pinned' && (
          <PinnedNotes
            notes={notes}
            setPage={handlePageChange}
            handleViewDetails={handleViewDetails}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
            handleTogglePin={handleTogglePin}
          />
        )}


        {/* EXTERNAL SAVE PROMPT */}

        {showExternalSavePrompt && (
          <ExternalSavePrompt
            onYes={handleExternalSaveYes}
            onNo={handleExternalSaveNo}
          />
        )}

      </main>

    </>
  );

};

export default Notes;