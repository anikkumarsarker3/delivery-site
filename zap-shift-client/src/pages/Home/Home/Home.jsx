import React from 'react';
import Banner from '../Banner/Banner';
import HowItWork from '../HowItWork/HowItWork';
import OurServices from '../OurServices/OurServices';
import Brands from '../Brands/Brands';
import LiveTrack from '../LiveTrack/LiveTrack';
import Merchant from '../Merchant/Merchant';
import Reviews from '../Reviews/Reviews';
const reviewPromise = fetch('/reviews.json').then(res => res.json())

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HowItWork></HowItWork>
            <OurServices></OurServices>
            <Brands></Brands>
            <LiveTrack></LiveTrack>
            <Merchant></Merchant>
            <Reviews reviewPromise={reviewPromise}></Reviews>
        </div>
    );
};

export default Home;