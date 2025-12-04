import { useParams } from "react-router-dom";
import jobs from "../../../public/careerTips.json"; // tumi je array use korteso oita import
import { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";

const ApplyPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null,
  });

  useEffect(() => {
    const found = jobs?.find((job) => job.id === parseInt(id));
    setJob(found);
  }, [id]);

  if (!job) {
    return <h2 className="text-center mt-10 text-xl font-semibold">Job Not Found</h2>;
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application submitted:", formData);
    alert(`Successfully applied for ${job.title}! (Demo)`);
    setFormData({ name: "", email: "", phone: "", resume: null });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex justify-center px-4 py-12">
      <div className="max-w-4xl w-full">

        {/* Job Hero Section */}
        <div className="bg-indigo-600 text-white rounded-3xl p-10 shadow-2xl mb-12 relative">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {job.logo && (
              <img
                src={job.logo}
                alt={job.company}
                className="w-24 h-24 rounded-xl border-2 border-white shadow-lg"
              />
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <p className="text-indigo-200 text-lg mb-1">{job.company}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 text-indigo-100 text-sm mt-2">
                <span className="px-3 py-1 bg-indigo-500/30 rounded-full">{job.location}</span>
                <span className="px-3 py-1 bg-indigo-500/30 rounded-full">{job.jobType}</span>
                <span className="px-3 py-1 bg-indigo-500/30 rounded-full">{job.salary}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Apply Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 -mt-16 relative z-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Apply for this Job</h2>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div>
              <label className="block font-medium mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+880123456789"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Upload Resume</label>
              <div className="relative">
                <input
                  type="file"
                  name="resume"
                  onChange={handleChange}
                  accept=".pdf,.doc,.docx"
                  required
                  className="absolute w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex items-center justify-between px-4 py-2 border border-gray-300 rounded-xl bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
                  <span>{formData.resume ? formData.resume.name : "Select your resume (PDF)"}</span>
                  <FiUpload className="w-6 h-6 text-gray-500" />
                </div>
              </div>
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
};

export default ApplyPage;
