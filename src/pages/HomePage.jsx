import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import NoteList from "../components/NoteList";
import SearchBar from "../components/SearchBar";
import { getActiveNotes, archiveNote, unarchiveNote, deleteNote  } from "../utils/local-data";

class HomePage extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getActiveNotes(),
      keyword: props.defaultKeyword || '',
    }

    this.onSearchNoteHandler = this.onSearchNoteHandler.bind(this);
    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onArchiveNoteHandler =  this.onArchiveNoteHandler.bind(this);
  }

  onSearchNoteHandler(keyword) {
    this.setState(() => {
      return {
        keyword,
      }
    });

    this.props.SearchKey(keyword);
  }

  onDeleteNoteHandler(id) {
    deleteNote(id);
    this.setState({ notes: getActiveNotes() });
  }

  onArchiveNoteHandler(id) {
    const note = this.state.notes.find((n) => n.id === id);
    if (!note) return;
    note.archived ? unarchiveNote(id) : archiveNote(id);
    this.setState({ notes: getActiveNotes() });
  }

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );

    return (
      <section>
        <SearchBar keyword={this.state.keyword} SearchKey={this.onSearchNoteHandler} />
        <h2>Daftar Catatan</h2>
        <NoteList notes={filteredNotes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
      </section>
    )
  }
}

function HomePageWrapper() {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get('keyword');
  function changeSearchParams(keyword) {
    setSearchParams({ keyword });
  }
 
  return <HomePage defaultKeyword={keyword} SearchKey={changeSearchParams} />
}

export default HomePageWrapper;