import Router from "react-router";
import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
     const  links = [
        { label: "Home", path: "/ "},
        { label: "Contact", path: "/Contact" },
    ];

    return( 
        <>
            <nav className="navbar">
                <div>
                    {
                        links.map((link) => (
                            <Link to={link.path}>{link.label}</Link>
                        ))
                    }
                </div>
            </nav>
        </>
    );
}

export default Navbar;