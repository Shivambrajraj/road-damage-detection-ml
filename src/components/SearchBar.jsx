function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full md:w-72">
      <input
        type="text"
        placeholder="🔍 Search by ID or Type..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
      />
    </div>
  );
}

export default SearchBar;