import React from 'react';
import servicePng from '../../../assets/service.png'
const ServicesCard = () => {
    return (
        <div>
            <div className='rounded-3xl bg-white p-6 text-center hover:bg-primary duration-700'>
                <img src={servicePng} alt="" className='mx-auto bg-gradient-to-b from-gray-100 to-white p-5 rounded-full' />
                <h4 className='text-secondary text-lg font-bold my-6'>Booking Pick & Drop</h4>
                <p className='text-base '>From personal packages to business shipments — we deliver on time, every time.</p>
            </div>
        </div>
    );
};

export default ServicesCard;