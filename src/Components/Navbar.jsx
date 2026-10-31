import "../Css/Navbar.css";
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [linkIndex, setLinkIndex] = useState(0);
  const [open, setOpen] = useState(true);
  const navContent = ["Home", "favorites", "Categoris", "About"];

  return (
    <nav className="nav">
      <div className={open ? "navbar" : "navbar open"}>
        <div className="navbar-box aling-items-to-center">
          <div>
            <h2>Logo</h2>
          </div>
          <div>
            <ul className="navbar-items justify-content-to-space-between">
              {navContent.map((value, index) => {
                return (
                  <Link
                    to={value === "Home" ? "/" : `/${value}`}
                    onClick={() => setLinkIndex(index)}
                    className={
                      linkIndex === index ? "link-design active" : "link-design"
                    }
                  >
                    {value}
                  </Link>
                );
              })}
            </ul>
          </div>
          <div className="navbar-buttons">
            <button className="btn btn-green ">Sign up</button>
            <div
              className="hamburger"
              onClick={() => {
                setOpen(!open);
              }}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
        <div className="navbar-mobile">
          <ul className="navbar-mobile-list">
            {navContent.map((value, index) => {
              return (
                <Link
                  to={value === "Home" ? "/" : `/${value}`}
                  className="link"
                  key={index}
                >
                  {value}
                </Link>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
