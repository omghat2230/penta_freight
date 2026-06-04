import VideoComponents from "../components/videoComponents";
import BackgroundImg from "../components/BackgroundImg";
import ServicesSection from "../components/ServicesSection";
import StatsSection from "../components/StatsSection";

import { HiOutlineTruck } from "react-icons/hi";
import { FiCheckCircle } from "react-icons/fi";
import { MdWorkspacePremium } from "react-icons/md";

import sunPharmaLogo from "../assets/sunPharmaLogo.png";
import watsonLogo from "../assets/watsonLogo.png";
import lufansa_logo from "../assets/lufansa_logo.png";

const Home = () => {
  return (
    <div>
      <VideoComponents />
      <BackgroundImg />

      {/* philosophy section */}
      <div className="min-h-[400px] w-full bg-blue-950 px-6 py-12 sm:px-10 lg:px-16">
        <div className="text-center text-3xl sm:text-4xl lg:text-5xl p-4">
          <h1 className="text-orange-400 font-semibold">
            Our Philosophy
          </h1>
        </div>

        <div className="flex flex-col items-center mt-4">
          <p className="text-sm sm:text-base text-white max-w-3xl leading-relaxed text-center">
            Customer satisfaction drives everything we do. Every shipment is a
            promise, and we deliver it with precision, care, and
            professionalism. With expert resources, we ensure safe, timely
            transport, building lasting partnerships founded on trust and
            excellence.
          </p>

          <button className="px-6 sm:px-8 py-2 bg-orange-500 text-white rounded-lg mt-8 hover:bg-orange-600 text-lg sm:text-2xl transition-all duration-300 cursor-pointer">
            Read More
          </button>
        </div>
      </div>

      {/* services section */}
      <div className="h-full w-full px-6 sm:px-10 lg:px-10 py-10 mb-20">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-black text-3xl sm:text-4xl">•</span>

          <div className="border border-gray-300 rounded-full px-6 sm:px-8 py-3 bg-white">
            <span className="text-2xl sm:text-4xl font-normal">
              Services
            </span>
          </div>
        </div>

        {/* content */}
        <div className="flex flex-col lg:flex-row justify-between gap-10">

          {/* left */}
          <div className="w-full lg:w-[40%]">
            <h1 className="text-3xl sm:text-4xl mb-4">
              Seamless Solutions for
            </h1>

            <h1 className="text-3xl sm:text-4xl text-gray-600">
              Every Logistics Need
            </h1>
          </div>

          {/* right */}
          <div className="w-full lg:w-[30%]">
            <p>
              Tailored logistics solutions for timely, cost-effective deliveries
              across air, sea, and multimodal transport.
            </p>
          </div>
        </div>

        <ServicesSection />
      </div>

      {/* four column section */}
      <section className="relative z-[100] w-full bg-[#f7f7f7] py-16 px-6 sm:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* LEFT SECTION */}
          <div>
            <button className="border border-[#cfcfcf] rounded-full px-5 py-2 text-[12px] text-black mb-6">
              Why us
            </button>

            <h2 className="text-2xl leading-[1.1] text-black mb-3 font-semibold">
              Why choose
            </h2>

            <h2 className="text-3xl sm:text-4xl leading-[1.1] font-semibold text-[#8d8d8d]">
              Penta Freight.
            </h2>
          </div>

          {/* CARD 1 */}
          <div className="px-4 sm:px-8 border-l border-[#d9d9d9]">
            <div className="mb-6">
              <FiCheckCircle className="text-5xl text-black stroke-[1.5]" />
            </div>

            <h3 className="text-xl font-semibold text-black mb-5">
              Comprehensive Solutions
            </h3>

            <p className="text-sm leading-[1.7] text-[#6d6d6d]">
              Full-spectrum logistics services including air, sea, and
              multimodal transport for seamless handling of your cargo.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="px-4 sm:px-8 border-l border-[#d9d9d9]">
            <div className="mb-3">
              <MdWorkspacePremium className="text-5xl text-black" />
            </div>

            <h3 className="text-xl leading-tight font-semibold text-black mb-5">
              Expertise and Experience
            </h3>

            <p className="text-sm leading-[1.7] text-[#6d6d6d] font-light">
              Over 30+ years of experience with skilled customs agents ensuring
              accurate clearance and secure delivery.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="px-4 sm:px-8 border-l border-[#d9d9d9]">
            <div className="mb-2">
              <HiOutlineTruck className="text-5xl text-black stroke-[1.5] mb-3" />
            </div>

            <h3 className="text-xl leading-tight font-semibold text-black mb-2">
              State-of-the-Art Facilities
            </h3>

            <p className="text-sm leading-[1.7] text-[#6d6d6d] font-light">
              Advanced transit warehouse with specialized storage and a fleet of
              reefer and general trucks for efficient nationwide transport.
            </p>
          </div>
        </div>
      </section>

      {/* stats section */}
      <div className="w-full bg-blue-950 p-6 sm:p-10 lg:p-18 flex flex-col lg:flex-row justify-between gap-10 items-start">

        {/* left */}
        <div>
          <h1 className="text-orange-500 text-2xl sm:text-3xl mb-3">
            Our Achievements
          </h1>

          <p className="text-white max-w-md leading-relaxed">
            Over 31+ years of excellence, trusted globally, delivering reliable
            logistics solutions with precision.
          </p>
        </div>

        {/* right */}
        <div>
          <StatsSection />
        </div>
      </div>

      {/* review section */}
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto items-start">

        {/* left */}
        <div className="w-full lg:w-[40%] relative self-start">
          <div className="lg:sticky lg:top-0 min-h-[400px] lg:h-screen flex items-start bg-white p-6 sm:p-10 lg:p-24">

            <div className="pr-0 lg:pr-10">
              <span className="text-5xl sm:text-6xl font-bold">.</span>

              <button className="border border-[#cfcfcf] rounded-full px-5 py-2 text-lg sm:text-[22px] text-black mb-6 ml-3">
                Reviews
              </button>

              <h2 className="text-3xl sm:text-4xl leading-[1.1] text-black mb-3">
                Hear From Our Satisfied
              </h2>

              <h2 className="text-2xl sm:text-3xl leading-[1.1] font-semibold text-[#8d8d8d] mb-5">
                Clients Worldwide.
              </h2>

              <p className="text-md font-light">
                Explore what industry leaders and long-term partners say about
                our commitment to excellence and innovation.
              </p>
            </div>
          </div>
        </div>

        {/* right */}
        <div className="w-full lg:w-[60%] lg:h-screen overflow-y-scroll p-6 sm:p-10 lg:p-18">
          <div className="columns-1 md:columns-2 gap-6 space-y-6">

            {/* CARD 1 */}
            <div className="break-inside-avoid bg-white rounded-3xl p-8 shadow-sm mb-6">
              <img
                src={lufansa_logo}
                alt=""
                className="mb-6"
              />

              <p className="text-gray-400">
                “Penta Freight India was founded 25 years ago and has been a
                highly valued and reliable partner of Lufthansa Cargo since
                then.”
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-center mb-2">
                Frank Naeve
              </h3>

              <p className="text-gray-500 text-center">
                Vice President Asia Pacific
              </p>
            </div>

            {/* CARD 2 */}
            <div className="break-inside-avoid bg-white rounded-3xl p-8 shadow-sm">
              <img
                src={sunPharmaLogo}
                alt=""
                className="mb-3"
              />

              <p className="text-gray-400">
                “We highly regard Penta Freight's professionalism and knowledge
                in the freight field.”
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-center mb-2">
                Makarand Sane
              </h3>

              <p className="text-gray-500 text-center">
                General Manager Head - Export Logistics
              </p>
            </div>

            {/* CARD 3 */}
            <div className="break-inside-avoid bg-white rounded-3xl p-8 shadow-sm">
              <img
                src={watsonLogo}
                alt=""
              />

              <p className="text-gray-400 mt-2">
                “Penta Freight has been one of our export LSP’s for several
                years and our experience with them has been consistently good.”
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-center mb-2">
                Ryan Veigas
              </h3>

              <p className="text-gray-500 text-center">
                Vice President - Supply Chain & Procurement
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;