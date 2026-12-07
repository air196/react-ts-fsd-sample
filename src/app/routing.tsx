import { BrowserRouter, Routes, Route } from 'react-router';

import CurrenciesPage from '../pages/currencies';
import NotFoundPage from '../pages/not-found';


export default function Routing() {
    return <BrowserRouter>
        <Routes>
            <Route path='currencies' element={<CurrenciesPage />} />
            
            <Route path='*' element={<NotFoundPage />} />
        </Routes>
    </BrowserRouter>
}