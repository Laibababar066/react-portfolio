import React, { useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";


const Headermain = () => {
  const [isActive, setActive] = useState(false);

  const handleToggle = () => {
    setActive(!isActive);
    document.body.classList.toggle("ovhidden");
  };

  const handleMenuClick = () => {
    setActive(false);
    document.body.classList.remove("ovhidden");
  };

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link className="navbar-brand nav_ac" to="/">
            {logotext}
          </Link>
          <div className="d-flex align-items-center gap-3"> {/* Added gap for spacing */}
            <Themetoggle />
            <button className="menu__button" onClick={handleToggle}>
              {isActive ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <div className={`site__navigation ${isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-4">
                <ul className="the_menu">
                  <li className="menu_item">
                    <Link onClick={handleMenuClick} to="/" className="menu_link">
                      Home
                    </Link>
                  </li>
                  <li className="menu_item">
                    <Link onClick={handleMenuClick} to="/portfolio" className="menu_link">
                      Portfolio
                    </Link>
                  </li>
                  
                  <li className="menu_item">
                    <Link onClick={handleMenuClick} to="/about" className="menu_link">
                      About
                    </Link>
                  </li>
                  <li className="menu_item">
                    <Link onClick={handleMenuClick} to="/contact" className="menu_link">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center w-100 p-3">
            <div className="social_links d-flex">
              <a href={socialprofils.facebook} className="social_link">Facebook</a>
              <a href={socialprofils.github} className="social_link">GitHub</a>
              <a href={socialprofils.linkedin} className="social_link">LinkedIn</a>
            </div>
            <p className="copyright m-0">© {new Date().getFullYear()} {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
    </>
  );
};

export default Headermain;