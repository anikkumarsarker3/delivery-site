import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation } from 'react-router';
import SocialLogin from '../Login/SocialLogin';
import axios from 'axios';

const Register = () => {
    const { register, handleSubmit, formState: { errors }, } = useForm();
    const { userRegister, updateUserProfile } = useAuth();
    const location = useLocation();
    console.log(location)
    const handleRegitration = (data) => {
        console.log("form data", data);
        const profileImage = data.photo[0];
        userRegister(data.email, data.password)
            .then(() => {
                const formData = new FormData();
                formData.append('image', profileImage)
                const photoURL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_imageHost}`
                axios.post(photoURL, formData)
                    .then(res => {
                        console.log('after image upload', res)
                        const profile = {
                            displayName: data.name,
                            photoURL: res.data.data.url
                        }
                        updateUserProfile(profile)
                            .then(() => console.log('profile upload sucxessful'))
                            .catch(er => console.log(er))

                    })
                console.log('Login Successful')
            })
            .catch(() => {
                console.log('Login Failed')
            })

    }
    return (
        <div className='mx-auto '>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body">
                    <h1 className='text-4xl text-secondary font-extrabold'>Create an Account</h1>
                    <p>Register with ZapShift</p>
                    <form onSubmit={handleSubmit(handleRegitration)}>
                        <fieldset className="fieldset">
                            <label className="label">Name</label>
                            <input type="text" {...register('name', { required: true })} className="input" placeholder="Name" />
                            {
                                errors.name?.type === 'required' && <p className='text-red-500'>Name is required</p>
                            }
                            <label className="label">Photo</label>
                            <input type="file" {...register('photo', { required: true })} className="file-input" placeholder="Photo" />
                            {
                                errors.photo?.type === 'required' && <p className='text-red-500'>Photo is required</p>
                            }

                            <label className="label">Email</label>
                            <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
                            {
                                errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>
                            }
                            <label className="label">Password</label>
                            <input type="password" {...register('password', {
                                required: true, minLength: 6, pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
                            })} className="input" placeholder="Password" />
                            {
                                errors.password?.type === 'required' && <p className='text-red-500'>Password is required</p>
                            }
                            {
                                errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 character or longer</p>
                            }
                            {
                                errors.password?.type === 'pattern' && <p className='text-red-500'>Password must be At least one uppercase,*one lowercase,one number and one special character </p>
                            }
                            <button className="btn bg-primary mt-4">Register</button>
                        </fieldset>
                    </form>
                    <p>Already have an account? <Link className='underline' state={location.state} to='/login'> Login</Link> </p>
                    <div className='w-full'>

                        <SocialLogin></SocialLogin>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Register;