function FilterBar({ filterSeverity, setFilterSeverity }) {
  return (
    <div className="w-full md:w-48">
      <select
        value={filterSeverity}
        onChange={(e) => setFilterSeverity(e.target.value)}
        className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm bg-white"
      >
        <option value="All">All Severities</option>
        <option value="High">High Only</option>
        <option value="Medium">Medium Only</option>
        <option value="Low">Low Only</option>
      </select>
    </div>
  );
}

export default FilterBar;