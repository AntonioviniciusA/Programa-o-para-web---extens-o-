import React from 'react';

const SearchBar: React.FC = () => {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Buscar..." />
      <button>Buscar</button>
    </div>
  );
};

export default SearchBar;
