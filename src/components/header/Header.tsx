import { ROUTES } from '@/const/routes'
import { useAuth } from '@/contexts/auth/useAuth'
import './Header.scss'
import { useEffect } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

export const Header = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.LOGIN)
  }
  return (
    <header className="main-layout__header">
      <nav className="main-layout__nav">
        <NavLink to={ROUTES.HOME} className="main-layout__logo">
          ShortenerLink
        </NavLink>
        <ul className="main-layout__nav-list">
          <li>
            <NavLink
              to={ROUTES.SHORT_URLS}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              URLs
            </NavLink>
          </li>
          <li>
            <NavLink
              to={ROUTES.ABOUT}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              About
            </NavLink>
          </li>
          {isAuthenticated ? (
            <li className="main-layout__user">
              <span className="main-layout__username">{user?.userName}</span>
              <button className="main-layout__logout" onClick={handleLogout}>
                Logout
              </button>
            </li>
          ) : (
            <>
              <li>
                <NavLink
                  to={ROUTES.LOGIN}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={ROUTES.REGISTER}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  )
}
