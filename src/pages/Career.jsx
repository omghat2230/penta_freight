const Career = () => {
  return (
    <div>
      {/* why join us section */}
      <div className="w-full bg-gray-900 min-h-[500px] px-6 sm:px-10 lg:px-18 py-16 text-center flex justify-center items-center">
        <div className="max-w-6xl">
          <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
            Why Join Penta Freight?
          </h1>

          <p className="text-gray-300 text-base sm:text-lg lg:text-xl leading-relaxed">
            At Penta Freight, we offer more than just a job – we offer a
            career. As a leader in global logistics, we foster a dynamic work
            environment where innovation, collaboration, and professional growth
            thrive. Join our team to contribute to cutting-edge logistics
            solutions and be part of a company committed to excellence. We value
            our employees and provide opportunities for growth, development, and
            the chance to make a real impact in the logistics industry.
          </p>
        </div>
      </div>

      {/* we are hiring section */}
      <div className="w-full bg-white text-center py-16 px-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Join The Crew, We're Hiring!
        </h1>
      </div>

      {/* cities grid section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6 sm:px-10 py-10 bg-white">

        <div>
          <h1 className="text-2xl mb-6">
            our <span className="text-orange-400 font-sans">India</span> offices
          </h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            Penta Freight delivers seamless logistics across India, with branches
            in key cities for your convenience.
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Mumbai</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            902, 'A' Wing, Times Square,
            <br />
            Andheri-Kurla Road, Marol,
            <br />
            Andheri (East), Mumbai 400 059
            <br />
            +91 22-6222-6222
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Ahmedabad</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            D21 The Address, True Value
            <br />
            West Gate, SG highway,
            <br />
            Ahmedabad 380 009
            <br />
            +91 7940227900
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Bengaluru</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            205, 2nd floor,
            <br />
            Connection point H.A.L Airport
            <br />
            Exit Road, Bangalore 560 017
            <br />
            +91 80-4112-5590
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Chennai</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            Flat no.A1, 1st floor,
            <br />
            No 24 Vembuli Amman koil Street,
            <br />
            Palavanthangal Chennai- 600 114
            <br />
            +91-44-22241462/1464
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Delhi</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            Penta Freight Pvt. Ltd. Khasra No.
            <br />
            10/1/10/2, 11/5/1, No. 4, Samalkha,
            <br />
            Old Delhi – Gurgaon Road
            <br />
            New Delhi – 110 037
            <br />
            +91 11-4078-2222
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Hyderabad</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            G-27 & 28, Cargo Satellite Building,
            <br />
            Rajiv Gandhi International Airport,
            <br />
            Shamshabad 501 218
            <br />
            +91 40-2400-4048
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Kolkata</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            131, Jangalpur Road, near airport,
            <br />
            Gate No. 3, Motilal Colony
            <br />
            Kolkata 700 081
            <br />
            +91 33-2514-7089
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">
            our <span className="text-orange-400 font-sans">USA</span> offices
          </h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            Penta Freight has expanded its operations globally, beginning with
            the USA, to offer continuous support across continents.
          </p>
        </div>

        <div>
          <h1 className="text-2xl mb-6">Chicago</h1>

          <p className="text-gray-500 hover:text-orange-500 transition-all duration-300">
            Penta Freight Pvt.Ltd 5100 Newport
            <br />
            Dr.Sute 4, Rolling Meadows, IL 60008 USA
            <br />
            +040 234 6559 / +224 434 2154
          </p>
        </div>
      </div>
    </div>
  );
};

export default Career;