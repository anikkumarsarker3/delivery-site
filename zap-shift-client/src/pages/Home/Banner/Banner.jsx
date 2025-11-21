import React from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import bannerImg1 from '../../../assets/banner/banner1.png'
import bannerImg2 from '../../../assets/banner/banner2.png'
import bannerImg3 from '../../../assets/banner/banner3.png'

const Banner = () => {
    return (
        <div className='relative mt-28'>
            <Carousel autoPlay={true} infiniteLoop={true}>
                <div>
                    <img src={bannerImg1} />

                </div>
                <div>
                    <img src={bannerImg2} />

                </div>
                <div>
                    <img src={bannerImg3} />

                </div>
            </Carousel>
            <div className='flex gap-3 absolute bottom-40 left-22'>
                <button className='btn text-[16px] bg-primary rounded-[99px]'>Track Your Parcel</button>
                <button className='btn text-[16px]'>Be A Rider</button>
            </div>
        </div>
    );
};

export default Banner;