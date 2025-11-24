import React from "react";

export default function Newsletter() {
  return (
    <section className="bg-indigo-500 py-12 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
      <p className="mb-6">Get latest job updates and company news directly to your inbox.</p>
      <div className="flex justify-center gap-2 flex-wrap">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-2 border border-white rounded-l-lg text-black"
        />
        <button className="px-6 py-2 bg-black/50 rounded-r-lg hover:bg-gray-800 transition">Subscribe</button>
      </div>
    </section>
  );
}
