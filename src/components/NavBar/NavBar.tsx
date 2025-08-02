import { Navbar, Nav, Container, Form } from "react-bootstrap";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import styles from "./NavBar.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function NavBar() {
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation();

  return (
    <Navbar
      expand="lg"
      bg="light"
      className="shadow-sm px-3"
      role="navigation"
      aria-label="Main Navigation"
    >
      <Container fluid className="d-flex flex-row align-items-center justify-content-between">
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          className="order-0 border-0 px-2"
          aria-label="Toggle navigation"
        />

        <Navbar.Brand>
          <Link to="/" className="fw-bold text-black fs-4 mx-2 text-decoration-none">
            SHOP.CO
          </Link>
        </Navbar.Brand>

        <div className="d-flex d-lg-none gap-3 align-items-center order-2 ms-auto">
          <i
            className="bi bi-search fs-5 text-muted"
            role="button"
            aria-label="Toggle search input"
            tabIndex={0}
            onClick={() => setShowSearch(!showSearch)}
          ></i>
          <i className={`bi bi-person fs-5 ${styles.userIcon}`} aria-hidden="true"></i>
          <i className={`bi bi-cart fs-5 ${styles.cartIcon}`} aria-hidden="true"></i>
        </div>

        <Navbar.Collapse id="basic-navbar-nav" className="order-3 flex-grow-1 mt-2 mt-lg-0">
          <div className="d-flex flex-column flex-lg-row align-items-lg-center w-100 gap-3">
            <Nav className="me-lg-auto gap-3" as="ul">
              <li>
                <NavLink
                  to="/shop"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : "text-secondary"}`
                  }
                  aria-current={location.pathname === "/shop" ? "page" : undefined}
                >
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/new-arrivals"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : "text-secondary"}`
                  }
                  aria-current={location.pathname === "/new-arrivals" ? "page" : undefined}
                >
                  New Arrivals
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/brands"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : "text-secondary"}`
                  }
                  aria-current={location.pathname === "/brands" ? "page" : undefined}
                >
                  Brands
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? styles.active : "text-secondary"}`
                  }
                  aria-current={location.pathname === "/dashboard" ? "page" : undefined}
                >
                  Dashboard
                </NavLink>
              </li>
            </Nav>

            {(showSearch || window.innerWidth >= 992) && (
              <Form className="d-flex position-relative flex-grow-1" role="search">
                <i className="bi bi-search position-absolute fs-5 top-50 start-0 translate-middle-y ms-3 text-muted" />
                <Form.Control
                  type="search"
                  placeholder="Search for products"
                  aria-label="Search for products"
                  className="ps-5 bg-body-secondary"
                  style={{ borderRadius: "25px", width: "100%" }}
                />
              </Form>
            )}

            <div className="d-none d-lg-flex gap-3 align-items-center ms-lg-3">
              <i className={`bi bi-person fs-5 text-muted px-1 ${styles.userIcon}`} aria-hidden="true"></i>
              <i className={`bi bi-cart fs-5 text-muted ${styles.cartIcon}`} aria-hidden="true"></i>
            </div>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
