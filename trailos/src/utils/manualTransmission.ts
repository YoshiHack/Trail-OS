export type ManualGear = "R" | "N" | "1" | "2" | "3" | "4" | "5";

type ManualGearInput = {
  speedMph: number;
  engineRunning: boolean;
  reversing?: boolean;
};

export function calculateManualGear({
  speedMph,
  engineRunning,
  reversing = false,
}: ManualGearInput): ManualGear {
  if (!engineRunning) {
    return "N";
  }

  if (reversing) {
    return "R";
  }

  if (speedMph < 2) {
    return "N";
  }

  if (speedMph < 14) {
    return "1";
  }

  if (speedMph < 27) {
    return "2";
  }

  if (speedMph < 41) {
    return "3";
  }

  if (speedMph < 58) {
    return "4";
  }

  return "5";
}