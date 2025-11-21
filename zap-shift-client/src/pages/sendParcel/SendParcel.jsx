
import React from 'react';
import { useForm } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendParcel = () => {
    const { user } = useAuth()
    const { register,
        watch,
        // formState: { errors },
        handleSubmit
    } = useForm()
    const axiosSecure = useAxiosSecure();



    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region)
    // console.log(regionsDuplicate)
    const regions = [...new Set(regionsDuplicate)];
    // console.log(regions)
    // eslint-disable-next-line react-hooks/incompatible-library
    const senderRegion = watch('senderRegion');
    const receiverRegion = watch('receiverRegion');
    // console.log(senderRegion);

    const handleSendParcel = (data) => {
        console.log(data)
        const isDocument = data.parcelType === 'document'
        const isSameDistrict = data.senderDistrict === data.receiverDistrict
        console.log(isDocument, isSameDistrict)
        let cost = 0;
        const parcelWeight = parseFloat(data.parcelWeight);

        if (isDocument) {
            cost = isSameDistrict ? 60 : 80
        }
        else {
            if (parcelWeight <= 3) {
                cost = isSameDistrict ? 110 : 150
            }
            else {
                const minCharge = isSameDistrict ? 110 : 150
                const extraWeight = parcelWeight - 3;
                const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40;
                cost = minCharge + extraCharge;
                // const extraCharge = 
            }
        }
        console.log('cost', cost);
        data.cost = cost;

        Swal.fire({
            title: "Agree with the cost?",
            // text: `You will be charge ${cost}`,
            html: `<p class='text-3xl text-secondary'>You will be charge <span class='text-red-500 font-bold'>${cost}</span> tk </p>`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "I Agree"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.post('/parcels', data)
                    .then(res => console.log("After saving parcel", res.data))

                // Swal.fire({
                //     title: "Deleted!",
                //     text: "Your file has been deleted.",
                //     icon: "success"
                // });
            }
        });



    }

    const districtByRegions = region => {
        const regionsDistricts = serviceCenters.filter(c => c.region === region);
        const districts = regionsDistricts.map(d => d.district)
        return districts;

    }


    return (
        <div className='p-5'>
            <h1 className="text-5xl font-bold text-secondary">Send a Parcel</h1>
            <h3 className="text-2xl font-bold text-secondary">Enter your parcel details</h3>
            <form onSubmit={handleSubmit(handleSendParcel)} className='mt-10 text-black'>
                <div>
                    <div>
                        <label className="label mr-5">
                            <input type="radio" {...register('parcelType')} value='document' className="radio" defaultChecked />
                            Document
                        </label>
                        <label className="label">
                            <input type="radio" {...register('parcelType')} value='non-document' className="radio" />
                            Non-Document
                        </label>

                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                        <fieldset className="fieldset">
                            <label className="label">Parcel Name</label>
                            <input type="text" {...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label">Parcel Weight(kg)</label>
                            <input type="number" {...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight" />
                        </fieldset>

                    </div>
                </div>
                <div className='my-7'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
                        <div>
                            <h3 className="text-2xl font-semibold text-secondary">Sender Details</h3>
                            <fieldset className="fieldset">
                                <label className="label">Sender Name</label>
                                <input type="text" defaultValue={user?.displayName} {...register('senderName')} className="input w-full" placeholder="Sender Name" />

                                <label className="label">Sender Email</label>
                                <input type="text" defaultValue={user?.email} {...register('senderEmail')} className="input w-full" placeholder="Sender Email" />

                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Sender Regions</legend>
                                    <select defaultValue="Pick a Region" {...register('senderRegion')} className="select w-full">
                                        <option disabled={true}>Pick a Region</option>
                                        {
                                            regions.map((region, i) => <option key={i} value={region}>{region}</option>)
                                        }
                                    </select>
                                </fieldset>


                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Sender District</legend>
                                    <select defaultValue="Pick a District" {...register('senderDistrict')} className="select w-full">
                                        <option disabled={true}>Pick a District</option>
                                        {
                                            districtByRegions(senderRegion).map((region, i) => <option key={i} value={region}>{region}</option>)
                                        }
                                    </select>

                                </fieldset>

                                <label className="label">Sender Address</label>
                                <input type="text" {...register('senderAddress')} className="input w-full" placeholder="Sender Address" />

                                <label className="label">Sender Phone No</label>
                                <input type="text" {...register('senderPhoneNo')} className="input w-full" placeholder="Sender Phone No" />



                                <label className="label">Pick Up Instruction</label>
                                <textarea type="text" {...register('pickUpInstruction')} className="input w-full h-28" placeholder="Pick Up Instruction" ></textarea>
                            </fieldset>

                        </div>
                        <div>
                            <h3 className="text-2xl font-semibold text-secondary">Receiver Details</h3>
                            <fieldset className="fieldset">
                                <label className="label">Receiver Name</label>
                                <input type="text" {...register('receiverName')} className="input w-full" placeholder="Receiver Name" />

                                <label className="label">Receiver Email</label>
                                <input type="text" {...register('receiverEmail')} className="input w-full" placeholder="Receiver Email" />

                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Receiver Regions</legend>
                                    <select defaultValue="Delivery a Region" {...register('receiverRegion')} className="select w-full">
                                        <option disabled={true}>Delivery a Region</option>
                                        {
                                            regions.map((region, i) => <option key={i} value={region}>{region}</option>)
                                        }
                                    </select>
                                </fieldset>


                                <fieldset className="fieldset">
                                    <legend className="fieldset-legend">Receiver District</legend>
                                    <select defaultValue="Delivery a District" {...register('receiverDistrict')} className="select w-full">
                                        <option disabled={true}>Delivery a District</option>
                                        {
                                            districtByRegions(receiverRegion).map((region, i) => <option key={i} value={region}>{region}</option>)
                                        }
                                    </select>

                                </fieldset>





                                <label className="label">Receiver Address</label>
                                <input type="text" {...register('receiverAddress')} className="input w-full" placeholder="Receiver Address" />

                                <label className="label">Receiver Phone No</label>
                                <input type="text" {...register('receiverPhoneNo')} className="input w-full" placeholder="Receiver Phone No" />

                                <label className="label">Delivery Instruction</label>
                                <textarea type="text" {...register('deliveryInstruction')} className="input w-full h-28" placeholder="Delivery Instruction" ></textarea>
                            </fieldset>

                        </div>
                    </div>
                    <div></div>
                </div>
                <button type="submit" className='btn btn-primary text-black my-5'>Send Parcel</button>

            </form>

        </div>
    );
};

export default SendParcel;