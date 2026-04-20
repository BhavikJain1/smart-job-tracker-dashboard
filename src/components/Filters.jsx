const statusOptions = ['All', 'Applied', 'Interview Scheduled', 'Offer Received', 'Rejected']
const platformOptions = ['All', 'LinkedIn', 'Referral', 'Company Site', 'Naukri']
const locationOptions = ['All', 'Remote', 'Hybrid', 'On-site']
const sortOptions = [
  { label: 'Applied Date', value: 'appliedDate' },
  { label: 'Salary', value: 'salary' },
  { label: 'Company Name', value: 'company' },
]

function Filters({ filters, onFilterChange, onSortChange }) {
  return (
    <div className="filter-row">
      <select value={filters.status} onChange={(e) => onFilterChange('status', e.target.value)}>
        {statusOptions.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <select value={filters.platform} onChange={(e) => onFilterChange('platform', e.target.value)}>
        {platformOptions.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <select value={filters.location} onChange={(e) => onFilterChange('location', e.target.value)}>
        {locationOptions.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>

      <select value={filters.sortBy} onChange={(e) => onSortChange(e.target.value)}>
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            Sort: {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Filters