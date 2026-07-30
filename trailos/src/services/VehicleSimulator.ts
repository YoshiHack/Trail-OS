import type { VehicleData } from "./VehicleTypes";
import { calculateManualGear } from "../utils/manualTransmission";
import { vehicleConfig } from "../config/vehicleConfig";
import { calculateEngineRpm } from "../utils/drivetrain";

type VehicleListener = (data: VehicleData) => void;

class VehicleSimulator {
  private data: VehicleData = {
    connected: true,
    ignitionOn: true,
    engineRunning: true,
    speedMph: 0,
    rpm: 780,
    coolantTempF: 122,
    intakeTempF: 74,
    batteryVoltage: 14.2,
    engineLoadPercent: 18,
    fuelTrimShortPercent: 1.2,
    fuelTrimLongPercent: 0.8,
    throttlePercent: 11,
    checkEngineLight: false,
    gear: "N",
  };

  private listeners = new Set<VehicleListener>();
  private timer: number | null = null;
  private simulationTime = 0;

  start() {
    if (this.timer !== null) {
      return;
    }

    this.timer = window.setInterval(() => {
      this.update();
    }, 500);
  }

  stop() {
    if (this.timer === null) {
      return;
    }

    window.clearInterval(this.timer);
    this.timer = null;
  }

  subscribe(listener: VehicleListener) {
    this.listeners.add(listener);
    listener({ ...this.data });

    return () => {
      this.listeners.delete(listener);
    };
  }

  getData() {
    return { ...this.data };
  }

  setCheckEngineLight(enabled: boolean) {
    this.data.checkEngineLight = enabled;
    this.notify();
  }

  setEngineRunning(enabled: boolean) {
    this.data.engineRunning = enabled;
    this.data.ignitionOn = enabled;

    if (!enabled) {
      this.data.rpm = 0;
      this.data.speedMph = 0;
      this.data.batteryVoltage = 12.5;
      this.data.throttlePercent = 0;
      this.data.gear = "N";
    } else {
      this.data.rpm = 780;
      this.data.batteryVoltage = 14.2;
      this.data.throttlePercent = 10;
      this.data.gear = "N";
    }

    this.notify();
  }

  private update() {
    this.simulationTime += 0.5;

    if (!this.data.engineRunning) {
      this.notify();
      return;
    }

    const drivingCycle = this.simulationTime % 40;

    let speedMph = 0;
    let throttlePercent = 10;

    if (drivingCycle < 6) {
      speedMph = 0;
      throttlePercent = this.smoothRandom(10, 2);
    } else if (drivingCycle < 12) {
      speedMph = Math.round((drivingCycle - 6) * 6);
      throttlePercent = this.smoothRandom(38, 5);
    } else if (drivingCycle < 27) {
      speedMph = Math.round(this.smoothRandom(42, 4));
      throttlePercent = this.smoothRandom(24, 4);
    } else if (drivingCycle < 34) {
      speedMph = Math.max(
        0,
        Math.round(42 - (drivingCycle - 27) * 6),
      );
      throttlePercent = this.smoothRandom(8, 2);
    } else {
      speedMph = 0;
      throttlePercent = this.smoothRandom(10, 2);
    }

    const gear = calculateManualGear({
      speedMph,
      engineRunning: this.data.engineRunning,
    });

    let rpm: number;

if (gear === "N") {
  rpm = Math.round(this.smoothRandom(780, 35));
} else {
  rpm = calculateEngineRpm({
    speedMph,
    gear,
    tireDiameterInches:
      vehicleConfig.tireDiameterInches,
    differentialRatio:
      vehicleConfig.differentialRatio,
    transferCaseRatio:
      vehicleConfig.transferCaseHighRatio,
    transmissionRatios:
      vehicleConfig.transmissionRatios,
  });
}

    this.data.speedMph = speedMph;
    this.data.throttlePercent = throttlePercent;
    this.data.gear = gear;
    this.data.rpm = rpm;

    this.data.coolantTempF = Math.min(
      194,
      this.data.coolantTempF + 0.35,
    );

    this.data.intakeTempF = Math.round(
      this.smoothRandom(78, 3),
    );

    this.data.batteryVoltage = Number(
      this.smoothRandom(14.15, 0.12).toFixed(1),
    );

    this.data.engineLoadPercent = Math.round(
      Math.min(
        100,
        12 +
          this.data.throttlePercent * 1.5 +
          this.data.speedMph * 0.15,
      ),
    );

    this.data.fuelTrimShortPercent = Number(
      this.smoothRandom(1.5, 2).toFixed(1),
    );

    this.data.fuelTrimLongPercent = Number(
      this.smoothRandom(0.8, 0.5).toFixed(1),
    );

    this.notify();
  }

  private smoothRandom(center: number, spread: number) {
    return center + (Math.random() - 0.5) * spread * 2;
  }

  private notify() {
    const snapshot = { ...this.data };

    this.listeners.forEach((listener) => {
      listener(snapshot);
    });
  }
}

export const vehicleSimulator = new VehicleSimulator();