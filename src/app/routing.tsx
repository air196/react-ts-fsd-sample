import { lazy } from 'react';

import { BrowserRouter, Routes, Route } from 'react-router';

import { lazyComponentWithStore } from '../shared/lazy-component-with-store';


const LazyEmployeesPage = lazyComponentWithStore(
    () => import('../pages').then((m) => m.EmployeesPage),
    () => import('../entities/employees-departments/stores').then((m) => m.EmployeesStore)
);
const LazyDepartmentsPage = lazyComponentWithStore(
    () => import('../pages').then((m) => m.DepartmentsPage),
    () => import('../entities/employees-departments/stores').then((m) => m.DepartmentsStore)
);
const LazyCurrenciesPage = lazy(() => import('../pages/currencies'));
const LazyNotFoundPage = lazy(() => import('../pages/not-found'));


export const Routing = () => {
    return <BrowserRouter>
        <Routes>
            <Route path='employees' element={<LazyEmployeesPage />} />
            <Route path='departments' element={<LazyDepartmentsPage />} />
            <Route path='currencies' element={<LazyCurrenciesPage />} />
            
            <Route path='*' element={<LazyNotFoundPage />} />
        </Routes>
    </BrowserRouter>
}