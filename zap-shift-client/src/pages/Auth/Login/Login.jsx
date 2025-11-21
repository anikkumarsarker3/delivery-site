import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from './SocialLogin';

const Login = () => {


    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const { signInUser, setEmailValue } = useAuth()
    const location = useLocation();
    const navigate = useNavigate()
    // console.log(location)
    const email = watch('email');
    useEffect(() => {
        setEmailValue(email)
    }, [email, setEmailValue])

    const handleLogin = (data) => {
        console.log(data)
        signInUser(data.email, data.password)
            .then((data) => {
                console.log(data.user.providerData[0].providerId)
                navigate(location?.state || '/')
            })
            .catch(err => console.log(err))
    }
    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <h1 className='text-4xl text-secondary font-extrabold'>Welcome Back</h1>
                <p>Login with ZapShift</p>
                <form onSubmit={handleSubmit(handleLogin)}>
                    <fieldset className="fieldset">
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

                        <div><Link to='/forget-pass' className="link link-hover underline">Forgot password?</Link></div>
                        <button className="btn bg-primary mt-4">Login</button>
                    </fieldset>
                </form>
                <p className='text-gray-600'>Don’t have any account? <Link className='underline' state={location.state} to='/register'>Register</Link> </p>
                <SocialLogin></SocialLogin>
            </div>
        </div>
    );
};

export default Login;