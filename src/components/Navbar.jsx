import { NavLink } from "react-router-dom"
import { useState, useEffect } from "react"

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "glass shadow-sm py-4" : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-12">
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">
          Aleena<span className=""> Badar</span>
        </h1>

        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-emerald-600"
                : "text-slate-600 hover:text-emerald-500 transition-colors"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "text-emerald-600"
                : "text-slate-600 hover:text-emerald-500 transition-colors"
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-emerald-600"
                : "text-slate-600 hover:text-emerald-500 transition-colors"
            }
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
