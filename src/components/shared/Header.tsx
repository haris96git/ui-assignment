import React, { useState } from "react";
import Logo from '../../assets/images/Logo.svg';
import rfq from "../../assets/images/rfq.svg";
import Sidebar from "./Sidebar";
import { images } from "../../assets/images";
import { Button, Dropdown, Menu } from "antd";

const Header: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handleAllCategoriesClick = () => {
    if (window.innerWidth < 992) {  // Only open on mobile/tablet (<lg)
      setSidebarOpen(true);
    }
  };

  const menu = (
    <Menu items={[
      {
        key: 'company name',
        label: (<h3>Welcome to pepagora!</h3>),
        disabled: false
      },
      {
        key: 'email',
        label: (
          <Button className="loginBtn" onClick={() => console.log("Reset clicked")}>
            Login
          </Button>
        ),
        disabled: false
      },
      {
        key: 'resetPSWD',
        label: (<div className="signup">New customer? <a href="/">Signup</a></div>),
      }
    ]} />
  );

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom px-3">
      <div className="container-fluid d-flex align-items-center">
        <div className="d-flex d-none d-lg-block align-items-center me-3">
          <img src={Logo} alt="#logo" />
        </div>

        {/* Left Section */}
        <div className="d-flex align-items-center me-3"
            style={{ cursor: "pointer" }}
            onClick={handleAllCategoriesClick} >
          <i className="bi bi-list fs-4 text-danger me-2"></i>
          <span className="fw-bold">All Categories</span>
        </div>

        {isSidebarOpen && (
            <div className="mobile-sidebar-overlay text-end">
                <div className="mobile-sidebar bg-white vh-100 p-3">
                    <button
                    className="btn btn-sm btn-light mb-3"
                    onClick={() => setSidebarOpen(false)}
                    >
                     ✖
                    </button>
                    <Sidebar isMobile={true} />
                </div>
            </div>
        )}

        {/* Center Search */}
        <div className="d-none d-lg-block flex-grow-1 d-flex justify-content-center">
          <div className="input-group" style={{ maxWidth: "600px" }}>
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 border-end-0 rounded-0"
              placeholder="What are you looking for ?"
            />
            <span className="input-group-text bg-white border-start-0">
              <i className="bi bi-mic"></i>
            </span>
            <span className="input-group-text bg-white border-start-0">
              <i className="bi bi-image"></i>
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="d-flex d-none d-lg-flex align-items-center ms-3 gap-3">
          {/* Language */}
          <div className="dropdown">
            <button
              className="btn btn-sm btn-light dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-globe me-1"></i> EN
            </button>
            <ul className="dropdown-menu">
              <li><button className="dropdown-item">EN</button></li>
              <li><button className="dropdown-item">FR</button></li>
              <li><button className="dropdown-item">DE</button></li>
            </ul>
          </div>

          {/* Country */}
          <div className="dropdown">
            <button
              className="btn btn-sm btn-light dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              🇮🇳 IN
            </button>
            <ul className="dropdown-menu">
              <li><button className="dropdown-item">🇮🇳 India</button></li>
              <li><button className="dropdown-item">🇺🇸 USA</button></li>
              <li><button className="dropdown-item">🇬🇧 UK</button></li>
            </ul>
          </div>

          {/* Currency */}
          <div className="dropdown">
            <button
              className="btn btn-sm btn-light dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              ₹ INR
            </button>
            <ul className="dropdown-menu">
              <li><button className="dropdown-item">₹ INR</button></li>
              <li><button className="dropdown-item">$ USD</button></li>
              <li><button className="dropdown-item">€ EUR</button></li>
            </ul>
          </div>

          {/* Notifications */}
          <i className="bi bi-bell fs-5"></i>
          <button className="btn btn-dark rounded-pill px-3">
            Post Buying Requirement
          </button>

          {/* Notifications with badge */}
          <div className="position-relative">
            <img src={rfq} alt="#rfq" />
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "0.7rem" }}
            >
              1
            </span>
          </div>
        </div>        
        <div className="position-relative ms-4">
            <Dropdown overlay={menu} trigger={['click']}>
                <img src={images.user} alt="#user" />
            </Dropdown>
        </div>
      </div>
    </nav>
  );
};

export default Header;
