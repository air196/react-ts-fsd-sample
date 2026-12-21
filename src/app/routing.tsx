import { lazy } from 'react';

import { BrowserRouter, Routes, Route, Navigate } from 'react-router';

import { Routes as PagesRoutes } from '../shared/config';

import { lazyComponentWithStore } from '../shared/lazy-component-with-store';

import { MainLayout } from './layouts/main';


const LazyEmployeesPage = lazyComponentWithStore(
    () => import('../pages').then((m) => m.EmployeesPage),
    () => import('../entities/employees-departments/stores').then((m) => m.EmployeesStore)
);
const LazyDepartmentsPage = lazyComponentWithStore(
    () => import('../pages').then((m) => m.DepartmentsPage),
    () => import('../entities/employees-departments/stores').then((m) => m.DepartmentsStore)
);
const LazyCurrenciesPage = lazy(() => import('../pages/currencies'));


export const Routing = () => {
    return <BrowserRouter>
        <Routes>
            <Route element={<MainLayout />}>
                <Route path={PagesRoutes.Employees} element={<LazyEmployeesPage />} />
                <Route path={PagesRoutes.Departments} element={<LazyDepartmentsPage />} />
                <Route path={PagesRoutes.Currencies} element={<LazyCurrenciesPage />} />
            </Route>
            
            <Route path='*' element={<Navigate to='/departments' />} />
        </Routes>
    </BrowserRouter>
}