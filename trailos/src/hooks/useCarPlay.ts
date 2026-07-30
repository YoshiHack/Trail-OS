import { useEffect, useState } from "react";

import {
  carPlayService,
  type CarPlayStatus,
} from "../services/CarPlayService";

export function useCarPlay() {
  const [status, setStatus] = useState<CarPlayStatus>(
    carPlayService.getStatus(),
  );

  useEffect(() => {
    return carPlayService.subscribe(setStatus);
  }, []);

  return {
    status,
    connect: carPlayService.connect.bind(carPlayService),
    launch: carPlayService.launch.bind(carPlayService),
    exit: carPlayService.exit.bind(carPlayService),
    disconnect: carPlayService.disconnect.bind(carPlayService),
  };
}