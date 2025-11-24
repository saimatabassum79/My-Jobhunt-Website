import React from 'react';
import Hero from '../HomeComponents/Hero';
import FeaturedJobs from '../HomeComponents/FeaturedJobs';
import ResumeBanner from '../HomeComponents/ResumeBanner';
import CompaniesHelped from '../HomeComponents/Helped';
import CareerTips from '../HomeComponents/CareerTips';
import HowItWorks from '../HomeComponents/HowItWorks';
import EnhancedCompanyJobs from '../Companies/CompaniesComponent/CompanyCategories';
import PopularCompanies from '../Companies/CompaniesComponent/PopularCompanies';

const Home = () => {
    return (
        <div>
            <Hero></Hero>
          
            <FeaturedJobs></FeaturedJobs>
             <PopularCompanies></PopularCompanies>
            <ResumeBanner></ResumeBanner>
            <CompaniesHelped></CompaniesHelped>
            <CareerTips></CareerTips>
            <HowItWorks></HowItWorks>
        </div>
    );
};

export default Home;