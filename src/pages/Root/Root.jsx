import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../components/Footer/Footer';
import { ClipLoader } from 'react-spinners';

const Root = () => {
     const navigation = useNavigation();
      const isLoading = navigation.state === 'loading';
    return (
        <div className='bg-white inter'>
            <Navbar></Navbar>
            {isLoading ? (
                <div className='flex justify-center items-center min-h-[400px]'>
                    <ClipLoader color="#9f62f2" size={60} />
                </div>
            ) : (
                <Outlet></Outlet>
            )}
            <Footer></Footer>
        </div>
    );
};

export default Root;