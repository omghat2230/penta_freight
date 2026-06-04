import { RiArrowDropDownLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-white py-4 md:py-6 px-4 md:px-8 shadow-lg">
      <div className="mx-auto flex justify-center text-center items-center">

        <div className="flex flex-wrap justify-center gap-4 md:gap-10">

         <Link to="/" className="text-black text-sm md:text-base font-semibold hover:text-orange-400 transition-all duration-300">
          Home
          </Link>

         <Link to="/about" className="text-black text-sm md:text-base font-semibold hover:text-orange-400 transition-all duration-300">
          About
          </Link>

          <Link to="/services" className="flex items-center text-sm md:text-base text-orange-500 hover:text-orange-400 font-semibold transition-all duration-300">
          SERVICES
          <RiArrowDropDownLine className="text-2xl md:text-3xl" />
          </Link>

          <Link to="/pentakuhal" className="flex items-center gap-1 text-sm md:text-base text-black font-semibold hover:text-orange-400 transition-all duration-300">
          <span>PENTA</span>
          <span className="text-blue-500">KUHAL</span>
          <RiArrowDropDownLine className="text-2xl md:text-3xl" />
          </Link>

          <Link to="/industries" className="text-black text-sm md:text-base font-semibold hover:text-orange-400 transition-all duration-300">
          INDUSTRIES
          </Link>

          <Link to="/Career" className="text-black text-sm md:text-base font-semibold hover:text-orange-400 transition-all duration-300">
          CAREER 
          </Link>

           <Link to="/Contact" className="text-black text-sm md:text-base font-semibold hover:text-orange-400 transition-all duration-300">
            CONTACT
          </Link>
      
        </div>
      </div> 
    </nav>
  )
}

export default Navbar