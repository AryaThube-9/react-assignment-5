import { Link } from "react-router";
import "./Navbar.css";

function Navbar() {
    const links = [
        { label: "Home", path: "/" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <nav className="navbar" aria-label="Main navigation">
            <div className="navbar__content">

                <Link className="navbar__brand" to="/">
                    Navy <span>Cruise</span>
                </Link>

                <div className="navbar__links">
                    {links.map((link) => (
                        <Link className="navbar__link" to={link.path} >
                            {link.label}
                        </Link>
                    ))}
                </div>
                
            </div>
        </nav>
    );
}

export default Navbar;