import React from "react";
import styles from "./Footer.module.css";

const secondSectionGroups = [
  { title: "Company", links: ["About", "Features", "Work", "Career"] },
  { title: "Help", links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"] },
  { title: "FAQ", links: ["Account", "Manage Deliveries", "Orders", "Payment"] },
  { title: "Resources", links: ["Free eBooks", "Development Tutorial", "How-to Blog", "YouTube Playlist"] },
];

const FooterSection = (title: string, links: string[]) => (
  <div className="col-md-3 mb-3">
    <h6 className="text-dark fw-bold mb-2">{title}</h6>
    <ul className="list-unstyled text-muted">
      {links.map((link, idx) => (
        <li key={idx}>{link}</li>
      ))}
    </ul>
  </div>
);

const Footer = () => (
  <footer className="bg-light p-5 ">
    <div className="container pt-md-5">
      <div className="row">

        <div className="col-md-4 d-flex flex-column gap-2">
          <h6 className="text-dark fw-bold mb-2">SHOP.CO</h6>

          <div className="text-muted">
            We have clothes that fit your lifestyle and personality.
          </div>

          <div className="d-flex gap-2 mt-2 my-2">
            {["twitter", "github", "linkedin", "facebook"].map((icon, idx) => (
              <a
                key={idx}
                href="#"
                className={`${styles.footerIcon} d-flex align-items-center justify-content-center`}
              >
                <i className={`bi bi-${icon} `}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="col-md-8 col-12">
          <div className="row">
            {secondSectionGroups.map((group) =>
              <React.Fragment key={group.title}>
                   {FooterSection(group.title, group.links)}
              </React.Fragment>
             
            )}
          </div>
        </div>
      </div>
    </div>

    <hr />

   
    <div className="container">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <span className="fw-semibold fs-6 text-muted">
          Shop.co © 2000–2023. All rights reserved.
        </span>

        <div className="d-flex gap-2">
          <img
            src="https://img.icons8.com/color/48/000000/visa.png"
            alt="Visa"
            className={styles.paymentIcon}
          />
          <img
            src="https://img.icons8.com/color/48/000000/mastercard.png"
            alt="MasterCard"
            className={styles.paymentIcon}
          />
          <img
            src="https://img.icons8.com/color/48/000000/amex.png"
            alt="American Express"
            className={styles.paymentIcon}
          />
          <img
            src="https://img.icons8.com/color/48/000000/discover.png"
            alt="Discover"
            className={styles.paymentIcon}
          />
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;