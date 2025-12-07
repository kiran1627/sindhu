import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        "nav-link" + (isActive ? " active" : "");

    return (
        <nav className="navbar">
            <div className="nav-inner">
                <div className="brand">
                    <span>✝</span> <div>Blessed Birthday · Sindhu</div>
                </div>

                <button
                    className="nav-toggle"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-label="Toggle navigation"
                >
                    ☰
                </button>

                <div className={"nav-links " + (open ? "mobile-open" : "")}>
                    <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
                        Home
                    </NavLink>
                    <NavLink
                        to="/blessings"
                        className={linkClass}
                        onClick={() => setOpen(false)}
                    >
                        Blessings
                    </NavLink>
                    <NavLink
                        to="/gallery"
                        className={linkClass}
                        onClick={() => setOpen(false)}
                    >
                        Gallery
                    </NavLink>
                    <NavLink
                        to="/prayer"
                        className={linkClass}
                        onClick={() => setOpen(false)}
                    >
                        Prayer
                    </NavLink>
                    <NavLink
                        to="/surprise"
                        className={linkClass}
                        onClick={() => setOpen(false)}
                    >
                        Surprise
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
