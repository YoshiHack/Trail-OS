import {
  Air,
  BatteryChargingFull,
  DeviceThermostat,
  ElectricBolt,
  ErrorOutlined,
  LocalGasStation,
  Speed,
} from "@mui/icons-material";

import ArcGauge from "../../components/ArcGauge/ArcGauge";
import MetricCard from "../../components/MetricCard/MetricCard";
import { useVehicle } from "../../hooks/useVehicle";

export default function Vehicle() {
  const {
    vehicleData,
    setCheckEngineLight,
    setEngineRunning,
  } = useVehicle();

  const coolantWarning = vehicleData.coolantTempF >= 220;

  const batteryWarning =
    vehicleData.engineRunning && vehicleData.batteryVoltage < 13;

  return (
    <section className="vehicle-page">
      <div className="vehicle-status-strip">
        <div className="vehicle-status-item">
          <span
            className={`status-dot ${
              vehicleData.connected ? "online" : "offline"
            }`}
          />

          <div>
            <small>INTERFACE</small>
            <strong>
              {vehicleData.connected ? "Connected" : "Disconnected"}
            </strong>
          </div>
        </div>

        <div className="vehicle-status-item">
          <small>ENGINE</small>
          <strong>
            {vehicleData.engineRunning ? "Running" : "Stopped"}
          </strong>
        </div>

        <div className="vehicle-status-item">
          <small>DIAGNOSTICS</small>
          <strong>
            {vehicleData.checkEngineLight ? "Warning" : "No Faults"}
          </strong>
        </div>

        <div className="vehicle-status-item">
          <small>SIMULATION</small>
          <strong>OBD-II Demo</strong>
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

      <div className="vehicle-data-grid">
        <MetricCard
          label="Coolant"
          value={Math.round(vehicleData.coolantTempF)}
          unit="°F"
          icon={<DeviceThermostat />}
          warning={coolantWarning}
        />

        <MetricCard
          label="Battery"
          value={vehicleData.batteryVoltage}
          unit="V"
          icon={<BatteryChargingFull />}
          warning={batteryWarning}
        />

        <MetricCard
          label="Engine Load"
          value={vehicleData.engineLoadPercent}
          unit="%"
          icon={<ElectricBolt />}
        />

        <MetricCard
          label="Throttle"
          value={Math.round(vehicleData.throttlePercent)}
          unit="%"
          icon={<Speed />}
        />

        <MetricCard
          label="Intake Temperature"
          value={Math.round(vehicleData.intakeTempF)}
          unit="°F"
          icon={<Air />}
        />

        <MetricCard
          label="Short Fuel Trim"
          value={vehicleData.fuelTrimShortPercent}
          unit="%"
          icon={<LocalGasStation />}
        />

        <MetricCard
          label="Long Fuel Trim"
          value={vehicleData.fuelTrimLongPercent}
          unit="%"
          icon={<LocalGasStation />}
        />

        <MetricCard
          label="Check Engine"
          value={vehicleData.checkEngineLight ? "ON" : "CLEAR"}
          icon={<ErrorOutlined />}
          warning={vehicleData.checkEngineLight}
        />
      </div>

      <div className="simulator-controls">
        <button
          type="button"
          onClick={() =>
            setEngineRunning(!vehicleData.engineRunning)
          }
        >
          {vehicleData.engineRunning
            ? "Stop Engine"
            : "Start Engine"}
        </button>

        <button
          type="button"
          onClick={() =>
            setCheckEngineLight(!vehicleData.checkEngineLight)
          }
        >
          {vehicleData.checkEngineLight
            ? "Clear Check Engine"
            : "Trigger Check Engine"}
        </button>
      </div>
    </section>
  );
}