import React from 'react';
import { NavLink } from 'react-router';

const AboutNav = () => {
    const links = <>
        <li><NavLink to='/about-us' end className={({ isActive }) => isActive ? 'bg-primary font-bold' : ''}>Story</NavLink></li>
        <li><NavLink to='/about-us/mission' className={({ isActive }) => isActive ? 'bg-primary font-bold' : ''}>Mission</NavLink></li>
        <li><NavLink to='/about-us/success' className={({ isActive }) => isActive ? 'bg-primary font-bold' : ''}>Success</NavLink></li>
        <li><NavLink to='/about-us/team-others' className={({ isActive }) => isActive ? 'bg-primary font-bold' : ''}>Team & Others</NavLink></li>

    </>
    return (
        <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
                {links}
            </ul>
        </div>
    );
};

export default AboutNav;