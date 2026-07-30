import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import {
  Apple,
  BluetoothAudio,
  Build,
  CameraAlt,
  DirectionsCar,
  Explore,
  Settings,
  Smartphone,
} from "@mui/icons-material";

type HomeTileProps = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  path: string;
  featured?: boolean;
};

function HomeTile({
  title,
  subtitle,
  icon,
  path,
  featured = false,
}: HomeTileProps) {
  const navigate = useNavigate();

  return (
    <button
      className={`home-tile ${featured ? "featured" : ""}`}
      type="button"
      onClick={() => navigate(path)}
    >
      <span className="tile-icon">{icon}</span>

      <span className="tile-text">
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>

      <span className="tile-arrow">›</span>
    </button>
  );
}

export default function Home() {
  return (
    <section className="home-page">
      <div className="welcome-row">
        <div>
          <p className="page-eyebrow">READY TO DRIVE</p>
          <h1>Good afternoon, Jackson</h1>
          <p className="welcome-subtitle">
            1996–2002 Toyota 4Runner
          </p>
        </div>

        <div className="vehicle-connection">
          <span className="connection-dot" />

          <div>
            <strong>Vehicle online</strong>
            <small>Systems operating normally</small>
          </div>
        </div>
      </div>

      <div className="home-grid">
        <HomeTile
          title="Apple CarPlay"
          subtitle="Connect your iPhone"
          icon={<Apple />}
          path="/carplay"
          featured
        />

        <HomeTile
          title="Android Auto"
          subtitle="Connect an Android phone"
          icon={<Smartphone />}
          path="/android-auto"
        />

        <HomeTile
          title="Vehicle"
          subtitle="Engine and trip information"
          icon={<DirectionsCar />}
          path="/vehicle"
        />

        <HomeTile
          title="Audio"
          subtitle="Bluetooth and local music"
          icon={<BluetoothAudio />}
          path="/audio"
        />

        <HomeTile
          title="Cameras"
          subtitle="Rear and front camera"
          icon={<CameraAlt />}
          path="/cameras"
        />

        <HomeTile
          title="Off-Road"
          subtitle="Pitch, roll and compass"
          icon={<Explore />}
          path="/off-road"
        />

        <HomeTile
          title="Maintenance"
          subtitle="Service and repair reminders"
          icon={<Build />}
          path="/maintenance"
        />

        <HomeTile
          title="Settings"
          subtitle="Configure TrailOS"
          icon={<Settings />}
          path="/settings"
        />
      </div>
    </section>
  );
}