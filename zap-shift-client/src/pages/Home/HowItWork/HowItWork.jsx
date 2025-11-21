import React from 'react';
import bookingIconImg from '../../../assets/bookingIcon.png'

const HowItWork = () => {
    return (
        <div className='my-12 px-20'>
            <h1 className='text-center md:text-left text-3xl mb-8 font-extrabold text-secondary'>How it Works</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center items-center gap-6'>
                <div className='rounded-3xl bg-white p-6'>
                    <img src={bookingIconImg} alt="" />
                    <h4 className='text-secondary text-lg font-bold my-6'>Booking Pick & Drop</h4>
                    <p className='text-base '>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='rounded-3xl bg-white p-6'>
                    <img src={bookingIconImg} alt="" />
                    <h4 className='text-secondary text-lg font-bold my-6'>Cash On Delivery</h4>
                    <p className='text-base '>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='rounded-3xl bg-white p-6'>
                    <img src={bookingIconImg} alt="" />
                    <h4 className='text-secondary text-lg font-bold my-6'>Delivery Hub</h4>
                    <p className='text-base '>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
                <div className='rounded-3xl bg-white p-6'>
                    <img src={bookingIconImg} alt="" />
                    <h4 className='text-secondary text-lg font-bold my-6'>Booking SME & Corporate</h4>
                    <p className='text-base '>From personal packages to business shipments — we deliver on time, every time.</p>
                </div>
            </div>
        </div>
    );
};

export default HowItWork;