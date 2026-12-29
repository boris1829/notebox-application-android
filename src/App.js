import React from 'react';
import Notes from './components/Notes';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { HashRouter, Route, Routes } from 'react-router-dom';
import AppUpdateChecker from './AppUpdateChecker';
import AndroidBackButton from './components/AndroidBackButton';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const App = () => {
  return (
    <>
      <HashRouter>
        <AndroidBackButton />
        <AppUpdateChecker />

        <ToastContainer
          position="top-center"
          autoClose={1000}
          hideProgressBar={true}
          theme="colored"
        />

        <Routes>
          <Route path="/" element={<Notes />} />
          <Route path="/home" element={<Notes />} />
          <Route path="/create" element={<Notes />} />
          <Route path="/view" element={<Notes />} />
          <Route path="/view/details" element={<Notes />} />
          <Route path="/pinned" element={<Notes />} />
          <Route path="/edit" element={<Notes />} />
          <Route path="/search" element={<Notes />} />
          <Route path="/settings" element={<Notes />} />
          <Route path="/appearance" element={<Notes />} />
          <Route path="/info" element={<Notes />} />
        </Routes>
      </HashRouter>
    </>
  );
};

export default App;