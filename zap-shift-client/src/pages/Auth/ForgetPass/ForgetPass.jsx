import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const ForgetPass = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { emailValue, userResetPassword } = useAuth()
    // console.log(emailValue)
    const handleForgetPassword = (data) => {
        console.log(data)
        userResetPassword(data.email)
            .then(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Check the Email , Change the PassWord",
                    showConfirmButton: false,
                    timer: 3500
                });
            })
            .catch(() => {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: "Fail Change the PassWord",
                    showConfirmButton: false,
                    timer: 3500
                });
            })

    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className='text-4xl text-secondary font-extrabold'>Forgot Password</h1>
                <p>Enter your email address and we’ll send you a reset link.</p>
                <form onSubmit={handleSubmit(handleForgetPassword)}>
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" {...register('email', { required: true })} className="input" defaultValue={emailValue} placeholder="Email" />
                        {
                            errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
                        }
                        <button className="btn bg-primary mt-4">Send</button>
                    </fieldset>
                </form>
                <p className='text-gray-600'>Remember your password?<Link className='underline' state={location.state} to='/login'> Login</Link> </p>

            </div>
        </div>
    );
};

export default ForgetPass;