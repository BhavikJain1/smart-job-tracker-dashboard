import { Link } from 'react-router-dom'
import { useApplications } from '../hooks/useApplications'
import { formatDate } from '../utils/helpers'

function Dashboard() {
  const { applications, isHydrating } = useApplications()

  const metrics = {
    total: applications.length,
    interviews: applications.filter((item) => item.status === 'Interview Scheduled').length,
    offers: applications.filter((item) => item.status === 'Offer Received').length,
    rejections: applications.filter((item) => item.status === 'Rejected').length,
  }

  const upcomingInterviews = applications
    .filter((item) => item.interviewDate)
    .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
    .slice(0, 5)

  const bookmarked = applications.filter((item) => item.bookmarked).slice(0, 5)

  return (
    <section>
      <div className="section-header">
        <h1>Dashboard</h1>
        <Link className="primary-btn" to="/applications/new">
          + New Application
        </Link>
      </div>

      {isHydrating && <div className="loading">Loading starter jobs...</div>}

      <div className="metric-grid">
        <div className="metric-card"><p>Total Applications</p><h2>{metrics.total}</h2></div>
        <div className="metric-card"><p>Interviews</p><h2>{metrics.interviews}</h2></div>
        <div className="metric-card"><p>Offers</p><h2>{metrics.offers}</h2></div>
        <div className="metric-card"><p>Rejections</p><h2>{metrics.rejections}</h2></div>
      </div>

      <div className="two-column">
        <div className="panel">
          <h3>Upcoming Interviews</h3>
          {upcomingInterviews.length === 0 ? (
            <p className="empty-state">No interviews scheduled.</p>
          ) : (
            upcomingInterviews.map((item) => (
              <div key={item.id} className="list-row">
                <span>{item.company} - {item.role}</span>
                <span>{formatDate(item.interviewDate)}</span>
              </div>
            ))
          )}
        </div>

        <div className="panel">
          <h3>Bookmarked Jobs</h3>
          {bookmarked.length === 0 ? (
            <p className="empty-state">No bookmarks yet.</p>
          ) : (
            bookmarked.map((item) => (
              <div key={item.id} className="list-row">
                <span>{item.company}</span>
                <span>{item.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default Dashboard