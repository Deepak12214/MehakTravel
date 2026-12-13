/** Exact ornament SVGs from the source home page (plane between arcs, diamond tails). */
const INK = "#2E2E2E";

function Dots({ d }: { d: string[] }) {
  return (
    <>
      {d.map((t, i) => (
        <rect key={i} {...rectProps(t)} rx="0.245279" fill={INK} />
      ))}
    </>
  );
}

type RectP = { x?: number; y?: number; width: number; height: number; transform: string };
function rectProps(t: string): RectP {
  const [x, y, transform] = t.split("|");
  return {
    ...(x ? { x: Number(x) } : {}),
    ...(y ? { y: Number(y) } : {}),
    width: 6.13197,
    height: 6.13197,
    transform,
  };
}

export function TopOrnament({ className }: { className?: string }) {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="206" height="28" viewBox="0 0 206 28" fill="none" className={className}>
      <Dots
        d={[
          "86.8359|9.56641|rotate(-15 86.8359 9.56641)",
          "77.5|15.1016|rotate(-30 77.5 15.1016)",
          "||matrix(-0.965926 -0.258819 -0.258819 0.965926 119.164 9.56641)",
          "||matrix(-0.866025 -0.5 -0.5 0.866025 128.5 15.1016)",
        ]}
      />
      <path
        d="M101.605 1.37224V5.21775L96.4219 9.276V10.7254L101.605 8.69625L102.181 13.914L100.741 15.3634V15.9431L103.044 15.3634L105.348 15.9431V15.3634L103.908 13.914L104.196 8.69625L109.667 10.7254V9.276L104.539 5.21775V1.37224L103.332 0H102.756L101.605 1.37224Z"
        fill={INK}
      />
      <path d="M73.5 14.9995H23C16 14.6661 1.7 16.5995 0.5 26.9995" stroke={INK} />
      <path d="M132.5 14.9995H183C190 14.6661 204.3 16.5995 205.5 26.9995" stroke={INK} />
    </svg>
  );
}

export function TopOrnamentHover({ className }: { className?: string }) {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="247" height="37" viewBox="0 0 247 37" fill="none" className={className}>
      <Dots
        d={[
          "106.906|12.6328|rotate(-30 106.906 12.6328)",
          "97.8516|22.2266|rotate(-45 97.8516 22.2266)",
          "||matrix(-0.866025 -0.5 -0.5 0.866025 140.094 12.6328)",
          "||matrix(-0.707107 -0.707107 -0.707107 0.707107 149.148 22.2266)",
        ]}
      />
      <path
        d="M122.105 1.37224V5.21775L116.922 9.276V10.7254L122.105 8.69625L122.681 13.914L121.241 15.3634V15.9431L123.544 15.3634L125.848 15.9431V15.3634L124.408 13.914L124.696 8.69625L130.167 10.7254V9.276L125.039 5.21775V1.37224L123.832 0H123.256L122.105 1.37224Z"
        fill={INK}
      />
      <path d="M94 23.9995H23.5C16.5 23.6661 2.2 25.5995 1 35.9995" stroke={INK} />
      <path d="M153 23.9995H223.5C230.5 23.6661 244.8 25.5995 246 35.9995" stroke={INK} />
    </svg>
  );
}

export function BottomOrnament({ className }: { className?: string }) {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="33" height="17" viewBox="0 0 33 17" fill="none" className={className}>
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(0.965926 0.258819 0.258819 -0.965926 0.5 5.92188)" fill={INK} />
      <rect x="32.8203" y="5.92188" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(165 32.8203 5.92188)" fill={INK} />
      <path d="M16.6641 2L19.6641 9.5L16.6641 17L13.6641 9.5L16.6641 2Z" fill={INK} />
    </svg>
  );
}

export function BottomOrnamentHover({ className }: { className?: string }) {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg" width="36" height="23" viewBox="0 0 36 23" fill="none" className={className}>
      <rect width="6.13197" height="6.13197" rx="0.245279" transform="matrix(0.965926 0.258819 0.258819 -0.965926 0 5.92188)" fill={INK} />
      <rect x="35.0234" y="5.92188" width="6.13197" height="6.13197" rx="0.245279" transform="rotate(165 35.0234 5.92188)" fill={INK} />
      <path d="M18.1562 8L21.1562 15.5L18.1562 23L15.1562 15.5L18.1562 8Z" fill={INK} />
    </svg>
  );
}
