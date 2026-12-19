import { NavLink } from 'react-router';

import { Typography } from 'antd';

import Header from '../../widgets/header';

import './index.scss';


export const NotFoundPage = () => {

    const { Title } = Typography;

    return <>
        <title>Страница не найдена</title>
        <Header />
        <div id='not-found-page' className='page'>
            <div className='page-content'>
                <Title level={1}>Страница не найдена</Title>
                <NavLink to='/'>На главную</NavLink>
            </div>
        </div>
    </>
}


export default NotFoundPage;