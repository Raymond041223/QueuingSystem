import { NavLink } from "react-router-dom";

function Navigation() {
  const baseStyle = "px-5 py-2 rounded-full font-semibold transition";

  const activeStyle = "bg-primary text-text-primary";

  const inactiveStyle = "text-text-muted hover:text-text-primary";

  return (
    <nav className="bg-secondary mt-6 w-max rounded-full p-1 flex gap-4 m-auto">
      <NavLink
        to="/Super/Dashboard"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/Super/Players"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        Players
      </NavLink>

      <NavLink
        to="/Super/Tournaments"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        Tournament
      </NavLink>

      <NavLink
        to="/Super/History"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        History
      </NavLink>

      <NavLink
        to="/Super/Admin"
        className={({ isActive }) =>
          `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
        }
      >
        Admin
      </NavLink>
    </nav>
  );
}

export default Navigation;
