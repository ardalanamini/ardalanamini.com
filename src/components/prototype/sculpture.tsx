import { component$ } from "@builder.io/qwik";

// Sweeping each contour through a small arc gives each repository its own wire sculpture.
const startAngle = -28;
const scaleSteps = 200;
const contours = [
  "M0 -218 C174 -218 56 176 -94 176 S-242 -82 -87 -82 S251 176 94 176 S-174 -218 0 -218Z",
  "M-196 0 C-196 -235 196 235 196 0 S-196 235 -196 0Z",
  "M0 -218 Q0 0 218 0 Q0 0 0 218 Q0 0 -218 0 Q0 0 0 -218Z",
  "M0 -218 Q196 -218 196 0 T0 218 T-196 0 T0 -218Z",
];

export const Sculpture = component$(({ index }: { index: number; }) => (
  <svg class="sculpture" aria-hidden="true" viewBox="-260 -260 520 520" fill="none">
    <defs>
      <linearGradient id="filament" x2="100%" y2="100%">
        <stop stop-color="#e3ff86" />
        <stop offset=".35" stop-color="#acff39" />
        <stop offset=".7" stop-color="#4b8c18" />
        <stop offset="1" stop-color="#c3ff5f" />
      </linearGradient>

      <path id="contour" d={contours[index]} />
    </defs>

    <g stroke="url(#filament)" key={index}>
      {Array.from({ length: 96 }, (_, step) => (
        <use
          key={step}
          href="#contour"
          transform={`rotate(${ startAngle + step }) scale(${ 1 - (step / scaleSteps) })`}
        />
      ))}
    </g>
  </svg>
));
