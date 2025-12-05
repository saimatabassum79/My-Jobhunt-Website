import React from 'react';
import PopularCompanies from './CompaniesComponent/PopularCompanies';
import CompanyCategories from './CompaniesComponent/CompanyCategories';
import Newsletter from './CompaniesComponent/NewsLetter';
import CTASection from './CompaniesComponent/CTA';
import ReviewsSection from './CompaniesComponent/Reviews';

const CompaniesPage = () => {
    return (
        <div className='mt-18'>
             {/* Hero / Banner */}
      <section
        className="w-full h-64 bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      >
        <h1 className="text-4xl font-bold  p-4 rounded">Companies</h1>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search companies..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2"
          />
          <select className="border border-gray-300 rounded-lg px-4 py-2">
            <option>All Categories</option>
            <option>IT</option>
            <option>Marketing</option>
            <option>Construction</option>
          </select>
          <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg hover:bg-indigo-600 transition">
            Search
          </button>
        </div>
      </section>
    
      <CompanyCategories></CompanyCategories>
      <CTASection></CTASection>
      <ReviewsSection></ReviewsSection>
       <Newsletter></Newsletter>
        </div>
    );
};

export default CompaniesPage;