import { Outlet } from 'react-router';

import Header from '../../../widgets/header';


export const MainLayout = () => {
    return (
        <div style={{ minHeight: '100vh' }}>
            <Header />
            <Outlet />
        </div>
    );
};