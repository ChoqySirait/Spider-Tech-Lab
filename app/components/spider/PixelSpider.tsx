import React from 'react';

export const SPRITE_W = 22;
export const SPRITE_H = 14;

export type SpiderMood = 'idle' | 'blink' | 'sleep' | 'happy' | 'surprised' | 'dizzy';

export interface PixelSpiderProps {
  mood?: SpiderMood;
  scale?: number;
  pupilsRef?: React.Ref<SVGGElement>;
  noNub?: boolean;
  className?: string;
}

type PixelCoord = readonly [number, number];

const LEGS_LEFT_A: readonly PixelCoord[] = [
  // Leg 1
  [5, 4], [4, 3], [3, 2], [2, 2], [1, 3], [0, 4],
  // Leg 2
  [5, 6], [4, 5], [3, 5], [2, 6], [1, 7], [1, 8],
  // Leg 3
  [5, 8], [4, 8], [3, 9], [2, 10], [2, 11],
  // Leg 4
  [6, 10], [5, 11], [4, 12], [4, 13],
];

const LEGS_LEFT_B: readonly PixelCoord[] = [
  // Leg 1
  [5, 4], [4, 3], [3, 3], [2, 3], [1, 4], [1, 5],
  // Leg 2
  [5, 6], [4, 6], [3, 6], [2, 7], [1, 8], [1, 9],
  // Leg 3
  [5, 8], [4, 9], [3, 10], [3, 11], [3, 12],
  // Leg 4
  [6, 10], [6, 11], [5, 12], [5, 13],
];

function mirrorLegs(coords: readonly PixelCoord[]): readonly PixelCoord[] {
  const mirrored: PixelCoord[] = [];
  for (const [x, y] of coords) {
    mirrored.push([x, y]);
    mirrored.push([SPRITE_W - 1 - x, y]);
  }
  return mirrored;
}

const LEGS_FRAME_A = mirrorLegs(LEGS_LEFT_A);
const LEGS_FRAME_B = mirrorLegs(LEGS_LEFT_B);

const HAPPY_EYE_PIXELS: readonly PixelCoord[] = [
  [7, 6], [8, 5], [9, 6],
  [12, 6], [13, 5], [14, 6],
];

const DIZZY_EYE_PIXELS: readonly PixelCoord[] = [
  [7, 4], [9, 4], [8, 5], [7, 6], [9, 6],
  [12, 4], [14, 4], [13, 5], [12, 6], [14, 6],
];

export default function PixelSpider({
  mood = 'idle',
  scale = 3,
  pupilsRef,
  noNub = false,
  className = '',
}: PixelSpiderProps) {
  return (
    <svg
      width={SPRITE_W * scale}
      height={SPRITE_H * scale}
      viewBox={`0 0 ${SPRITE_W} ${SPRITE_H}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`spx-svg ${className}`.trim()}
    >
      {/* Legs Frame A */}
      <g className="spx-legs spx-legs-a">
        {LEGS_FRAME_A.map(([x, y], i) => (
          <rect key={`la-${i}`} x={x} y={y} width={1} height={1} className="spx-leg" />
        ))}
      </g>

      {/* Legs Frame B */}
      <g className="spx-legs spx-legs-b">
        {LEGS_FRAME_B.map(([x, y], i) => (
          <rect key={`lb-${i}`} x={x} y={y} width={1} height={1} className="spx-leg" />
        ))}
      </g>

      {/* Thread attachment nub */}
      {!noNub && <rect x={10} y={0} width={2} height={2} className="spx-body" />}

      {/* Body */}
      <rect x={7} y={2} width={8} height={1} className="spx-body" />
      <rect x={6} y={3} width={10} height={7} className="spx-body" />
      <rect x={7} y={10} width={8} height={1} className="spx-body" />

      {/* Edge-only shading */}
      <rect x={7} y={10} width={8} height={1} className="spx-shade" />
      <rect x={6} y={8} width={1} height={2} className="spx-shade" />
      <rect x={15} y={8} width={1} height={2} className="spx-shade" />

      {/* Eyes by mood */}
      {mood === 'idle' && (
        <>
          {/* Left angled lens */}
          <rect x={7} y={5} width={3} height={2} className="spx-eye" />
          <rect x={7} y={4} width={1} height={1} className="spx-eye" />
          {/* Right angled lens */}
          <rect x={12} y={5} width={3} height={2} className="spx-eye" />
          <rect x={14} y={4} width={1} height={1} className="spx-eye" />
          {/* Pupils */}
          <g ref={pupilsRef} className="spx-pupils">
            <rect x={8} y={5} width={1} height={1} className="spx-pupil" />
            <rect x={13} y={5} width={1} height={1} className="spx-pupil" />
          </g>
        </>
      )}

      {(mood === 'blink' || mood === 'sleep') && (
        <>
          <rect x={7} y={6} width={3} height={1} className="spx-eye" />
          <rect x={12} y={6} width={3} height={1} className="spx-eye" />
        </>
      )}

      {mood === 'happy' && (
        <>
          {HAPPY_EYE_PIXELS.map(([x, y], i) => (
            <rect key={`he-${i}`} x={x} y={y} width={1} height={1} className="spx-eye" />
          ))}
        </>
      )}

      {mood === 'surprised' && (
        <>
          <rect x={7} y={4} width={3} height={3} className="spx-eye" />
          <rect x={12} y={4} width={3} height={3} className="spx-eye" />
          <g ref={pupilsRef} className="spx-pupils">
            <rect x={8} y={5} width={1} height={1} className="spx-pupil" />
            <rect x={13} y={5} width={1} height={1} className="spx-pupil" />
          </g>
        </>
      )}

      {mood === 'dizzy' && (
        <>
          {DIZZY_EYE_PIXELS.map(([x, y], i) => (
            <rect key={`de-${i}`} x={x} y={y} width={1} height={1} className="spx-eye" />
          ))}
        </>
      )}
    </svg>
  );
}
