import React from "react";
import { getArchivedNotes, deleteNote, archiveNote, unarchiveNote } from "../utils/local-data";
import NoteList from "../components/NoteList";


class ArchivePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getArchivedNotes(),
    };

    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler = this.onArchiveNoteHandler.bind(this);
  }

  onDeleteNoteHandler(id) {
    deleteNote(id);
    this.setState({ notes: getArchivedNotes() });
  }

  onArchiveNoteHandler(id) {
    const note = this.state.notes.find((n) => n.id === id);
    if (!note) return;
    note.archived ? unarchiveNote(id) : archiveNote(id);
    this.setState({ notes: getArchivedNotes() });
  }

  render() {
    return (
      <div>
        <h2>Arsipan</h2>
        {this.state.notes.length > 0 ? (
          <NoteList notes={this.state.notes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
        ) : (
          <div className="empty-message">
            <p>📄 Arsip Kosong</p>
          </div>
        )}
      </div>
    );
  }
}

export default ArchivePage;