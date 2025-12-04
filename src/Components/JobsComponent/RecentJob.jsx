import React from "react"; 
import recentJobs from '../../../public/reentJobs.json'
import { Link } from "react-router";


const RecentJobsRow = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Recently Posted Jobs
        </h2>

        <div className="space-y-6">
          {recentJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col sm:flex-row items-center sm:justify-between p-6"
            >
              {/* Logo */}
              <img
                src={job.logo}
                alt={job.company}
                className="w-16 h-16 rounded-full object-cover mb-4 sm:mb-0 sm:mr-6"
              />

              {/* Job info */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-semibold text-gray-800">{job.title}</h3>
                <p className="text-gray-500">{job.company}</p>
                <p className="text-gray-400 text-sm">{job.location}</p>
              </div>

              {/* Type & Posted */}
              <div className="flex flex-col items-center sm:items-end mt-4 sm:mt-0">
                <span className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-600 font-medium mb-2">
                  {job.type}
                </span>
                <p className="text-gray-400 text-sm">Posted: {job.posted}</p>
                <Link to={`/apply-job/${job.id}`}><button className="mt-3 cursor-pointer sm:mt-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition">
                  Apply Now
                </button></Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentJobsRow;
