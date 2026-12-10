import styles from "./ishrana.module.css";

type FoodKind = "apple" | "carrot" | "pear" | "citrus" | "broccoli";

const dimensions = {
  apple: { width: 48, height: 58, viewBox: "0 0 100 120" },
  carrot: { width: 38, height: 64, viewBox: "0 0 80 135" },
  pear: { width: 44, height: 58, viewBox: "0 0 100 130" },
  citrus: { width: 42, height: 54, viewBox: "0 0 100 120" },
  broccoli: { width: 40, height: 58, viewBox: "0 0 110 130" },
};

function FoodDrawing({ kind }: { kind: FoodKind }) {
  return (
      <g stroke="#52756A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {kind === "apple" && <g transform="translate(-41 -21)">
          <path d="M91 58c-12-14-39-10-42 13-4 25 12 53 28 54 7 1 9-3 14-3s8 4 15 3c16-2 31-30 27-54-4-23-30-27-42-13Z" fill="#F4B08C" />
          <path d="M91 59c-2-10 0-18 5-24" />
          <path d="M94 48c0-15 13-22 26-20-1 14-11 23-26 20Z" fill="#A7C28A" />
          <path d="M62 77c-2 5-1 10 0 14" stroke="#FFF9E8" strokeWidth="4" />
          <path d="M83 92v2m17-2v2m-16 10c4 4 9 4 13 0" strokeWidth="2" />
        </g>}
        {kind === "carrot" && <g transform="translate(-156 -24)">
          <path d="M175 66c-4-13-2-23 4-29 8 8 10 17 7 29" fill="#A7C28A" />
          <path d="M185 66c-1-17 5-28 14-31 4 13 1 24-6 33" fill="#80B6A1" />
          <path d="M193 69c5-14 13-21 23-20-2 12-8 19-19 23" fill="#A7C28A" />
          <path d="M176 69c7-6 20-4 26 2 7 8-5 50-15 66-3 5-6 6-9 0-8-19-10-59-2-68Z" fill="#FFD56A" />
          <path d="m173 83 10 3m16 12-9-2m-17 15 9 2m7 13-7-2" stroke="#B58A43" strokeWidth="2" />
        </g>}
        {kind === "pear" && <>
          <path d="M49 37c-11 0-12 10-17 22-5 13-18 22-17 37 1 17 16 25 34 25s34-8 35-25c1-15-12-24-18-37-5-12-6-22-17-22Z" fill="#CEDC9E" />
          <path d="M49 38c-2-11 0-20 5-27" />
          <path d="M51 28c1-13 12-19 25-16-3 12-12 18-25 16Z" fill="#91B38A" />
          <path d="M28 90c-2 4-2 9 0 13" stroke="#FFF9E8" strokeWidth="4" />
        </>}
        {kind === "citrus" && <>
          <circle cx="50" cy="73" r="34" fill="#FFD56A" />
          <path d="M50 39c0-11 3-19 8-26" />
          <path d="M53 30c2-14 16-21 29-16-4 13-15 19-29 16Z" fill="#A7C28A" />
          <path d="M27 64c-3 6-3 13 0 19" stroke="#FFF9E8" strokeWidth="4" />
          <path d="m62 85 1 1m-14 5 1 1m18-19 1 1" stroke="#B58A43" strokeWidth="2" />
        </>}
        {kind === "broccoli" && <>
          <path d="M45 63h22l5 50H38l7-50Z" fill="#CEDC9E" />
          <path d="M55 77v26m0-13 12-13m-12 7L43 73" stroke="#88A783" strokeWidth="2" />
          <path d="M24 77C7 76 3 57 15 47c-5-16 9-29 23-24 9-18 34-16 41 3 20-2 30 19 19 33 9 16-5 33-22 29-10 12-30 9-35-4-6 3-12 1-17-7Z" fill="#A7C28A" />
          <path d="M30 43c-5 0-8 4-8 9m27-20c2-6 8-8 13-5" stroke="#FFF9E8" strokeWidth="3" />
        </>}
      </g>
  );
}
const motifs: { kind: FoodKind; x: number; y: number; width: number; angle: number }[] = [
  { kind: "apple", x: 30, y: 34, width: 42, angle: -12 },
  { kind: "carrot", x: 183, y: 15, width: 32, angle: 22 },
  { kind: "citrus", x: 338, y: 42, width: 40, angle: -10 },
  { kind: "broccoli", x: 500, y: 18, width: 38, angle: 12 },
  { kind: "pear", x: 96, y: 153, width: 38, angle: 15 },
  { kind: "broccoli", x: 265, y: 164, width: 36, angle: -16 },
  { kind: "apple", x: 426, y: 144, width: 40, angle: 12 },
  { kind: "carrot", x: 552, y: 168, width: 28, angle: -20 },
  { kind: "citrus", x: 20, y: 292, width: 38, angle: -12 },
  { kind: "carrot", x: 184, y: 286, width: 30, angle: 20 },
  { kind: "pear", x: 342, y: 308, width: 36, angle: -13 },
  { kind: "apple", x: 500, y: 290, width: 38, angle: -14 },
];

export function MenuFoodPattern() {
  return (
    <svg className={styles.menuPattern} width="100%" height="100%" fill="none" aria-hidden="true" focusable="false">
      <defs>
        {(Object.keys(dimensions) as FoodKind[]).map(kind => (
          <symbol key={kind} id={`menu-food-${kind}`} viewBox={dimensions[kind].viewBox}>
            <FoodDrawing kind={kind} />
          </symbol>
        ))}
        <pattern id="menu-food-pattern" width="600" height="420" patternUnits="userSpaceOnUse">
          {motifs.map((motif, index) => {
            const height = motif.width * dimensions[motif.kind].height / dimensions[motif.kind].width;
            return (
              <g key={index} className={styles.menuFloat} style={{ animationDuration: `${12 + index % 5 * 2}s`, animationDelay: `${-index * 1.7}s` }}>
                <use href={`#menu-food-${motif.kind}`} width={motif.width} height={height} transform={`translate(${motif.x} ${motif.y}) rotate(${motif.angle} ${motif.width / 2} ${height / 2})`} />
              </g>
            );
          })}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#menu-food-pattern)" />
    </svg>
  );
}
