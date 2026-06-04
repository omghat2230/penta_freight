import { useEffect, useState } from "react";
import VideoComponentsAbout from "../components/VideoComponentsAbout";
import buissnessImg from "../assets/buissnessImg.jpg";

const AnimatedNumber = ({ value }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const interval = setInterval(() => {
      start += 1;

      setCount(start);

      if (start >= value) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [value]);

  return <span>{count}</span>;
};

const About = () => {
  return (
    <div>
      <VideoComponentsAbout />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 p-6 md:p-14">

        {/* image */}
        <div>
          <img
            className="object-cover rounded-lg h-full w-full"
            src={buissnessImg}
            alt=""
          />
        </div>

        {/* paragraph content */}
        <div>
          <p className="text-gray-700 leading-8 text-sm md:text-base">
            Founded in Mumbai in 1993, Penta Freight has grown into one of India’s leading freight forwarders, specializing in air and sea freight services. With a focus on compliance certifications and strategic partnerships, we have earned the trust of carriers and shippers worldwide by delivering transparent and reliable logistics solutions.

            <br /><br />

            With over 30 years of experience, we continue to expand our global reach. Our services span air, sea, multimodal transport, and customs broking, ensuring timely, efficient, and customized solutions for our clients worldwide.
          </p>
        </div>

        {/* stats content */}
        <div className="flex flex-col justify-center items-center text-white rounded-xl p-10">

          <h1 className="text-5xl md:text-7xl font-bold text-orange-400">
            <AnimatedNumber value={30} />+
          </h1>

          <p className="text-xl md:text-2xl mt-4 text-center text-black">
            Years of Experience
          </p>

        </div>

      </div>
    </div>
  );
};

export default About;