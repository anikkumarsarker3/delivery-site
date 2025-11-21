import React, { use } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import ReviewCard from './ReviewCard';
import Customer from '../../../assets/customer-top.png'

const Reviews = ({ reviewPromise }) => {
    const reviews = use(reviewPromise)
    console.log(reviews)
    return (

        <div className='my-12'>
            <div className='my-10'>
                <img src={Customer} alt="" className='mx-auto' />
                <h1 className='text-center font-extrabold text-4xl text-secondary my-5'>What our customers are sayings</h1>
                <p className='text-gray-600 text-base leading-relaxed mx-auto text-center w-1/2'>Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!</p>
            </div>

            <Swiper
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={3}
                loop={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                coverflowEffect={{
                    rotate: 30,
                    stretch: '50%',
                    depth: 200,
                    modifier: 1,
                    scale: 0.75,
                    slideShadows: true,
                }}
                pagination={true}
                modules={[EffectCoverflow, Pagination, Autoplay]}
                className="mySwiper"

            >
                {
                    reviews.map(review => <SwiperSlide key={review.id}><ReviewCard review={review}></ReviewCard></SwiperSlide>)
                }


            </Swiper>
        </div>

    );
};

export default Reviews;