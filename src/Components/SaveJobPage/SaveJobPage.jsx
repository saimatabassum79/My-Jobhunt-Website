import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeJob, clearAll } from "../Redux/savedJobsSlice";
import { FiTrash2 } from "react-icons/fi";

export default function SavedJobsPage() {
  const savedJobs = useSelector((state) => state.savedJobs.items);
  const dispatch = useDispatch();

  if (savedJobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <h2 className="text-3xl font-semibold text-gray-700 mb-4">
          No saved jobs yet.
        </h2>
        <p className="text-gray-500">
          Save jobs you like by clicking the heart icon.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-20 bg-gray-50 py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Saved Jobs</h1>
          <button
            onClick={() => dispatch(clearAll())}
            className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-xl shadow hover:bg-red-700 transition"
          >
            <FiTrash2 size={20} />
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedJobs.map((job) => (
            <div
              key={job.id}
              className="relative bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition cursor-pointer flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  {job.title}
                </h2>
                <p className="text-gray-600 mb-1">{job.company}</p>
                {job.location && (
                  <p className="text-gray-500 text-sm mb-1">{job.location}</p>
                )}
                {job.jobType && (
                  <p className="text-gray-500 text-sm mb-1">{job.jobType}</p>
                )}
                {job.salary && (
                  <p className="text-gray-500 text-sm mb-2">{job.salary}</p>
                )}
                <p className="text-gray-400 text-xs">
                  Saved at: {new Date(job.savedAt).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => dispatch(removeJob(job.id))}
                className="absolute top-4 right-4 text-gray-400 hover:text-red-600 transition"
              >
                <FiTrash2 size={22} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
