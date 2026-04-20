import { Link } from 'react-router-dom'
import { FaBookmark, FaRegBookmark, FaEdit, FaTrash } from 'react-icons/fa'
import { formatDate, getDomain, getStatusColor } from '../utils/helpers'

function JobCard({ item, onDelete, onBookmark }) {
  return (
    <article className="job-card">
      <img
        className="company-logo"
        src={`https://logo.clearbit.com/${getDomain(item.company)}`}
        alt={`${item.company} logo`}
        onError={(e) => {
          e.currentTarget.src = 'https://placehold.co/80x80?text=Logo'
        }}
      />

      <div className="job-card-main">
        <h3>{item.company}</h3>
        <p>{item.role}</p>
        <div className="job-meta">
          <span className={`status-pill ${getStatusColor(item.status)}`}>{item.status}</span>
          <span>Applied: {formatDate(item.appliedDate)}</span>
          <span>Salary: ${Number(item.salary).toLocaleString()}</span>
        </div>
      </div>

      <div className="card-actions">
        <button type="button" onClick={() => onBookmark(item.id)}>
          {item.bookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </button>
        <Link to={`/applications/${item.id}`}>
          <FaEdit />
        </Link>
        <button type="button" onClick={() => onDelete(item.id)}>
          <FaTrash />
        </button>
      </div>
    </article>
  )
}

export default JobCard