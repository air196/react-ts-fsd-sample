import { Outlet } from 'react-router';

import Header from '../../../widgets/header';
import { Sidebar } from '../../../widgets/sidebar';


export const MainLayout = () => {
    return (
        <div style={{ minHeight: '100vh' }}>
            <Header />
            <div style={{ display: 'grid', gridTemplateColumns: 'max-content auto' }}>
                <Sidebar />
                <Outlet />
            </div>
        </div>
    );
};