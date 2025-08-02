import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const DashBoardLayout = () => {
  return (
    <>
      <header
        className="py-5 bg-body-secondary text-center border-bottom"
        role="banner"
      >
        <h2 className='display-4 fw-bold text-center'>WELCOME TO OUR DASHBOARD ADMIN</h2>
        <p className='fs-4 text-muted fw-semibold text-center'>
          Pick which products you would like to change
        </p>
      </header>

      <nav
        className="d-flex gap-4 px-4 py-3 bg-light border-bottom justify-content-center"
        role='navigation'
        aria-label='dashboard navigation'
      >
        <NavLink
          to="all-products"
          className={({ isActive }) =>
            `text-decoration-none px-3 py-2 rounded ${isActive ? 'fw-bold text-dark bg-light' : 'text-muted'
            }`
          }
        >
          All Products
        </NavLink>
        <NavLink
          to="new-arrivals"
          className={({ isActive }) =>
            `text-decoration-none px-3 py-2 rounded ${isActive ? 'fw-bold text-dark bg-light' : 'text-muted'
            }`
          }
        >
          New Arrivals
        </NavLink>
        <NavLink
          to="top-picks"
          className={({ isActive }) =>
            `text-decoration-none px-3 py-2 rounded ${isActive ? 'fw-bold text-dark bg-light' : 'text-muted'
            }`
          }
        >
          Top Picks
        </NavLink>
      </nav>
      <main className="p-4 c" aria-label="Dashboard Main Content">
        <Outlet />
      </main>
    </>
  );
};

export default DashBoardLayout;
