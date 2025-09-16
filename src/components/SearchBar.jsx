import React from 'react';

function SearchBar({ keyword, keywordChange }) {
  return (
    <div className="note-search">
      <input
        className="note-search__input"
        type="text"
        placeholder="Cari berdasarkan judul ..."
        value={keyword}
        onChange={(event) => keywordChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;