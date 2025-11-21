import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AboutUs from "../pages/AboutUs/AboutUs";
import Story from "../pages/AboutUs/Story";
import Mission from "../pages/AboutUs/Mission";
import Success from "../pages/AboutUs/Success";
import TeamOthers from "../pages/AboutUs/TeamOthers";
import ErrorPage from "../pages/Error/ErrorPage";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import Rider from "../pages/Rider/Rider";
import PrivateRoute from "./PrivateRoute";
import ForgetPass from "../pages/Auth/ForgetPass/ForgetPass";
import SendParcel from "../pages/sendParcel/SendParcel";
import DashBoardLayout from "../Layouts/DashBoardLayout";
import Myparcels from "../pages/Dashboard/Myparcels";
import Payment from "../pages/Dashboard/Payment";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout></RootLayout>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path: '/rider',
                element: <PrivateRoute>
                    <Rider></Rider>
                </PrivateRoute>

            },
            {
                path: '/send-parcel',
                element: <PrivateRoute>
                    <SendParcel></SendParcel>
                </PrivateRoute>,
                loader: () => fetch('/serviceCenter.json').then(res => res.json())

            },
            {
                path: '/coverage',
                element: <Coverage></Coverage>,
                loader: () => fetch('/serviceCenter.json').then(res => res.json())
            },
            {
                path: '/about-us',
                element: <AboutUs></AboutUs>,
                children: [
                    {
                        path: '/about-us',
                        element: <Story></Story>

                    },
                    {
                        path: 'mission',
                        element: <Mission></Mission>

                    },
                    {
                        path: 'success',
                        element: <Success></Success>
                    },
                    {
                        path: 'team-others',
                        element: <TeamOthers></TeamOthers>
                    },
                ]
            },
        ]
    },
    {
        path: '/',
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: '/forget-pass',
                element: <ForgetPass></ForgetPass>
            },
        ]
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashBoardLayout></DashBoardLayout></PrivateRoute>,
        children: [
            {
                path: 'my-parcels',
                element: <Myparcels></Myparcels>,
            },
            {
                path: 'payment/:parcelId',
                element: <Payment></Payment>
            },
        ]
    }

]);