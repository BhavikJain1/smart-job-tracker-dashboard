import { createContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import { fetchMockJobs } from '../services/api'
import { createApplicationFromProduct, sortApplications } from '../utils/helpers'
import { useLocalStorage } from '../hooks/useLocalStorage'

export const ApplicationContext = createContext(null)

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage('applications', [])
  const [isHydrating, setIsHydrating] = useState(false)

  useEffect(() => {
    async function hydrateInitialData() {
      if (applications.length > 0) return

      setIsHydrating(true)
      try {
        const products = await fetchMockJobs()
        const seed = products.slice(0, 12).map(createApplicationFromProduct)
        setApplications(seed)
      } catch (_error) {
        toast.error('Failed to load starter jobs')
      } finally {
        setIsHydrating(false)
      }
    }

    hydrateInitialData()
  }, [applications.length, setApplications])

  function addApplication(payload) {
    setApplications((prev) => [{ ...payload, id: crypto.randomUUID(), bookmarked: false }, ...prev])
    toast.success('Application added')
  }

  function updateApplication(id, payload) {
    setApplications((prev) => prev.map((item) => (item.id === id ? { ...item, ...payload } : item)))
    toast.success('Application updated')
  }

  function deleteApplication(id) {
    setApplications((prev) => prev.filter((item) => item.id !== id))
    toast.info('Application removed')
  }

  function toggleBookmark(id) {
    setApplications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, bookmarked: !item.bookmarked } : item)),
    )
  }

  const value = useMemo(
    () => ({
      applications,
      isHydrating,
      addApplication,
      updateApplication,
      deleteApplication,
      toggleBookmark,
      getById: (id) => applications.find((item) => item.id === id),
      sortApplications,
    }),
    [applications, isHydrating],
  )

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>
}