function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="search"
      value={value}
      placeholder="Search by company or role"
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

export default SearchBar