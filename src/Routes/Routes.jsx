import React from 'react';

import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import Home from '../components/Home/Home';
import AllApps from '../components/AllApps/AllApps';
import AppDetails from '../components/AppDetails/AppDetails';
import InstalledApp from '../pages/InstalledApp/InstalledApp';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index:true,
             loader: async () => {
              const [data] = await Promise.all([
                fetch('/TradingApps.json'),
                new Promise(resolve => setTimeout(resolve, 700))
              ]);
              return data;
            },
            path:"/",
            Component:Home,
        },
        {
          path:"/appDetails/:id",
           loader: async () => {
            const [data] = await Promise.all([
              fetch('/AllApps.json'),
              new Promise(resolve => setTimeout(resolve, 700))
            ]);
            return data;
          },
          Component:AppDetails
        },
        {
          path:"allApps",
          loader: async () => {
            const [data] = await Promise.all([
              fetch('/AllApps.json'),
              new Promise(resolve => setTimeout(resolve, 700))
            ]);
            return data;
          },
          Component:AllApps
        },
        {
          path:"installation",
          loader: async () => {
            const [data] = await Promise.all([
              fetch('/AllApps.json'),
              new Promise(resolve => setTimeout(resolve, 700))
            ]);
            return data;
          },
          Component:InstalledApp
        }
    ]
  },
]);