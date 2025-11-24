import React from "react";
import { useParams } from "react-router-dom";
import jobsData from "../../../public/careerTips.json";
import { FiMapPin, FiClock, FiDollarSign, FiMail, FiPhoneCall } from "react-icons/fi";

export default function JobDetails() {
    const { id } = useParams();
    const job = jobsData.find((job) => job.id === parseInt(id));

    if (!job) return <h2 className="text-center text-xl py-10">Job not found</h2>;

    return (
        <div className="max-w-7xl mx-auto p-6 mt-20 grid md:grid-cols-3 gap-8">

            {/* LEFT CONTENT */}
            <div className="md:col-span-2 space-y-8">

                {/* Banner */}
                <div
                    className="w-full h-64 rounded-2xl bg-cover bg-center shadow"
                    style={{ backgroundImage: `url(${job.img})` }}
                ></div>

                {/* Job Title */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h1 className="text-3xl font-bold">{job.title}</h1>
                    <p className="text-gray-600 mt-1">{job.company}</p>

                    <div className="flex flex-wrap gap-5 mt-4 text-gray-700">
                        <span className="flex items-center gap-2"><FiMapPin /> {job.location}</span>
                        <span className="flex items-center gap-2"><FiClock /> {job.jobType}</span>
                        <span className="flex items-center gap-2"><FiDollarSign /> {job.salary}</span>
                    </div>
                </div>

                {/* Description */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-2">Job Description</h2>
                    <p className="text-gray-700 leading-7">{job.longDesc}</p>
                </div>

                {/* Responsibilities */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-2">Responsibilities</h2>
                    <div className="bg-white shadow p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold mb-2">Responsibilities</h2>
                        <ul className="list-disc ml-5 text-gray-700 space-y-2">
                            <li>Develop and maintain high-quality frontend features</li>
                            <li>Collaborate with designers and backend team</li>
                            <li>Optimize website for maximum speed and scalability</li>
                            <li>Write clean, reusable, and maintainable code</li>
                            <li>Fix bugs and work on performance improvements</li>
                        </ul>
                    </div>
                </div>

                {/* Requirements */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-2">Requirements</h2>
                    <div className="bg-white shadow p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold mb-2">Requirements</h2>
                        <ul className="list-disc ml-5 text-gray-700 space-y-2">
                            <li>1+ years of experience in frontend development</li>
                            <li>Strong knowledge of React.js & JavaScript</li>
                            <li>Understanding of REST APIs</li>
                            <li>Experience with Git & version control</li>
                            <li>Good communication and teamwork skills</li>
                        </ul>
                    </div>
                </div>

                {/* Skills */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-2">Skills Required</h2>
                    <div className="bg-white shadow p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold mb-2">Skills Required</h2>
                        <div className="flex flex-wrap gap-3">
                            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm">React.js</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm">Tailwind CSS</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm">JavaScript (ES6+)</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm">Responsive Design</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-full text-sm">Problem Solving</span>
                        </div>
                    </div>
                </div>

                {/* Company */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-2">About Company</h2>
                    <div className="bg-white shadow p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold mb-2">About Company</h2>
                        <p className="text-gray-700 leading-7">
                            TechNova Solutions is a modern software company focused on developing
                            high-quality digital products. We value innovation, teamwork, and a
                            friendly work environment where developers can grow and build amazing products.
                        </p>
                    </div>
                </div>

            </div>

            {/* RIGHT SIDEBAR */}
            <div className="space-y-8">

                {/* APPLY CARD */}
                <div className="bg-white shadow p-6 rounded-2xl  top-4">
                    <h2 className="text-xl font-semibold mb-4">Apply Now</h2>
                    <p className="text-gray-600">Send your CV & portfolio to HR.</p>

                    <button className="w-full mt-4 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
                        Apply Now
                    </button>
                </div>

                {/* HR Contact */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-3">HR Contact</h2>

                    <p className="flex items-center gap-2 text-gray-700 mb-2">
                        <FiMail /> {job.hr?.email}
                    </p>
                    <p className="flex items-center gap-2 text-gray-700">
                        <FiPhoneCall /> {job.hr?.phone}
                    </p>
                </div>

                {/* Benefits */}
                <div className="bg-white shadow p-6 rounded-2xl">
                    <h2 className="text-xl font-semibold mb-3">Benefits</h2>

                    <div className="bg-white shadow p-6 rounded-2xl">
                        <h2 className="text-xl font-semibold mb-2">Benefits</h2>
                        <ul className="list-disc ml-5 text-gray-700 space-y-2">
                            <li>Weekly 2 holidays</li>
                            <li>Performance bonus</li>
                            <li>Festival bonus</li>
                            <li>Remote work flexibility</li>
                            <li>Friendly work environment</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
}
