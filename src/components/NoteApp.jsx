import React from "react";
import { Route,Routes } from "react-router-dom";
import Navigation from "./Navigation";
import HomePage from "../pages/HomePage";
import DetailPage from "../pages/DetailPage";
import AddNotePage from "../pages/AddNotePage";
import ArchivePage from "../pages/ArchivePage";
import NotFoundPage from "../pages/NotFoundPage";

function NoteApp() {
  return (
    <div className="note-app">
      <h1>Yu-Note V2</h1>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/notes/:id" element={<DetailPage />} />
        <Route path="/notes/new" element={<AddNotePage />} />
        <Route path="/archives" element={<ArchivePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default NoteApp;