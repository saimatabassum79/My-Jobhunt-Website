import React from "react";
import { Link, useParams } from "react-router-dom";
import jobsData from "../../../public/careerTips.json";
import {
    FiMapPin,
    FiClock,
    FiDollarSign,
    FiMail,
    FiPhoneCall,
} from "react-icons/fi";


export default function JobDetails() {
    const { id } = useParams();
    const job = jobsData.find((job) => job.id === parseInt(id));

    if (!job)
        return (
            <h2 className="text-center text-xl py-10">
                Job not found
            </h2>
        );

    return (
        <div className="max-w-7xl  mx-auto p-6 mt-18 grid md:grid-cols-3 gap-10">

            {/* LEFT SECTION */}
            <div className="md:col-span-2 space-y-10">

                {/* Banner */}
                <div
                    className="w-full h-64 rounded-2xl shadow-lg bg-cover bg-center"
                    style={{ backgroundImage: `url(${job.img})` }}
                ></div>

                {/* Job Header */}
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <h1 className="text-3xl font-bold">{job.title}</h1>
                    <p className="text-gray-500 mt-1">{job.company}</p>

                    <div className="flex flex-wrap gap-6 mt-4 text-gray-700">
                        <span className="flex items-center gap-2">
                            <FiMapPin className="text-blue-600" /> {job.location}
                        </span>
                        <span className="flex items-center gap-2">
                            <FiClock className="text-blue-600" /> {job.jobType}
                        </span>
                        <span className="flex items-center gap-2">
                            <FiDollarSign className="text-blue-600" /> {job.salary}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <Section title="Job Description">
                    <p className="text-gray-700 leading-7">{job.longDesc}</p>
                </Section>

                {/* Responsibilities */}
                <Section title="Responsibilities">
                    <ul className="list-disc ml-5 text-gray-700 space-y-2">
                        <li>Develop and maintain high-quality frontend features</li>
                        <li>Collaborate with designers and backend team</li>
                        <li>Optimize website for maximum speed and scalability</li>
                        <li>Write clean, reusable, and maintainable code</li>
                        <li>Fix bugs and improve performance</li>
                    </ul>
                </Section>

                {/* Requirements */}
                <Section title="Requirements">
                    <ul className="list-disc ml-5 text-gray-700 space-y-2">
                        <li>1+ years experience in frontend development</li>
                        <li>Strong knowledge of React.js & JavaScript</li>
                        <li>Understanding of REST APIs</li>
                        <li>Experience with Git & version control</li>
                        <li>Good communication & teamwork</li>
                    </ul>
                </Section>

                {/* Skills */}
                <Section title="Skills Required">
                    <div className="flex flex-wrap gap-3">
                        {[
                            "React.js",
                            "Tailwind CSS",
                            "JavaScript (ES6+)",
                            "Responsive Design",
                            "Problem Solving",
                        ].map((skill) => (
                            <span
                                key={skill}
                                className="px-4 py-2 bg-gray-100 rounded-full text-sm shadow-sm"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </Section>

                {/* Company Info */}
                <Section title="About Company">
                    <p className="text-gray-700 leading-7">
                        TechNova Solutions is a modern software company focused on creating
                        high-quality digital products. We value innovation, teamwork, and a
                        friendly work environment where developers can grow and succeed.
                    </p>
                </Section>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="space-y-8">

                {/* APPLY CARD */}
                <div className="bg-white p-6 rounded-2xl shadow-xl sticky top-24">
                    <h2 className="text-xl  font-semibold mb-3">Apply Now</h2>
                    <p className="text-gray-600 mb-4">
                        Send your CV & portfolio to our HR team.
                    </p>

                   <Link to={`/apply/${job.id}`}> <button className="w-full mt-3 py-3 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer rounded-xl shadow-md transition">
                        Apply Now
                    </button></Link>
                </div>

                {/* HR CONTACT */}
                <SectionSmall title="HR Contact">
                    <p className="flex items-center gap-2 text-gray-700">
                        <FiMail /> <span>ItCompany56@gmail.com</span>
                    </p>
                    <p className="flex items-center gap-2 text-gray-700 mt-2">
                        <FiPhoneCall /> <span>+88019292999</span>
                    </p>
                </SectionSmall>

                {/* BENEFITS */}
                <SectionSmall title="Benefits">
                    <ul className="list-disc ml-5 text-gray-700 space-y-2">
                        <li>Weekly 2 holidays</li>
                        <li>Performance bonus</li>
                        <li>Festival bonus</li>
                        <li>Remote work flexibility</li>
                        <li>Friendly work environment</li>
                    </ul>
                </SectionSmall>
            </div>
        </div>
    );
}

/* REUSABLE COMPONENTS */
function Section({ title, children }) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg space-y-3">
            <h2 className="text-2xl font-semibold">{title}</h2>
            {children}
        </div>
    );
}

function SectionSmall({ title, children }) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-3">
            <h2 className="text-xl font-semibold">{title}</h2>
            {children}
        </div>
    );
}
