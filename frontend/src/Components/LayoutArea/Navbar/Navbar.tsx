import { NavLink } from "react-router-dom";
import "./Navbar.css";

export function Navbar() {
    return (
        <div className="Navbar">
			<NavLink to="/home"> Home </NavLink>
            <NavLink to="/movies"> Movies </NavLink>
        </div>
    );
}
