/// <reference types="vite-plugin-svgr/client" />

import { NavLink } from 'react-router';

import { Typography } from 'antd';

import Logo from '../../shared/assets/images/my-company-logo.svg?react';

import './index.scss';


export default function Header() {

    const { Link } = Typography;

    const companyEmail = import.meta.env.APP_COMPANY_EMAIL;
    const companyPhone = import.meta.env.APP_COMPANY_PHONE;
    const companyPhoneLink = companyPhone?.replaceAll(/[\s()-]/g, '');

    return <div className='header'>
        <NavLink to='/' title='На главную'><Logo /></NavLink>
        <div className='contacts'>
            { companyEmail && <Link href={`mailto:${companyEmail}`}>{companyEmail}</Link> }
            { companyPhone && <Link href={`tel:${companyPhoneLink}`}>{companyPhone}</Link> }
        </div>
    </div>
}