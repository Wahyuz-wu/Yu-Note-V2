import React from "react";

function SearchBar({keyword, SearchKey}) {
  return (
    <input type="text" className="search-bar" placeholder="Masukan Pencarian..." value={keyword} onChange={(data) => SearchKey(data.target.value)} />
  );
}

export default SearchBar;