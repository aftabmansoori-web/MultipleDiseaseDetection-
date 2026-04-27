import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/cancer', label: 'Cancer' },
  { path: '/diabetes', label: 'Diabetes' },
  { path: '/heart', label: 'Heart' },
  { path: '/kidney', label: 'Kidney' },
  { path: '/liver', label: 'Liver' },
  { path: '/parkinsons', label: 'Parkinson\'s' },
];

function Layout({ children }) {
  return (
    <>
      <nav className="navbar">
        <div className="container navbar-content">
          <Link to="/" className="logo">Disease Detection</Link>
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <main className="main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </>
  );
}

export default function LayoutWrapper({ children }) {
  return <Layout>{children}</Layout>;
}

export { Layout };