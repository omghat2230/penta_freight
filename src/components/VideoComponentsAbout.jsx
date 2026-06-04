import aboutVideo from "../assets/aboutVideo.mp4"

const VideoComponentsAbout = () => {
  return (
   <div className="relative w-full h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={aboutVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 sm:px-10 md:px-14">

        {/* Heading */}
        <h1 className="text-white text-4xl sm:text-5xl md:text-7xl font-light leading-tight max-w-4xl text-center mx-auto">
          Pioneering Logistics
          <br />
          Excellence
        </h1>

        {/* Line */}
        <div className="w-full md:w-[85%] h-[1px] bg-white/60 mt-10 mb-8 mx-auto"></div>

        {/* Bottom Content */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 w-full md:w-[85%] mx-auto">

          {/* Left Text */}
          <p className="text-white text-lg sm:text-xl md:text-2xl leading-relaxed max-w-2xl text-center lg:text-left">
            Discover our journey of delivering
            <br />
            excellence in global logistics for over 30+
            <br />
            years.
          </p>

          {/* Button */}
          <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 text-white px-8 py-4 text-lg md:text-xl font-semibold rounded-lg">
            ABOUT US
          </button>

        </div>
      </div>
    </div>
  )
}

export default VideoComponentsAbout