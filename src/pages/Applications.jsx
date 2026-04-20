import { useMemo, useState } from 'react'
import Filters from '../components/Filters'
import JobCard from '../components/JobCard'
import SearchBar from '../components/SearchBar'
import { useApplications } from '../hooks/useApplications'
import { useDebounce } from '../hooks/useDebounce'

const tabs = ['All', 'Applied', 'Interview Scheduled', 'Offer Received', 'Rejected']

function Applications() {
  const { applications, deleteApplication, toggleBookmark, sortApplications } = useApplications()
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('All')
  const [filters, setFilters] = useState({
    status: 'All',
    platform: 'All',
    location: 'All',
    sortBy: 'appliedDate',
  })

  const debouncedSearch = useDebounce(search, 500)

  const filteredApplications = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()

    const output = applications.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q)

      const matchesTab = activeTab === 'All' || item.status === activeTab
      const matchesStatus = filters.status === 'All' || item.status === filters.status
      const matchesPlatform = filters.platform === 'All' || item.platform === filters.platform
      const matchesLocation = filters.location === 'All' || item.location === filters.location

      return matchesSearch && matchesTab && matchesStatus && matchesPlatform && matchesLocation
    })

    return sortApplications(output, filters.sortBy)
  }, [applications, activeTab, debouncedSearch, filters, sortApplications])

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <section>
      <div className="section-header">
        <h1>Applications</h1>
        <span className="subtle">{filteredApplications.length} results</span>
      </div>

      <SearchBar value={search} onChange={setSearch} />

      <div className="tab-row">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={tab === activeTab ? 'tab active' : 'tab'}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <Filters
        filters={filters}
        onFilterChange={handleFilterChange}
        onSortChange={(value) => handleFilterChange('sortBy', value)}
      />

      {filteredApplications.length === 0 ? (
        <p className="empty-state">No applications match current search and filters.</p>
      ) : (
        <div className="card-grid">
          {filteredApplications.map((item) => (
            <JobCard
              key={item.id}
              item={item}
              onDelete={deleteApplication}
              onBookmark={toggleBookmark}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Applications