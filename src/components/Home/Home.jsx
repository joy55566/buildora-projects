import React from 'react';
import Banner from '../Banner/Banner';
import TradingApps from '../TradingApps/TradingApps';
import AllApps from '../AllApps/AllApps';
import AppDetails from '../AppDetails/AppDetails';

const Home = () => {
    return (
        <div>
            {/* <Banner></Banner>
            <TradingApps></TradingApps>
            <AllApps></AllApps> */}
            <AppDetails></AppDetails>
        </div>
    );
};

export default Home;