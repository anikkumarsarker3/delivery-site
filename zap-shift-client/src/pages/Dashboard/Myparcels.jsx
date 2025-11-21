import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { FiEdit } from 'react-icons/fi';
import { FaMagnifyingGlass, FaTrashCan } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const Myparcels = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { data: parcels = [] } = useQuery({
        queryKey: ['myParcels', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/parcels?email=${user.email}`)
            console.log(res)
            return res.data;
        }
    })
    const handleParcelDelete = id => {
        console.log(id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`parcels/${id}`)
                    .then(res => {
                        console.log(res.data)
                        if (res.data.deleteCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    })
                // 
            }
        });

    }
    return (
        <div>
            <h3>All of my Parcels:{parcels.length}</h3>
            <div className="overflow-x-auto">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>SL No.</th>
                            <th>Name</th>
                            <th>Cost</th>
                            <th>Payment </th>
                            <th>Delivery status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            parcels.map((parcel, index) => <tr>
                                <th>{index + 1}</th>
                                <td>{parcel.parcelName}</td>
                                <td>{parcel.cost}</td>
                                <td>
                                    {
                                        parcel.paymentStatus === 'paid' ? <span className='text-green-600'>Paid</span> :
                                            <Link to={`/dashboard/payment/${parcel._id}`}>
                                                <button className="btn btn-primary text-black">
                                                    pay
                                                </button>
                                            </Link>
                                    }
                                </td>
                                <td>
                                    <button className='btn hover:bg-primary'>
                                        <FaMagnifyingGlass></FaMagnifyingGlass>
                                    </button>
                                    <button className='btn hover:bg-primary'>
                                        <FiEdit></FiEdit>
                                    </button>
                                    <button
                                        onClick={() => handleParcelDelete(parcel._id)}
                                        className='btn hover:bg-primary'>
                                        <FaTrashCan></FaTrashCan>
                                    </button>
                                </td>
                            </tr>)
                        }


                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Myparcels;