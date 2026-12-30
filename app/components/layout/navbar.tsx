import { NavLink } from "react-router";
import { MdArrowOutward } from "react-icons/md";

export default function Navbar(){
  return (
    <nav className="navbar">
      <NavLink to="/" className="Logo">
        Sefufim.
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink to="/Work" end>Work</NavLink>
        </li>
        <li>
          <NavLink to="/About" end>About</NavLink>
        </li>
        <li>
          <NavLink to="/Contact" end>Contact<MdArrowOutward /> </NavLink>
        </li>
      </ul>
    </nav>
  );
}
