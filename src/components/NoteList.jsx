import React from 'react';
import NoteItem from "./NoteItem";
import { showFormattedDate } from '../utils';

function NoteList({notes, onDelete, onArchive}) {
  if (notes.length === 0) {
      return <p className='empty-message'>Tidak ada catatan</p>
  }
  
  return (  
    <div className="note-list">
      {
        notes.map((note) => (
          <NoteItem {...note} key={note.id} id={note.id} onDelete={onDelete} onArchive={onArchive} />
        ))
      }
    </div>
  );
}

export default NoteList;