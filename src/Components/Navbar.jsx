import { Link } from "react-router-dom";
import { FaHome, FaInfoCircle, FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-red-500 to-yellow-400 text-white px-6 py-4 flex justify-between items-center shadow-lg">
      {/* Logo */}
      <Link to='/'>
      <h2 className="text-2xl font-bold flex items-center gap-2 tracking-wider">
        🍗 Chicken Point
      </h2>
      </Link>
      

      {/* Menu */}
      <div className="flex gap-6 text-lg font-medium">
        <Link className="flex items-center gap-2 hover:text-black transition" to="/">
          <FaHome /> Home
        </Link>

        <Link className="flex items-center gap-2 hover:text-black transition" to="/about">
          <FaInfoCircle /> About
        </Link>

        <Link className="flex items-center gap-2 hover:text-black transition" to="/contact">
          <FaPhoneAlt /> Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
