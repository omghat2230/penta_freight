import bgImg from "../assets/plane.jpg";

const BackgroundImg = () => {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="flex flex-col lg:flex-row pt-24 px-6 sm:px-10 md:px-16 lg:px-32 gap-10">
        
        {/* Left Side */}
        <div className="w-full lg:w-1/4">
          <h3 className="text-orange-500 font-bold text-xl sm:text-2xl">
            ABOUT US
          </h3>

          <div className="w-28 sm:w-38 h-1 bg-orange-500 my-4"></div>

          <h4 className="text-orange-500 font-bold text-lg sm:text-xl">
            PENTA FREIGHT
          </h4>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-3/4">
          <p className="text-gray-600 text-lg sm:text-xl leading-relaxed max-w-4xl">
            Penta Freight provides reliable{" "}
            <span className="font-bold text-gray-800">
              logistics solutions
            </span>
            , specializing in temperature-sensitive shipments.
            We ensure safe,{" "}
            <span className="font-bold text-gray-800">
              on-time delivery
            </span>{" "}
            worldwide. Trust us for seamless supply chain management.
          </p>
        </div>

      </div>
    </section>
  );
};

export default BackgroundImg;