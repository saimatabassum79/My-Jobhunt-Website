import React from 'react';
import JobsBanner from '../JobsComponent/Banner';
import RecentJobs from '../JobsComponent/RecentJob';
import Testimonials from '../JobsComponent/Testimonials';
import JobPageSections from '../JobsComponent/jobPageSEctions';

const Jobs = () => {
    return (
        <div>
            <JobsBanner></JobsBanner>
            <RecentJobs></RecentJobs>
            <JobPageSections></JobPageSections>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Jobs;