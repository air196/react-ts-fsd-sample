import { BrowserRouter, Routes, Route } from 'react-router';

import { CurrenciesPage } from '../pages/currencies';

import { EmployeesPage } from '../pages/employees';
import { EmployeesStore } from '../entities/employees-departments/stores/employees';

import NotFoundPage from '../pages/not-found';


export default function Routing() {
    return <BrowserRouter>
        <Routes>
            <Route path='currencies' element={<CurrenciesPage />} />
            <Route path='employees' element={<EmployeesPage store={new EmployeesStore} />} />
            
            <Route path='*' element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
}