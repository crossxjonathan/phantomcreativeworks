import React from 'react';

import {
    Outlet
} from "react-router-dom";
import Footer from './footer';
// import HeaderDasboard from './headerDashboard';

// eslint-disable-next-line no-unused-vars
const DashboardLayout = (props) => {

    return (
        <div id="mainwebsite">
            {/* <HeaderDasboard /> */}
            <Outlet />
            <Footer />
        </div>
    )
}

export default DashboardLayout;