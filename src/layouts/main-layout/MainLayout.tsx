import { Outlet, useLocation, NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import { ROUTES } from '@/const/routes';
import './MainLayout.css';

export const MainLayout = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, [pathname]);

    return (
        <div className="main-layout">
            <header className="main-layout__header">
                <nav className="main-layout__nav">
                    <NavLink to={ROUTES.HOME} className="main-layout__logo">
                        ShortenerLink
                    </NavLink>
                    <ul className="main-layout__nav-list">
                        <li>
                            <NavLink to={ROUTES.SHORT_URLS} className={({ isActive }) => isActive ? 'active' : ''}>
                                URLs
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to={ROUTES.ABOUT} className={({ isActive }) => isActive ? 'active' : ''}>
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to={ROUTES.LOGIN} className={({ isActive }) => isActive ? 'active' : ''}>
                                Login
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to={ROUTES.REGISTER} className={({ isActive }) => isActive ? 'active' : ''}>
                                Register
                            </NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
            <main className="main-layout__content">
                <Outlet />
            </main>
            <footer className="main-layout__footer">
                <p>© {new Date().getFullYear()} ShortenerLink</p>
            </footer>
        </div>
    );
};
