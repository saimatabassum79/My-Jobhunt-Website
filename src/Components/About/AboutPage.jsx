import React from "react";

// Sample team members
const team = [
  {
    id: 1,
    name: "John Doe",
    role: "Founder & CEO",
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Chief Marketing Officer",
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Lead Developer",
    img: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

// Sample values
const values = [
  { id: 1, title: "Integrity", desc: "We uphold honesty and transparency in everything we do." },
  { id: 2, title: "Innovation", desc: "We embrace creativity to solve challenges effectively." },
  { id: 3, title: "Collaboration", desc: "We work together to achieve better results for all." },
  { id: 4, title: "Excellence", desc: "We strive for excellence in our services and solutions." }
];

// Sample benefits
const benefits = [
  { id: 1, title: "Vast Opportunities", desc: "Connect with top companies across industries." },
  { id: 2, title: "User-Friendly Platform", desc: "Easy navigation and seamless job search experience." },
  { id: 3, title: "Career Growth", desc: "Resources and support to help you advance in your career." },
  { id: 4, title: "Trusted Employers", desc: "Verified companies ensuring safe and quality opportunities." }
];

export default function AboutPageExtended() {
  return (
    <div className="bg-gray-50">

      {/* Introduction */}
      <section className="max-w-5xl mx-auto px-6 mt-10 py-16 text-center">
        <h1 className="text-5xl font-bold mb-6 text-gray-800">About Our Platform</h1>
        <p className="text-gray-700 text-lg mb-4">
          Connecting talented professionals with top companies worldwide. Our platform provides a seamless experience for job seekers and employers.
        </p>
        <p className="text-gray-700 text-lg">
          Explore diverse opportunities from IT, Marketing, Construction, to Finance and advance your career.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div className="p-6 bg-indigo-50 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
          <p className="text-gray-700">
            Empower professionals by connecting them with the right opportunities and resources to excel in their careers.
          </p>
        </div>
        <div className="p-6 bg-indigo-50 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
          <p className="text-gray-700">
            Become the most trusted platform for talent-company connection, fostering growth and innovation globally.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Our Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {values.map((v) => (
            <div key={v.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-2 text-indigo-500">{v.title}</h3>
              <p className="text-gray-700">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition">
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
              <p className="text-indigo-500 font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Why Choose Us */}
      <section className="bg-indigo-50 max-w-7xl mx-auto px-6 py-16 text-center rounded-xl">
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((b) => (
            <div key={b.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-2xl font-semibold mb-2 text-indigo-500">{b.title}</h3>
              <p className="text-gray-700">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
}
