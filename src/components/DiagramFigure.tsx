type DiagramFigureProps = {
  title: string;
  caption: string;
  // SEO için entity dolu alt metin
  alt: string;
  // Basit SVG label'ları (opsiyonel)
  nodes?: string[];
};

export default function DiagramFigure({ title, caption, alt, nodes = [] }: DiagramFigureProps) {
  const width = 1200;
  const height = 520;

  const defaultNodes = nodes.length
    ? nodes
    : [
        "Acquisition (RF/IP)",
        "Time Alignment (GPS/NTP/PTP)",
        "Recording Pipeline",
        "Storage & Retention",
        "Integrity Validation",
        "Export & Verification",
      ];

  const boxW = 210;
  const boxH = 72;
  const startX = 60;
  const startY = 170;
  const gap = 30;

  return (
    <figure className="mt-10">
      <figcaption className="text-sm opacity-80 mb-3">
        <span className="font-semibold">{title}</span>
        {" — "}
        <span>{caption}</span>
      </figcaption>

      <div className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={alt}
          className="w-full h-auto"
        >
          <rect x="0" y="0" width={width} height={height} fill="transparent" />

          {/* Title */}
          <text x="60" y="80" fontSize="28" fontFamily="system-ui" fill="currentColor">
            {title}
          </text>
          <text x="60" y="112" fontSize="16" fontFamily="system-ui" fill="currentColor" opacity="0.75">
            {alt}
          </text>

          {/* Boxes */}
          {defaultNodes.map((label, i) => {
            const x = startX + i * (boxW + gap);
            const y = startY;
            const rx = 18;

            return (
              <g key={label}>
                <rect
                  x={x}
                  y={y}
                  width={boxW}
                  height={boxH}
                  rx={rx}
                  ry={rx}
                  fill="transparent"
                  stroke="currentColor"
                  opacity="0.65"
                />
                <text
                  x={x + 16}
                  y={y + 30}
                  fontSize="14"
                  fontFamily="system-ui"
                  fill="currentColor"
                  opacity="0.9"
                >
                  {label.length > 26 ? label.slice(0, 26) + "…" : label}
                </text>

                {/* Arrow */}
                {i < defaultNodes.length - 1 ? (
                  <g opacity="0.6">
                    <line
                      x1={x + boxW}
                      y1={y + boxH / 2}
                      x2={x + boxW + gap}
                      y2={y + boxH / 2}
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <polygon
                      points={`${x + boxW + gap},${y + boxH / 2} ${x + boxW + gap - 10},${y + boxH / 2 - 6} ${x + boxW + gap - 10},${y + boxH / 2 + 6}`}
                      fill="currentColor"
                    />
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="text-xs opacity-70 mt-2">
        Figure: {caption}
      </div>
    </figure>
  );
}
