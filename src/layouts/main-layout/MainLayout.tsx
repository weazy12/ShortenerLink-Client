import { Outlet } from 'react-router-dom';
import './MainLayout.scss';
import { Header } from '@/components/header/Header';

export const MainLayout = () => {
    return (
        <div className="main-layout">
            <Header/>
            <main className="main-layout__content">
                <Outlet />
            </main>
            <footer className="main-layout__footer">
                <p>© {new Date().getFullYear()} ShortenerLink</p>
            </footer>
        </div>
    );
};
