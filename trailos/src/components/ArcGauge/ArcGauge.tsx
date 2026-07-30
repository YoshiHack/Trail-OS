import "./ArcGauge.css";

type ArcGaugeProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  decimals?: number;
  warningStart?: number;
  secondaryText?: string;
  majorTicks?: number;
  showNeedle?: boolean;
  tickLabelDivisor?: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleDegrees: number,
) {
  const angleRadians = (angleDegrees * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleRadians),
    y: centerY + radius * Math.sin(angleRadians),
  };
}

export default function ArcGauge({
  label,
  value,
  min,
  max,
  unit,
  decimals = 0,
  warningStart,
  secondaryText,
  majorTicks = 5,
  showNeedle = true,
  tickLabelDivisor = 1,
}: ArcGaugeProps) {
  const safeValue = clamp(value, min, max);
  const range = max - min || 1;
  const percentage = (safeValue - min) / range;

  const centerX = 110;
  const centerY = 112;
  const radius = 86;

  const startAngle = 180;
  const endAngle = 360;
  const totalDegrees = endAngle - startAngle;

  const needleAngle = startAngle + percentage * totalDegrees;

  const needleEnd = polarToCartesian(
    centerX,
    centerY,
    54,
    needleAngle,
  );

  const arcLength = Math.PI * radius;
  const progressLength = arcLength * percentage;

  const warningPercentage =
    warningStart === undefined
      ? null
      : clamp((warningStart - min) / range, 0, 1);

  const warningLength =
    warningPercentage === null
      ? 0
      : arcLength * (1 - warningPercentage);

  const inWarning =
    warningStart !== undefined && safeValue >= warningStart;

  const minorTicksPerSection = 4;
  const totalMinorTicks = majorTicks * minorTicksPerSection;

  const ticks = Array.from(
    { length: totalMinorTicks + 1 },
    (_, index) => {
      const tickPercentage = index / totalMinorTicks;
      const angle = startAngle + tickPercentage * totalDegrees;
      const isMajor = index % minorTicksPerSection === 0;

      const outer = polarToCartesian(
        centerX,
        centerY,
        radius - 2,
        angle,
      );

      const inner = polarToCartesian(
        centerX,
        centerY,
        isMajor ? radius - 14 : radius - 8,
        angle,
      );

      return {
        index,
        isMajor,
        outer,
        inner,
      };
    },
  );

  const labels = Array.from(
    { length: majorTicks + 1 },
    (_, index) => {
      const labelPercentage = index / majorTicks;
      const angle = startAngle + labelPercentage * totalDegrees;

      const position = polarToCartesian(
        centerX,
        centerY,
        radius - 29,
        angle,
      );

      const rawValue = min + labelPercentage * range;
      const displayedValue = rawValue / tickLabelDivisor;

      return {
        index,
        x: position.x,
        y: position.y,
        value: Number.isInteger(displayedValue)
          ? displayedValue.toFixed(0)
          : displayedValue.toFixed(1),
      };
    },
  );

  return (
    <article
      className={`arc-gauge ${
        inWarning ? "arc-gauge-danger" : ""
      }`}
    >
      <span className="arc-gauge-label">{label}</span>

      <div className="arc-gauge-graphic">
        <svg
          className="arc-gauge-svg"
          viewBox="0 0 220 145"
          role="img"
          aria-label={`${label}: ${safeValue} ${unit}`}
        >
          <path
            className="arc-gauge-track"
            d="M 24 112 A 86 86 0 0 1 196 112"
            pathLength={arcLength}
          />

          <path
            className="arc-gauge-progress"
            d="M 24 112 A 86 86 0 0 1 196 112"
            pathLength={arcLength}
            strokeDasharray={`${progressLength} ${
              arcLength - progressLength
            }`}
          />

          {warningPercentage !== null && (
            <path
              className="arc-gauge-warning"
              d="M 24 112 A 86 86 0 0 1 196 112"
              pathLength={arcLength}
              strokeDasharray={`${warningLength} ${
                arcLength - warningLength
              }`}
              strokeDashoffset={
                -arcLength * warningPercentage
              }
            />
          )}

          <g className="arc-gauge-ticks">
            {ticks.map((tick) => (
              <line
                key={tick.index}
                x1={tick.inner.x}
                y1={tick.inner.y}
                x2={tick.outer.x}
                y2={tick.outer.y}
                className={
                  tick.isMajor
                    ? "arc-gauge-tick major"
                    : "arc-gauge-tick"
                }
              />
            ))}
          </g>

          <g className="arc-gauge-number-labels">
            {labels.map((tickLabel) => (
              <text
                key={tickLabel.index}
                x={tickLabel.x}
                y={tickLabel.y}
                className="arc-gauge-number-label"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {tickLabel.value}
              </text>
            ))}
          </g>

          {showNeedle && (
            <g className="arc-gauge-needle-group">
              <line
                className="arc-gauge-needle"
                x1={centerX}
                y1={centerY}
                x2={needleEnd.x}
                y2={needleEnd.y}
              />

              <circle
                className="arc-gauge-needle-hub"
                cx={centerX}
                cy={centerY}
                r="7"
              />

              <circle
                className="arc-gauge-needle-center"
                cx={centerX}
                cy={centerY}
                r="2.5"
              />
            </g>
          )}
        </svg>

        <div className="arc-gauge-readout">
          <strong>{safeValue.toFixed(decimals)}</strong>
          <span>{unit}</span>
        </div>
      </div>

      {secondaryText && (
        <div className="arc-gauge-footer">
          <strong className="arc-gauge-secondary">
            {secondaryText}
          </strong>
        </div>
      )}
    </article>
  );
}