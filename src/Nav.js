import React, { useState, useEffect } from "react";
import "./css/Nav.css";

function Nav() {
  const [show, handleShow] = useState(false);
/*
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        handleShow(true);
      } else handleShow(false);
    });
    return () => {
      window.removeEventListener("scroll");
    };
  }, []);
*/

useEffect(() => {
  const onScroll = () => {
    if (window.scrollY > 100) handleShow(true);
    else handleShow(false);
  };

  window.addEventListener("scroll", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll); // same reference
  };
}, []);

  return (
    <div className={`nav ${show && "nav__black"}`}>
      <img
        className="nav__logo"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Netflix-Logo.png/960px-Netflix-Logo.png?20230726112108"
        alt="Netflix Logo"
      />
      <img
        className="nav__avatar"
        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png?20201013161117"
        alt="Netflix Logo"
      />
    </div>
  );
}

export default Nav;
