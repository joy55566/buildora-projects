import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../../components/Footer/Footer';
import { RingLoader, PulseLoader, BounceLoader, PropagateLoader, PuffLoader, GridLoader, MoonLoader, BarLoader, BeatLoader, ClockLoader, FadeLoader  } from 'react-spinners';

const Root = () => {
     const navigation = useNavigation();
      const isLoading = navigation.state === 'loading';
    return (
        <div className='bg-white inter'>
            <Navbar></Navbar>
            {isLoading ? (
                <div className='flex justify-center items-center min-h-[500px] bg-gradient-to-br from-[#f5f5f5] to-[#e0e0e0]'>
                    <div className='text-center'>
                        <ClockLoader color="#632ee3" size={115} speedMultiplier={1.8} />
                        {/* <BarLoader color="#9f62f2" height={5} width={200} speedMultiplier={1} /> */}
                        
                        <h3 className='text-2xl font-bold bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent mt-6'>
                            Loading...
                        </h3>
                    </div>
                </div>
            ) : (
                <Outlet></Outlet>
            )}
            <Footer></Footer>
        </div>
    );
};

export default Root;