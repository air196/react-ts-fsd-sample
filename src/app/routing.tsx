import { BrowserRouter, Routes, Route } from 'react-router';

import { CurrenciesPage, EmployeesPage, DepartmentsPage, NotFoundPage } from '../pages';

import { EmployeesStore, DepartmentsStore } from '../entities/employees-departments/stores';


export const Routing = () => {
    return <BrowserRouter>
        <Routes>
            <Route path='currencies' element={<CurrenciesPage />} />
            <Route path='employees' element={<EmployeesPage store={new EmployeesStore} />} />
            <Route path='departments' element={<DepartmentsPage store={new DepartmentsStore} />} />
            
            <Route path='*' element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
}