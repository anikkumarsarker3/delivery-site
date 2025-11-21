import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'
import { useLoaderData } from 'react-router';

const Coverage = () => {
    const position = [23.6850, 90.3563]
    const serviceCenters = useLoaderData();
    console.log(serviceCenters)
    const mapRef = useRef()
    const handleSearch = (e) => {
        e.preventDefault();
        const location = e.target.location.value;
        const district = serviceCenters.find(c => c.district.toLowerCase().includes(location.toLowerCase()))
        if (district) {
            const coord = [district.latitude, district.longitude];
            mapRef.current.flyTo(coord, 12)

        }

    }
    return (
        <div className='bg-white p-7 rounded-2xl'>
            <h2 className="text-5xl font-bold text-secondary mt-10">We are available in 64 districts</h2>
            <div className='my-10'>
                <form onSubmit={handleSearch}>
                    <label className="input">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" className="grow" placeholder="Search" name='location' />

                    </label>
                </form>

            </div>
            <h3 className='text-3xl my-5 font-bold'>We deliver almost all over Bangladesh</h3>
            <div className='border w-full rounded-4xl mb-10 z-0'>
                <MapContainer
                    center={position}
                    zoom={8}
                    scrollWheelZoom={false}
                    className='h-[800px] rounded-4xl overflow-hidden relative z-0'
                    ref={mapRef}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />

                    {
                        serviceCenters.map(center => <Marker position={[center.latitude, center.longitude]}>
                            <Popup>
                                A pretty CSS3 popup. <br /> Easily customizable.
                            </Popup>
                        </Marker>)
                    }


                </MapContainer>
            </div>

        </div>
    );
};

export default Coverage;