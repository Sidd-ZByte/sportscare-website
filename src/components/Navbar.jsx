import { motion } from "framer-motion";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="logo">
        <span className="logo-circle">🏀</span>
        <span>SportsCare</span>
      </div>

      <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/programs">Programs</Link></li>
          <li><Link to="/announcements">Announcements</Link></li>
          <li><Link to="/store">Store</Link></li>
      </ul>

      <Link to="/join" className="join-btn">
          Join Academy
      </Link>
    </motion.nav>
  );
}

export default Navbar;