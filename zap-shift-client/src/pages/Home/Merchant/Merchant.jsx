import React from 'react';
import MerchantImg from '../../../assets/MerchantBanner.png'
import locationMerchantImg from '../../../assets/location-merchant.png'

const Merchant = () => {
    return (
        <div className='w-full bg-cover bg-center bg-no-repeat h-[700px] sm:h-[400px] rounded-2xl flex items-center my-10'
            style={{ backgroundImage: `url(${MerchantImg})` }}
        >
            <div className='flex flex-col-reverse sm:flex-row justify-between items-center px-5 gap-5'>
                <div className='text-center sm:text-left'>
                    <h1 className='text-4xl font-bold text-white'>Merchant and Customer Satisfaction is Our First Priority</h1>
                    <p className='text-white my-5'>We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.</p>
                    <div className='flex flex-col sm:flex-row gap-6'>
                        <button className='btn bg-primary rounded-4xl'>Become a Merchant</button>
                        <button className='border border-primary p-1.5 rounded-4xl text-primary'>Earn with ZapShift Courier</button>
                    </div>
                </div>

                <div>
                    <img src={locationMerchantImg} alt="" />
                </div>
            </div>


        </div>
    );
};

export default Merchant;