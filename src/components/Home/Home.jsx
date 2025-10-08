import React from 'react';
import Banner from '../Banner/Banner';
import TradingApps from '../TradingApps/TradingApps';
import AllApps from '../AllApps/AllApps';
import AppDetails from '../AppDetails/AppDetails';
import { useLoaderData } from 'react-router';

const Home = () => {
    const tradingApps = useLoaderData();
    return (
        <div>
            <Banner></Banner>
            <TradingApps tradingApps={tradingApps}></TradingApps>
        </div>
    );
};

export default Home;