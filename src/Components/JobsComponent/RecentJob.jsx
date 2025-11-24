import React from "react";

const recentJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechCorp",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    posted: "2 days ago",
    logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Designify",
    location: "Chittagong, Bangladesh",
    type: "Remote",
    posted: "1 week ago",
    logo: "https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "CodeLabs",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    posted: "3 days ago",
    logo: "https://images.pexels.com/photos/3183171/pexels-photo-3183171.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 4,
    title: "Digital Marketer",
    company: "MarketPros",
    location: "Sylhet, Bangladesh",
    type: "Part-time",
    posted: "5 days ago",
    logo: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 5,
    title: "Full Stack Developer",
    company: "Innovatech",
    location: "Khulna, Bangladesh",
    type: "Full-time",
    posted: "1 day ago",
    logo: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 6,
    title: "Product Manager",
    company: "Visionary Labs",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    posted: "4 days ago",
    logo: "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 7,
    title: "Data Scientist",
    company: "Data Insights Ltd.",
    location: "Dhaka, Bangladesh",
    type: "Remote",
    posted: "3 days ago",
    logo: "https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
  {
    id: 8,
    title: "Marketing Executive",
    company: "MarketGuru",
    location: "Chittagong, Bangladesh",
    type: "Part-time",
    posted: "2 days ago",
    logo: "https://images.pexels.com/photos/3184307/pexels-photo-3184307.jpeg?auto=compress&cs=tinysrgb&w=80",
  },
];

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
                <button className="mt-3 sm:mt-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentJobsRow;
