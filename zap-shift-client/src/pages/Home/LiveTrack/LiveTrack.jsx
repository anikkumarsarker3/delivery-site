import React from 'react';
import LiveTrackImg from '../../../assets/live-tracking.png'
import DileveryImg from '../../../assets/safe-delivery.png'

const LiveTrack = () => {
    return (
        <div>
            <div className='flex flex-col sm:flex-row justify-center items-center gap-10 bg-white p-5 rounded-3xl my-6'>
                <div className='sm:border-r sm:border-dashed p-10'>
                    <img src={LiveTrackImg} alt="" />
                </div>
                <div>
                    <h1 className='text-secondary text-2xl font-extrabold text-center sm:text-left'>Live Parcel Tracking</h1>
                    <p className='text-base text-center sm:text-left'>Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.</p>
                </div>

            </div>
            <div className='flex flex-col sm:flex-row justify-center items-center gap-10 bg-white p-5 rounded-3xl my-6'>
                <div className='sm:border-r sm:border-dashed p-10'>
                    <img src={DileveryImg} alt="" />
                </div>
                <div>
                    <h1 className='text-secondary text-2xl font-extrabold text-center sm:text-left'>100% Safe Delivery</h1>
                    <p className='text-base text-center sm:text-left'>We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.</p>
                </div>

            </div>
            <div className='flex flex-col sm:flex-row justify-center items-center gap-10 bg-white p-5 rounded-3xl my-6'>
                <div className='sm:border-r sm:border-dashed p-10'>
                    <img src={DileveryImg} alt="" />
                </div>
                <div>
                    <h1 className='text-secondary text-2xl font-extrabold text-center sm:text-left'>24/7 Call Center Support</h1>
                    <p className='text-base text-center sm:text-left'>Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.</p>
                </div>

            </div>

        </div>
    );
};

export default LiveTrack;