import React from 'react';
import Notes from './components/Notes';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom';

const App = () => {
  return (
    <>
      <HashRouter>
        <ToastContainer
          position="top-center"
          autoClose={1000}
          hideProgressBar={true}
          theme="colored"
        />

        <Routes>
          <Route path="/" element={<Notes />} />
          <Route path="/create" element={<Notes />} />
          <Route path="/view" element={<Notes />} />
          <Route path="/view/details" element={<Notes />} />
          <Route path="/pinned" element={<Notes />} />
          <Route path="/edit" element={<Notes />} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;