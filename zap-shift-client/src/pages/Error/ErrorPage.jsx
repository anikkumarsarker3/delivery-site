import React from 'react';
import Navbar from '../Shared/Navbar/Navbar';
import Footer from '../Shared/Footer/Footer';
import Error from './Error';

const ErrorPage = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <Navbar></Navbar>
            <div className='mt-28'></div>
            <Error></Error>
            <Footer></Footer>
        </div>
    );
};

export default ErrorPage;