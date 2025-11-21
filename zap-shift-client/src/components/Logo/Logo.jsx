import React from 'react';
import logo from '../../assets/logo.png'
import { NavLink } from 'react-router';

const Logo = () => {
    return (
        <NavLink to='/'>
            <div className='flex items-center'>
                <img src={logo} alt="" />
                <h3 className="text-3xl font-extrabold -ms-4 mt-3">ZapShift</h3>
            </div>
        </NavLink>
    );
};

export default Logo;