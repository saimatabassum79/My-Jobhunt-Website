import React, { useState } from "react";
import { useParams } from "react-router-dom";
import jobsData from '../../../public/reentJobs.json';

export default function ApplyNow() {
  const { id } = useParams();
  const job = jobsData.find((job) => job.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    cv: null,
  });

  if (!job) return <h2 className="text-center text-xl py-10">Job not found</h2>;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Applied for job:", job.title, formData);
    alert(`Successfully applied for ${job.title}! (Demo)`);
    setFormData({ name: "", email: "", message: "", cv: null });
  };

  return (
    <div className="min-h-screen bg-gray-100 py-2 mt-17 px-4 sm:px-6 lg:px-20 flex justify-center items-start">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* LEFT SIDE - Job Details */}
        <div className="md:w-1/2 bg-indigo-600 text-white p-10 flex flex-col justify-center items-center">
          <img
            src={job.logo}
            alt={job.company}
            className="w-30 h-30 object-cover rounded-lg mb-6 shadow-lg"
          />
          <h1 className="text-3xl font-bold mb-2 text-center">{job.title}</h1>
          <p className="text-indigo-100 mb-1 text-center">{job.company}</p>
          <p className="text-indigo-200 text-md text-center">
            {job.location} • {job.type} • Posted: {job.posted}
          </p>
        </div>

        {/* RIGHT SIDE - Apply Form */}
        <div className="md:w-1/2 p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Apply Now</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Upload CV</label>
              <input
                type="file"
                name="cv"
                onChange={handleChange}
                accept=".pdf,.doc,.docx"
                required
                className="w-full text-gray-700"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="1"
                placeholder="Write a short message..."
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-400 outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-indigo-700 transition"
            >
              Submit Application
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
