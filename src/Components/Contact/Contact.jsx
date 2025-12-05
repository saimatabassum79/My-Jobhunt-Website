import React, { useState } from 'react';

const faqs = [
  { question: 'How can I reach support?', answer: 'You can contact us via email or phone during business hours.' },
  { question: 'What is your response time?', answer: 'Our team typically responds within 24 hours.' },
  { question: 'Can I visit your office?', answer: 'Yes, by appointment only. Please contact us first.' },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [openFAQ, setOpenFAQ] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert('Thank you for contacting us!');
    setFormData({ name: '', email: '', message: '' });
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="min-h-screen bg-gradient-to-r from-indigo-50 to-purple-50 py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Left Info Section */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Get in Touch</h2>
          <p className="text-gray-700">Have questions or need assistance? Send us a message and we'll get back to you shortly.</p>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-800">Email</h4>
              <p className="text-indigo-600">contact@example.com</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Phone</h4>
              <p className="text-indigo-600">+880 1234 567890</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Location</h4>
              <p className="text-indigo-600">Dhaka, Bangladesh</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Business Hours</h4>
              <p className="text-gray-700">Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
            <div className="flex gap-4 text-2xl text-indigo-500">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Twitter">TW</a>
              <a href="#" aria-label="LinkedIn">LI</a>
              <a href="#" aria-label="Instagram">IG</a>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="bg-white rounded-3xl shadow-lg p-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full resize-none"
              required
            ></textarea>
            <button type="submit" className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-16 rounded-3xl max-w-6xl  container mx-auto overflow-hidden shadow-lg">
        <iframe
          title="Company Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902384689315!2d90.39178141498144!3d23.75090359462479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b0cde735b7%3A0x4d45b2e5178c6b5f!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto mt-16">
        <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-300 rounded-xl p-4 cursor-pointer" onClick={() => toggleFAQ(idx)}>
              <h4 className="font-semibold text-gray-900">{faq.question}</h4>
              {openFAQ === idx && <p className="text-gray-700 mt-2">{faq.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactPage;