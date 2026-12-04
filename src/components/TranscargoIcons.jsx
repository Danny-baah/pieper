import React from 'react';

/**
 * Isometric 3D wireframe box-trailer semi-truck icon matching the Transcargo reference.
 */
export function TranscargoTruckIcon({ size = 56, className = '', ...props }) {
  const height = Math.round((size * 56) / 80);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 80 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Box trailer: top roof plane */}
      <polygon points="8,14 26,6 60,20 42,28" />
      {/* Box trailer: left side wall */}
      <polygon points="8,14 42,28 42,43 8,29" />
      {/* Box trailer: subtle vertical rib lines */}
      <line x1="19" y1="18.5" x2="19" y2="33.5" />
      <line x1="30" y1="23" x2="30" y2="38" />
      {/* Box trailer: front-right corner / bulkhead */}
      <line x1="60" y1="20" x2="60" y2="27" />

      {/* Tractor cab: roof & front nose facing bottom-right */}
      <polygon points="44,27 57,21 69,26 56,32" />
      {/* Cab left side */}
      <polygon points="44,27 56,32 56,47 44,42" />
      {/* Cab side window */}
      <polygon points="47,30.5 53.5,33.2 53.5,38 47,35.3" />
      {/* Cab front face */}
      <polygon points="56,32 69,26 72,35 72,41 56,47" />
      {/* Cab windshield */}
      <polygon points="58,33 67.5,28.8 69.2,34.5 58,39.2" />
      {/* Cab front grille lines */}
      <line x1="60" y1="41.5" x2="68.5" y2="38" />
      <line x1="60" y1="43.8" x2="68.5" y2="40.3" />

      {/* Trailer chassis & wheels */}
      <circle cx="15" cy="34.5" r="3" />
      <circle cx="22.5" cy="37.6" r="3" />
      <circle cx="36" cy="43" r="3.2" />
      <circle cx="51" cy="47.5" r="3.2" />
    </svg>
  );
}

/**
 * Isometric 3D wireframe warehouse icon matching the Transcargo reference.
 */
export function TranscargoWarehouseIcon({ size = 56, className = '', ...props }) {
  const height = Math.round((size * 56) / 80);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 80 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Roof left slope */}
      <polygon points="10,22 36,8 60,18 34,32" />
      {/* Left side wall */}
      <polygon points="10,22 34,32 34,48 10,38" />
      {/* Horizontal cladding lines on left wall */}
      <line x1="10" y1="27.5" x2="34" y2="37.5" />
      <line x1="10" y1="32.8" x2="34" y2="42.8" />

      {/* Front-right gable wall */}
      <polygon points="34,32 52,14.5 70,22 70,38 34,48" />
      {/* Roof ridge back edge */}
      <line x1="36" y1="8" x2="52" y2="14.5" />
      {/* Right eave overhang */}
      <line x1="60" y1="18" x2="70" y2="22" />

      {/* Two loading bay doors on front-right gable face */}
      <polygon points="39,35.5 49,32.7 49,43.8 39,46.6" />
      <line x1="39" y1="39.2" x2="49" y2="36.4" />
      <line x1="39" y1="42.8" x2="49" y2="40" />

      <polygon points="54,31.3 64,28.5 64,39.6 54,42.4" />
      <line x1="54" y1="35" x2="64" y2="32.2" />
      <line x1="54" y1="38.6" x2="64" y2="35.8" />
    </svg>
  );
}
