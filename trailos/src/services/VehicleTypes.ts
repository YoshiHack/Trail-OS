import type { ManualGear } from "../utils/manualTransmission";

export type VehicleData = {
  connected: boolean;
  ignitionOn: boolean;
  engineRunning: boolean;
  speedMph: number;
  rpm: number;
  coolantTempF: number;
  intakeTempF: number;
  batteryVoltage: number;
  engineLoadPercent: number;
  fuelTrimShortPercent: number;
  fuelTrimLongPercent: number;
  throttlePercent: number;
  checkEngineLight: boolean;
  gear: ManualGear;
};