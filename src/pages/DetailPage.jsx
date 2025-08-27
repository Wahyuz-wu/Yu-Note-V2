import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getNote, deleteNote, archiveNote, unarchiveNote } from "../utils/local-data";
import { showFormattedDate } from "../utils";
import DeleteButton from "../components/DeleteButton";
import ArchiveButton from "../components/ArchiveButton";

class DetailPage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getNote(props.id),
    };

    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler = this.onArchiveNoteHandler.bind(this);
  }

  onDeleteNoteHandler() {
    const { id, navigate } = this.props;
    const { notes } = this.state;

    deleteNote(id);
    navigate(notes.archived ? "/archives" : "/");
  }

  onArchiveNoteHandler() {
  const { id, navigate } = this.props;
  const { notes } = this.state;

  notes.archived ? (unarchiveNote(id), navigate("/")) : (archiveNote(id), navigate("/archives"));
}

  render() {
    const { notes } = this.state;
    if (!notes) {
      return (
        <div className="empty-message">
          <p>📄 Catatan tidak ditemukan</p>
        </div>
      );
    };

    return (
      <div className="note-detail">
        <h2 className="note-detail__title">{notes.title}</h2>
        <p className="note-detail__date">{showFormattedDate(notes.createdAt)}</p>
        <p className="note-detail__body">{notes.body}</p>

        <div className="note-actions">
          <DeleteButton id={notes.id} onDelete={this.onDeleteNoteHandler} />
          <ArchiveButton id={notes.id} onArchive={this.onArchiveNoteHandler} isArchived={notes.archived} />
        </div>
      </div>
    );
  }
}

function DetailPageWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();
  return <DetailPage id={id} navigate={navigate} />
}

export default DetailPageWrapper;