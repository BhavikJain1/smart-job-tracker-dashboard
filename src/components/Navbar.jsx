import { NavLink } from 'react-router-dom'
import { FaBriefcase } from 'react-icons/fa'

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <FaBriefcase />
        <span>Smart Job Tracker</span>
      </div>

      <nav className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/applications">Applications</NavLink>
        <NavLink to="/applications/new">Add Application</NavLink>
        <NavLink to="/analytics">Analytics</NavLink>
      </nav>
    </header>
  )
}

export default Navbar