import React from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
// import './styles.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import img1 from '../../../assets/brands/amazon.png';
import img2 from '../../../assets/brands/amazon_vector.png';
import img3 from '../../../assets/brands/casio.png';
import img4 from '../../../assets/brands/moonstar.png';
import img5 from '../../../assets/brands/randstad.png';
import img6 from '../../../assets/brands/star.png';
import img7 from '../../../assets/brands/start_people.png';

const brandsLogo = [img1, img2, img3, img4, img5, img6, img7];

const Brands = () => {
    return (
        <div>
            <h1 className='text-2xl font-bold text-secondary text-center my-5'>We've helped thousands of sales teams</h1>

            <Swiper
                slidesPerView={4}
                centeredSlides={true}
                spaceBetween={30}
                grabCursor={true}
                loop={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                className='mb-7'
            >
                {
                    brandsLogo.map((brand) => <SwiperSlide><img src={brand} alt="" /></SwiperSlide>)
                }


            </Swiper>
        </div>
    );
};

export default Brands;