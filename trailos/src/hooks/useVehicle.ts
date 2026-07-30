import { useEffect, useState } from "react";

import { vehicleSimulator } from "../services/VehicleSimulator";
import type { VehicleData } from "../services/VehicleTypes";

export function useVehicle() {
  const [vehicleData, setVehicleData] = useState<VehicleData>(
    vehicleSimulator.getData(),
  );

  useEffect(() => {
    vehicleSimulator.start();

    const unsubscribe = vehicleSimulator.subscribe(setVehicleData);

    return () => {
      unsubscribe();
    };
  }, []);

  return {
    vehicleData,
    setCheckEngineLight: (enabled: boolean) =>
      vehicleSimulator.setCheckEngineLight(enabled),
    setEngineRunning: (enabled: boolean) =>
      vehicleSimulator.setEngineRunning(enabled),
  };
}