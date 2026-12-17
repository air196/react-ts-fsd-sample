/// <reference types="vite-plugin-svgr/client" />

import { NavLink } from 'react-router';

import Logo from '../../shared/assets/images/my-company-logo.svg?react';

import './index.scss';


export default function Header() {
    const companyEmail = import.meta.env.APP_COMPANY_EMAIL;
    const companyPhone = import.meta.env.APP_COMPANY_PHONE;
    const companyPhoneLink = companyPhone?.replaceAll(/[\s()-]/g, '');

    return <div className='header'>
        <NavLink to='/' title='На главную'><Logo /></NavLink>
        <div className='contacts'>
            { companyEmail && <a href={`mailto:${companyEmail}`}>{companyEmail}</a> }
            { companyPhone && <a href={`tel:${companyPhoneLink}`}>{companyPhone}</a> }
        </div>
    </div>
}