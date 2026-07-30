import type { ManualGear } from "./manualTransmission";

type CalculateEngineRpmInput = {
  speedMph: number;
  gear: ManualGear;
  tireDiameterInches: number;
  differentialRatio: number;
  transferCaseRatio?: number;
  transmissionRatios: Record<
    Exclude<ManualGear, "N">,
    number
  >;
  idleRpm?: number;
  maximumRpm?: number;
};

export function calculateEngineRpm({
  speedMph,
  gear,
  tireDiameterInches,
  differentialRatio,
  transferCaseRatio = 1,
  transmissionRatios,
  idleRpm = 780,
  maximumRpm = 6000,
}: CalculateEngineRpmInput) {
  if (gear === "N" || speedMph <= 0) {
    return idleRpm;
  }

  const transmissionRatio = transmissionRatios[gear];

  const calculatedRpm =
    (speedMph *
      transmissionRatio *
      differentialRatio *
      transferCaseRatio *
      336) /
    tireDiameterInches;

  return Math.round(
    Math.min(
      maximumRpm,
      Math.max(idleRpm, calculatedRpm),
    ),
  );
}