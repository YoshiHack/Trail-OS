import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardOutlined from "@mui/icons-material/DashboardOutlined";

import {
  Bluetooth,
  Cameraswitch,
  DirectionsCar,
  Home,
  MusicNote,
  Settings,
  SignalCellularAlt,
} from "@mui/icons-material";

type MainLayoutProps = {
  children: ReactNode;
};

type NavigationItem = {
  label: string;
  path: string;
  icon: ReactNode;
};

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function updateClock() {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    }

    updateClock();

    const timer = window.setInterval(updateClock, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return <strong className="clock">{time}</strong>;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems: NavigationItem[] = [
    {
      label: "Home",
      path: "/",
      icon: <Home />,
    },
    {
  label: "Cluster",
  icon: <DashboardOutlined />,
  path: "/cluster",
},
    {
      label: "Vehicle",
      path: "/vehicle",
      icon: <DirectionsCar />,
    },
    {
      label: "Audio",
      path: "/audio",
      icon: <MusicNote />,
    },
    {
      label: "Camera",
      path: "/cameras",
      icon: <Cameraswitch />,
    },
    {
      label: "Settings",
      path: "/settings",
      icon: <Settings />,
    },
  ];

  function isActive(path: string) {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <button
          className="brand-button"
          type="button"
          onClick={() => navigate("/")}
          aria-label="Open TrailOS home"
        >
          <div className="brand">
            <div className="brand-mark">
              <span />
              <span />
            </div>

            <div className="brand-text">
              <strong>TrailOS</strong>
              <small>4RUNNER INFOTAINMENT</small>
            </div>
          </div>
        </button>

        <div className="system-status">
          <span className="status-item" aria-label="Cellular signal">
            <SignalCellularAlt />
          </span>

          <span className="status-item" aria-label="Bluetooth">
            <Bluetooth />
          </span>

          <span className="temperature">72°F</span>

          <Clock />
        </div>
      </header>

      <main className="main-content">{children}</main>

      <nav className="bottom-nav">
        {navigationItems.map((item) => (
          <button
            key={item.path}
            className={`nav-button ${
              isActive(item.path) ? "active" : ""
            }`}
            type="button"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}