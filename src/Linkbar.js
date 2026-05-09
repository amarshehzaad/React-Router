import { Link, NavLink } from "react-router-dom"
function Linkbar() {
    return (
        <div className="linkbar">
            <li>  <NavLink className="nav-link-bar" to="/login">Login</NavLink> </li>
            <li> <NavLink className="nav-link-bar" to="/home">Home</NavLink> </li>
            <li>  <NavLink className="nav-link-bar" to="/about">About</NavLink> </li>
            <li>  <NavLink className="nav-link-bar" to="/contact">Contact</NavLink> </li>
            <li>  <NavLink className="nav-link-bar" to="/page404">Page404</NavLink> </li>
            <li>  <NavLink className="nav-link-bar" to="/user/amir">amir</NavLink> </li>
            <li>  <NavLink className="nav-link-bar" to="/user/ali">Ali</NavLink> </li>
        </div>
    )
}
export default Linkbar;