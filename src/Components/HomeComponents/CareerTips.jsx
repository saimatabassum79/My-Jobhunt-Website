import { FiArrowRight, FiHeart } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import tips from '../../../public/careerTips.json';
import { useDispatch, useSelector } from "react-redux";
import { toggleSave } from "../Redux/savedJobsSlice";

const CareerTips = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux saved jobs state
  const savedJobs = useSelector((state) => state.savedJobs.items);

  const handleCardClick = (id) => {
    navigate(`/career-tips/${id}`);
  };

  const handleSave = (tip, e) => {
    e.stopPropagation(); // Card click block
    dispatch(toggleSave(tip));
  };

  return (
    <section className="bg-gray-50 py-12 px-6 mx-auto  max-w-7xl   sm:px-6 lg:px-20">
      <div className="  text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Career Tips</h2>
        <p className="text-gray-600 mt-2">
          Boost your career with these essential tips.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tips.map((tip) => {
          const isSaved = savedJobs.some((job) => job.id === tip.id);

          return (
            <div
              key={tip.id}
              onClick={() => handleCardClick(tip.id)}
              className="relative bg-white rounded-2xl shadow-xl cursor-pointer hover:shadow-2xl hover:scale-105 transition-transform duration-300 overflow-hidden flex flex-col"
            >
              {/* Image */}
              <img
                src={tip.img}
                alt={tip.title}
                className="w-full h-64 object-cover"
              />

              {/* Heart Icon */}
              <button
                onClick={(e) => handleSave(tip, e)}
                className="absolute top-4 cursor-pointer right-4 text-gray-400 hover:text-red-600 transition"
              >
                <FiHeart
                  size={24}
                  className={isSaved ? "text-red-500" : "text-gray-200"}
                />
              </button>

              {/* Content */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600">{tip.desc}</p>
                </div>
                <div className="mt-4 flex items-center text-indigo-400 font-medium">
                  <span>Read More</span>
                  <FiArrowRight className="ml-2 w-5 h-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CareerTips;
