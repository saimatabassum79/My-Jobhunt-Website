import './index.css'

import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Components/Redux/Store";
import Root from './Root/Root';
import Home from './Components/Home/Home';
import Jobs from './Components/jobs/Jobs';
import CareerTipDetails from './Components/DetailsPage/DetailsPage';
import CategoryJobs from './Components/jobCtaegory/JobCategory';
import CompaniesPage from './Components/Companies/CompaniesPage';
import AboutPage from './Components/About/AboutPage';
import AuthPage from './Components/Login/Login';
import ApplyPage from './Components/ApplyNow/ApplyNow';
import SavedJobsPage from './Components/SaveJobPage/SaveJobPage';
import ApplyNow from './Components/JObApply/JobApplyPage';
import CompanyDetails from './Components/Companies/CompanyDetails/CompanyDetails';
import ContactPage from './Components/Contact/Contact';

// Dark Mode Context Import
import { ThemeProvider } from './Components/Context/ThemeContext';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, Component: Home },
      { path: "/jobs", Component: Jobs },
      { path: "/about", Component: AboutPage },
      { path: "/contact", Component: ContactPage },
      { path: "/login", Component: AuthPage },
      { path: "/apply/:id", Component: ApplyPage },
      { path: "/company/:id", Component: CompanyDetails },
      { path: "/apply-job/:id", Component:  ApplyNow},
      { path:"/saved-jobs", Component:SavedJobsPage},
      { path: "/companies", Component: CompaniesPage },
      { path: "/career-tips/:id", Component: CareerTipDetails },
      { path: "/jobs/category/:slug", Component: CategoryJobs },
    ],
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <Provider store={store}>
    <ThemeProvider>  {/* ✅ Dark Mode Context Wrap */}
      <RouterProvider router={router} />
    </ThemeProvider>
  </Provider>
);
