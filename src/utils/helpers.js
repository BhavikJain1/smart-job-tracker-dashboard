import { format, isValid, parseISO } from 'date-fns'

const statuses = ['Applied', 'Interview Scheduled', 'Rejected', 'Offer Received']
const platforms = ['LinkedIn', 'Referral', 'Company Site', 'Naukri']
const locations = ['Remote', 'Hybrid', 'On-site']

export function createApplicationFromProduct(product, index) {
  const status = statuses[index % statuses.length]
  const salary = Math.round(Number(product.price) * 1000)
  const appliedDate = new Date(Date.now() - index * 86400000 * 6)

  return {
    id: crypto.randomUUID(),
    company: product.brand || product.title,
    role: product.category || 'Software Engineer',
    location: locations[index % locations.length],
    salary,
    platform: platforms[index % platforms.length],
    status,
    appliedDate: appliedDate.toISOString(),
    interviewDate:
      status === 'Interview Scheduled' || status === 'Offer Received'
        ? new Date(appliedDate.getTime() + 86400000 * 5).toISOString()
        : '',
    notes: product.description,
    bookmarked: index % 4 === 0,
  }
}

export function formatDate(value) {
  if (!value) return '-'
  const parsed = typeof value === 'string' ? parseISO(value) : value
  if (!isValid(parsed)) return '-'
  return format(parsed, 'dd MMM yyyy')
}

export function getDomain(company) {
  return `${company.toLowerCase().replace(/[^a-z0-9]/g, '') || 'example'}.com`
}

export function sortApplications(items, key) {
  const cloned = [...items]
  const sorters = {
    appliedDate: (a, b) => new Date(b.appliedDate) - new Date(a.appliedDate),
    salary: (a, b) => Number(b.salary) - Number(a.salary),
    company: (a, b) => a.company.localeCompare(b.company),
  }

  return cloned.sort(sorters[key] || sorters.appliedDate)
}

export function getStatusColor(status) {
  return {
    Applied: 'status-applied',
    'Interview Scheduled': 'status-interview',
    Rejected: 'status-rejected',
    'Offer Received': 'status-offer',
  }[status] || 'status-default'
}