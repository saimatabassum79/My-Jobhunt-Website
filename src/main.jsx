
import './index.css'

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root';
import Home from './Components/Home/Home';
import Jobs from './Components/jobs/Jobs';
import CareerTipDetails from './Components/DetailsPage/DetailsPage';
import CategoryJobs from './Components/jobCtaegory/JobCategory';
import CompaniesPage from './Components/Companies/CompaniesPage';
import AboutPage from './Components/About/AboutPage';
import AuthPage from './Components/Login/Login';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        index:true,
        Component:Home
      },
      {
        path:"/jobs",
        Component:Jobs
      },
      {
        path:"/about",
        Component:AboutPage
      },
      {
        path:"/login",
        Component:AuthPage
      },
      {
        path:"/companies",
        Component:CompaniesPage
      },
      {
        path:"/career-tips/:id",
        Component:CareerTipDetails
      },
      {
       path:"/jobs/category/:slug",
        Component:CategoryJobs
      },
    ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
