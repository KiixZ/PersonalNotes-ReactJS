import React from 'react';

function NoteSearch({ keyword, keywordChange }) {
  return (
    <div className="note-search">
      <input 
        type="text" 
        placeholder="Cari catatan ..." 
        value={keyword} 
        onChange={(event) => keywordChange(event.target.value)} 
      />
    </div>
  );
}

export default NoteSearch;