
import { NavLink, Outlet } from "react-router-dom";

function Contact() {
    return (
        <div className="contact">
            <h1>This is Contact page</h1>
            <ul>
               
                <li><NavLink className="nav-link-bar" to="channel">Channel</NavLink></li>
                <li><NavLink className="nav-link-bar" to="company">Company</NavLink></li>
                <li><NavLink className="nav-link-bar" to="other">Other</NavLink></li>
            </ul>
            
            
            <Outlet />
        </div>
    )
}
export default Contact;