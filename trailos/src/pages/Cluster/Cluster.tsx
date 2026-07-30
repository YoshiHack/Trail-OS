import {
  BatteryChargingFull,
  DeviceThermostat,
  LocalGasStation,
  Navigation,
  PlayArrow,
  SkipNext,
} from "@mui/icons-material";

import ArcGauge from "../../components/ArcGauge/ArcGauge";
import { useVehicle } from "../../hooks/useVehicle";

export default function Cluster() {
  const { vehicleData } = useVehicle();

  const fuelPercent = 68;
  const estimatedRange = 214;

  return (
    <section className="cluster-page">
      <div className="cluster-top-row">
        <div className="cluster-drive-status">
          <span
            className={`status-dot ${
              vehicleData.connected ? "online" : "offline"
            }`}
          />

          <div>
            <small>VEHICLE</small>
            <strong>
              {vehicleData.connected ? "Connected" : "Disconnected"}
            </strong>
          </div>
        </div>

        <div className="cluster-drive-status">
          <div>
            <small>CURRENT GEAR</small>
            <strong className="cluster-current-gear">
              {vehicleData.gear}
            </strong>
          </div>
        </div>

        <div className="cluster-drive-status">
          <div>
            <small>ENGINE</small>
            <strong>
              {vehicleData.engineRunning ? "Running" : "Stopped"}
            </strong>
          </div>
        </div>
      </div>

<div className="primary-gauges">
  <ArcGauge
    label="VEHICLE SPEED"
    value={vehicleData.speedMph}
    min={0}
    max={100}
    unit="MPH"
    majorTicks={5}
    showNeedle={false}
  />

  <ArcGauge
    label="ENGINE SPEED"
    value={vehicleData.rpm}
    min={0}
    max={6000}
    unit="RPM"
    warningStart={5000}
    secondaryText={vehicleData.gear}
    majorTicks={6}
    tickLabelDivisor={1000}
  />
</div>

      <div className="cluster-widget-grid">
        <article className="cluster-widget navigation-widget">
          <div className="cluster-widget-icon">
            <Navigation />
          </div>

          <div className="cluster-widget-content">
            <small>NAVIGATION</small>
            <strong>No route active</strong>
            <span>Select a destination to begin</span>
          </div>
        </article>

        <article className="cluster-widget media-widget">
          <div className="cluster-widget-icon">
            <PlayArrow />
          </div>

          <div className="cluster-widget-content">
            <small>NOW PLAYING</small>
            <strong>No media playing</strong>
            <span>Connect Bluetooth or CarPlay</span>
          </div>

          <button
            className="cluster-media-button"
            type="button"
            aria-label="Next track"
          >
            <SkipNext />
          </button>
        </article>
      </div>

      <div className="cluster-lower-row">
        <article className="cluster-status-card">
          <div className="cluster-status-icon">
            <LocalGasStation />
          </div>

          <div>
            <small>FUEL</small>
            <strong>{fuelPercent}%</strong>
            <span>{estimatedRange} mi range</span>
          </div>

          <div className="cluster-level-track">
            <div
              className="cluster-level-fill"
              style={{ width: `${fuelPercent}%` }}
            />
          </div>
        </article>

        <article
          className={`cluster-status-card ${
            vehicleData.coolantTempF >= 220 ? "warning" : ""
          }`}
        >
          <div className="cluster-status-icon">
            <DeviceThermostat />
          </div>

          <div>
            <small>COOLANT</small>
            <strong>{Math.round(vehicleData.coolantTempF)}°F</strong>
            <span>
              {vehicleData.coolantTempF >= 220
                ? "Temperature warning"
                : "Normal"}
            </span>
          </div>
        </article>

        <article
          className={`cluster-status-card ${
            vehicleData.engineRunning &&
            vehicleData.batteryVoltage < 13
              ? "warning"
              : ""
          }`}
        >
          <div className="cluster-status-icon">
            <BatteryChargingFull />
          </div>

          <div>
            <small>BATTERY</small>
            <strong>{vehicleData.batteryVoltage}V</strong>
            <span>
              {vehicleData.engineRunning
                ? "Charging system"
                : "Engine off"}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}