import { NavLink } from 'react-router';
import Header from '../../widgets/header';

import './index.scss';


export default function NotFoundPage() {
    return <>
        <title>Страница не найдена</title>
        <Header />
        <div id='not-found-page' className='page'>
            <div className='page-content'>
                <h1>Страница не найдена</h1>
                <NavLink to='/'>На главную</NavLink>
            </div>
        </div>
    </>
}