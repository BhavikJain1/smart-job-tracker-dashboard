import { format } from 'date-fns'
import MonthlyApplicationsChart from '../components/Charts/MonthlyApplicationsChart'
import StagePieChart from '../components/Charts/StagePieChart'
import { useApplications } from '../hooks/useApplications'

function Analytics() {
  const { applications } = useApplications()

  const stageData = [
    { name: 'Applied', value: applications.filter((item) => item.status === 'Applied').length },
    {
      name: 'Interview Scheduled',
      value: applications.filter((item) => item.status === 'Interview Scheduled').length,
    },
    { name: 'Offer Received', value: applications.filter((item) => item.status === 'Offer Received').length },
    { name: 'Rejected', value: applications.filter((item) => item.status === 'Rejected').length },
  ]

  const monthlyMap = applications.reduce((acc, item) => {
    const key = format(new Date(item.appliedDate), 'MMM yyyy')
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  const monthlyData = Object.entries(monthlyMap).map(([month, total]) => ({ month, total }))

  return (
    <section>
      <div className="section-header">
        <h1>Analytics</h1>
      </div>

      {applications.length === 0 ? (
        <p className="empty-state">Add applications to view analytics.</p>
      ) : (
        <div className="analytics-grid">
          <StagePieChart data={stageData} />
          <MonthlyApplicationsChart data={monthlyData} />
        </div>
      )}
    </section>
  )
}

export default Analytics