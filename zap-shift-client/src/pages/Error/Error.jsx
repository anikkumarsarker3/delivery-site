import React from 'react';
import ErrorIcon from '../../assets/errIcon.png'
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='bg-white py-10 w-2/3 rounded-2xl text-center mx-auto'>
            <img src={ErrorIcon} alt="" className='mx-auto' />
            <Link to='/' className='btn bg-primary font-bold'>Go Home</Link>
        </div>
    );
};

export default Error;