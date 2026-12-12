import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const MENU_ITEMS = [
  { label: 'Dashboard', path: '/' },
  { label: 'Product', path: '/product' },
  { label: 'Profile' },
  { label: 'Settings' },
  { label: 'Reports', path: '/reports' },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <nav className="sidebar">
      <div className="sidebar-title">Menu</div>
      <ul className="sidebar-list">
        {MENU_ITEMS.map((item) =>
          item.path ? (
            <li key={item.label}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'sidebar-item active' : 'sidebar-item'
                }
              >
                {item.label}
              </NavLink>
            </li>
          ) : (
            <li key={item.label} className="sidebar-item">
              {item.label}
            </li>
          )
        )}
      </ul>
      <button className="sidebar-logout" onClick={logout}>
        Logout
      </button>
    </nav>
  );
}
