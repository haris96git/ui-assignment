import React, { useState } from "react";
import { images } from "../../assets/images";

const Sidebar = ({ isMobile = false }: { isMobile?: boolean }) => {
  const [showProducts, setShowProducts] = useState(false);

  const menuItems = [
    { name: "My Pepagora", icon: images.home },
    { name: "One Inbox", icon: images.sms },
    { name: "Manage Product", icon: images.activity },
    { name: "Sales", icon: images.keyboard },
    { name: "Catalog & Website", icon: images.chart },
    { name: "Marketing", icon: images.convert },
    { name: "Sourcing", icon: images.status },
    { name: "Business Profile", icon: images.personalCard },
    { name: "Media", icon: images.video },
  ];

  const produts = [
    {
      title: "Product Information",
      desc: "Increase visibility and reach the right buyers with accurate product details.",
    },
    { title: "Pricing & MOQ", desc: "Provide pricing details and quantity" },
    {
      title: "Product Specifications",
      desc: "Provide product specification and description",
    },
    { title: "Trade Details", desc: "Add production and stock details" },
    {
      title: "Shipping and Logistics",
      desc: "Add shipping modes, lead time, and packaging details",
    },
    {
      title: "Additional Information",
      desc: "Add FAQs and additional product info",
    },
  ];

  const settingsItem = { name: "Settings", icon: images.setting };

  return (
    <>
        {/* Desktop Sidebar */}
        {!isMobile && (
          <>
          <div
            className="d-flex d-none d-lg-flex flex-column bg-light border-end vh-100 p-2 me-5 pt-4"
            style={{ width: "70px" }}
          >
            <div className="flex-grow-1">
              {menuItems.map((item, idx) => (
                <div
                  key={idx}
                  className="d-flex flex-column align-items-center justify-content-center text-muted mb-4"
                  style={{ cursor: "pointer" }}
                  title={item.name}
                >
                  <img src={item.icon} alt={item.name} />
                </div>
              ))}
            </div>
            <div
              className="d-flex flex-column align-items-center justify-content-center text-muted"
              style={{ cursor: "pointer" }}
              title={settingsItem.name}
            >
              <img src={settingsItem.icon} alt={settingsItem.name} />
            </div>
          </div>

          <div className="col-lg-2 col-md-3 d-none d-md-block border-end vh-100 pt-3" style={{width:"400px"}}>
            <div className="d-inline-flex"><button className="border-0 bg-transparent p-0"><img src={images.backArrow} alt="#backBtn" className="pe-3" /></button><h4 className="mb-0">Add Product</h4></div>
              <ul className="list-unstyled mt-4 me-3">
                  {produts.map((item, index) => (
                  <li
                      key={index}
                      className={`mb-3 p-4 rounded ${index !== 0 && "border"}`}
                      style={{ cursor: "pointer", border: index === 0 ? "1px solid #000" : "" }}
                  >
                    <div className="d-inline-flex">
                        {index === 0 && <img src={images.exclamation} alt="#message" className="pe-2" />}
                        <h5 className="mb-0">{item.title}</h5>
                      </div>
                      <div><span className="fw-lighter">{item.desc}</span></div>
                  </li>
                  ))}
              </ul>
          </div>
      </>
      )}

      {/* Mobile Sidebar */}
      {isMobile && (
        <div className="p-3">
          {!showProducts ? (
            <>
              {/* Main Menu */}
              <ul className="list-unstyled">
                {menuItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="d-flex align-items-center mb-3"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      item.name === "Manage Product" && setShowProducts(true)
                    }
                  >
                    <img src={item.icon} alt={item.name} className="me-2" />
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>

              {/* Settings */}
              <div className="mt-4 d-flex align-items-center">
                <img
                  src={settingsItem.icon}
                  alt={settingsItem.name}
                  className="me-2"
                />
                <span>{settingsItem.name}</span>
              </div>
            </>
          ) : (
            <div className="text-start">
              {/* Product Section */}
              <div className="d-inline-flex align-items-center mb-3 ">
                <button
                  className="border-0 bg-transparent p-0"
                  onClick={() => setShowProducts(false)}
                >
                  <img
                    src={images.backArrow}
                    alt="#backBtn"
                    className="pe-3"
                    style={{ height: "20px" }}
                  />
                </button>
                <h5 className="mb-0">Add Product</h5>
              </div>

              <ul className="list-unstyled mt-3 me-3">
                {produts.map((item, index) => (
                  <li
                    key={index}
                    className={`mb-3 p-3 rounded ${index !== 0 && "border"}`}
                    style={{
                      cursor: "pointer",
                      border: index === 0 ? "1px solid #000" : "",
                    }}
                  >
                    <div className="d-inline-flex align-items-center">
                      {index === 0 && (
                        <img
                          src={images.exclamation}
                          alt="#message"
                          className="pe-2"
                        />
                      )}
                      <h6 className="mb-0">{item.title}</h6>
                    </div>
                    <div>
                      <small className="text-muted">{item.desc}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Sidebar;
