import React from "react";

const ResumeBanner = () => {
  return (
    <section className="relative w-full py-20 bg-[#3a2b7c] text-white overflow-hidden">
      {/* background overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Make a Difference with Your Online Resume!
        </h2>

        <p className="text-md md:text-lg text-gray-200 mb-8">
          Your resume in minutes with JobHunt resume assistant is ready!
        </p>

        <button className="px-8 py-3 bg-white text-[#3a2b7c] font-semibold rounded-md shadow hover:bg-gray-200 transition">
          Create an Account
        </button>
      </div>
    </section>
  );
};

export default ResumeBanner;
