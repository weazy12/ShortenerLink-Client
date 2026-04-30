import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/const/routes';
import { MainLayout } from '@/layouts/main-layout/MainLayout';
import { AboutPage } from '@/pages/about/AboutPage';
import { LoginPage } from '@/pages/login/LoginPage';
import { RegisterPage } from '@/pages/register/RegisterPage';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { ShortUrlInfoPage } from '@/pages/short-url-info-page/ShortUrlInfoPage';
import { ShortUrlsPage } from '@/pages/short-urls-page/ShortUrlsPage';

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index element={<ShortUrlsPage />} />
                    <Route path={ROUTES.SHORT_URLS} element={<ShortUrlsPage />} />
                    <Route path={ROUTES.SHORT_URL_INFO} element={<ShortUrlInfoPage />} />
                    <Route path={ROUTES.ABOUT} element={<AboutPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
                <Route path={ROUTES.LOGIN} element={<LoginPage />} />
                <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            </Routes>
        </BrowserRouter>
    );
};
