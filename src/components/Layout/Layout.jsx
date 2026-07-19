import { NavLink, Outlet } from 'react-router-dom';
import clsx from 'clsx';
import css from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <header className={css.header}>
        <NavLink to="/" className={css.logo} aria-label="TravelTrucks home">
          Travel<span>Trucks</span>
        </NavLink>
        <nav className={css.nav}>
          <NavLink
            to="/"
            className={({ isActive }) => clsx(css.link, isActive && css.active)}
          >
            Home
          </NavLink>
          <NavLink
            to="/catalog"
            className={({ isActive }) => clsx(css.link, isActive && css.active)}
          >
            Catalog
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
