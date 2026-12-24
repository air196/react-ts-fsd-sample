import { Layout, Menu } from 'antd';
import { IdcardOutlined, ApartmentOutlined, DollarOutlined } from '@ant-design/icons';

import { Routes } from '../../shared/config';

import { useNavigate } from 'react-router';

import './index.scss';


const { Sider } = Layout;

export const Sidebar = () => {
    const navigate = useNavigate();
    
    return <Sider
        id='main-menu-sidebar-sider'
        title='Навигация'
        theme='light'
    >
        <Menu
            id='main-menu-sidebar-menu'
            theme='light'
            mode='inline'
            items={[
                {
                    key: Routes.Departments,
                    label: 'Отделы',
                    title: 'Отделы',
                    icon: <ApartmentOutlined />
                },
                {
                    key: Routes.Employees,
                    label: 'Сотрудники',
                    title: 'Сотрудники',
                    icon: <IdcardOutlined />
                },
                {
                    key: Routes.Currencies,
                    label: 'Курсы валют',
                    title: 'Курсы валют',
                    icon: <DollarOutlined />
                }
            ]}
            defaultSelectedKeys={[window.location.pathname]}
            onSelect={item => navigate(item.key)}
        />
    </Sider>
}