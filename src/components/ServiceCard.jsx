const ServiceCard = ({
  title,
  image,
  description,
  zIndex,
}) => {
  return (
    <section
      className={`
        relative min-h-screen
        flex items-center justify-center ${zIndex}
      `}
    >
      <div className="w-[95%] min-h-[85vh] bg-[#f5f2f2] rounded-[25px] md:rounded-[40px] overflow-hidden shadow-xl flex flex-col lg:flex-row">

        {/* Left Image */}
        <div className="w-full lg:w-1/2 h-[300px] lg:h-auto">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl mb-6 md:mb-8 text-gray-400">
            {title}
          </h2>

          <p className="leading-relaxed text-gray-600 text-sm md:text-base">
            {description}
          </p>

          <div className="flex gap-3 mt-8 flex-wrap">
            <span className="border rounded-full px-5 py-2">
              Speed
            </span>

            <span className="border rounded-full px-5 py-2">
              Efficiency
            </span>

            <span className="border rounded-full px-5 py-2">
              Reliability
            </span>
          </div>

          <button className="mt-10 w-fit bg-orange-500 px-8 py-3 rounded-xl text-white">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;