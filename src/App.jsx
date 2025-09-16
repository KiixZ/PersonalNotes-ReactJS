import React from 'react';
import NoteList from './components/NoteList';
import NoteInput from './components/NoteInput';
import NoteSearch from './components/NoteSearch';
import { getInitialNotes } from './utils/data';
import './assets/App.css';

class NotesApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notes: getInitialNotes(),
      keyword: ''
    };

    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onKeywordChangeHandler = this.onKeywordChangeHandler.bind(this);
  }

  onDeleteHandler(id) {
    const notes = this.state.notes.filter(note => note.id !== id);
    this.setState({ notes });
  }

  onArchiveHandler(id) {
    const notes = this.state.notes.map(note => {
      if (note.id === id) {
        return { ...note, archived: !note.archived };
      }
      return note;
    });
    this.setState({ notes });
  }

  onAddNoteHandler({ title, body }) {
    this.setState((prevState) => {
      return {
        notes: [
          ...prevState.notes,
          {
            id: +new Date(),
            title,
            body,
            archived: false,
            createdAt: new Date().toISOString(),
          }
        ]
      };
    });
  }

  onKeywordChangeHandler(keyword) {
    this.setState({ keyword });
  }

  render() {
    const activeNotes = this.state.notes.filter(note => 
      !note.archived && note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );
    
    const archivedNotes = this.state.notes.filter(note => 
      note.archived && note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );

    return (
      <div className="note-app">
        <div className="note-app__header">
          <h1>Notes</h1>
          <NoteSearch keyword={this.state.keyword} keywordChange={this.onKeywordChangeHandler} />
        </div>
        <div className="note-app__body">
          <NoteInput addNote={this.onAddNoteHandler} />
          <h2>Catatan Aktif</h2>
          <NoteList 
            notes={activeNotes} 
            onDelete={this.onDeleteHandler} 
            onArchive={this.onArchiveHandler} 
          />
          <h2>Arsip</h2>
          <NoteList 
            notes={archivedNotes} 
            onDelete={this.onDeleteHandler} 
            onArchive={this.onArchiveHandler} 
          />
        </div>
      </div>
    );
  }
}

export default NotesApp;
