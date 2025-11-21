import React from 'react';
import Logo from '../components/Logo/Logo';
import { Outlet } from 'react-router';
import AuthImg from '../assets/authImage.png'

const AuthLayout = () => {
    return (
        <div className='max-w-7xl mx-auto bg-white p-10 my-8 rounded-3xl'>
            <Logo></Logo>
            <div className='flex flex-col md:flex-row justify-between items-center p-5 gap-10'>
                <div className='flex-1'>
                    <Outlet></Outlet>
                </div>
                <div className='flex-1'>
                    <img src={AuthImg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;