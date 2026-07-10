import { FaMoon, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {

  return (

    <nav className="navbar">

      <h2>Task Manager</h2>

      <div className="right">

        <button>

          <FaMoon />

        </button>

        <FaUserCircle size={35}/>

      </div>

    </nav>

  );

}

export default Navbar;