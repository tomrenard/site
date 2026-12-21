import Link from "next/link";
import type { CSSProperties } from "react";
import { formatDate, getMergedPrs } from "@/lib/merged-prs";

// 2:1 dimetric projection computed here, so the page ships plain SVG and no script.
const K = 56, OX = 250, OY = 110, W = 1200, H = 670;
type P = [number, number, number];
const iso = (x: number, y: number, z = 0) => [
  Math.round(OX + (x - y) * K),
  Math.round(OY + ((x + y) * K) / 2 - z * K),
];
const pts = (...p: P[]) => p.map((q) => iso(...q).join(",")).join(" ");
const d = (...p: P[]) => "M" + p.map((q) => iso(...q).join(" ")).join("L");

function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  return (
    <>
      <polygon className="t" points={pts([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} />
      <polygon className="l" points={pts([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])} />
      <polygon className="r" points={pts([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])} />
    </>
  );
}

// Rectangle on the plane y (front-left faces).
const faceY = (y: number, x0: number, x1: number, z0: number, z1: number, cls?: string) => (
  <polygon className={cls} points={pts([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1])} />
);

const CX = [1.5, 4.5, 7.5, 10.5, 13.5];
const CY = 1.5;
const TOPS = [1.7, 0.7, 0.9, 1.4, 1.8];
const LABELS = [
  "Task on the board",
  "One pull request",
  "Checks with proof",
  "Review from a fresh context",
  "Production check",
];

const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;
const stations = LABELS.map((label, i) => {
  const [x, y] = iso(CX[i], 1, 2.2);
  return { label, left: pct(x, W), top: pct(y, H) };
});
// The return label hangs just under the middle of the dashed path back to the start.
const [rx, ry] = iso(7, 3.4);
const back = { left: pct(rx, W), top: pct(ry, H) };

function Drawing({ live }: { live: boolean }) {
  const grid =
    Array.from({ length: 5 }, (_, y) => d([0, y, 0], [15, y, 0])).join("") +
    Array.from({ length: 16 }, (_, x) => d([x, 0, 0], [x, 4.4, 0])).join("");
  const post = CX.map((cx, i) => d([cx, 1, TOPS[i]], [cx, 1, 2.2])).join("");
  const [c0, c1, c2, c3, c4] = CX;
  const st = (i: number, children: React.ReactNode) => (
    <g className="ff-st" style={{ "--i": i } as CSSProperties}>
      {box(CX[i] - 0.9, CX[i] + 0.9, 0.6, 2.4, 0, 0.3)}
      {children}
    </g>
  );
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        live
          ? "Drawing of the factory floor: five stations in a row, with a path back from review to the start."
          : "The factory floor, explained on the harness page"
      }
      className={`ff${live ? " ff-live" : ""} block aspect-[1200/670] h-auto w-full`}
    >
      <path className="ff-grid" d={grid} />
      {box(0.6, 14.4, 1.7, 2.3, 0, 0.3)}
      {st(
        0,
        <>
          {box(c0 - 0.7, c0 + 0.7, 0.75, 0.85, 0.3, 1.7)}
          {faceY(0.85, c0 - 0.5, c0 - 0.15, 1.2, 1.5, "t")}
          {faceY(0.85, c0 - 0.05, c0 + 0.25, 0.8, 1.1, "t")}
          {faceY(0.85, c0 + 0.1, c0 + 0.5, 0.45, 0.75, "t")}
        </>,
      )}
      {st(
        1,
        <>
          {box(c1 - 0.6, c1 + 0.6, 0.75, 1.35, 0.3, 0.7)}
          <polygon className="t" points={pts([c1 - 0.3, 0.85, 0.7], [c1 + 0.3, 0.85, 0.7], [c1 + 0.3, 1.25, 0.7], [c1 - 0.3, 1.25, 0.7])} />
        </>,
      )}
      {st(
        2,
        <>
          {box(c2 - 0.6, c2 + 0.6, 0.75, 1.35, 0.3, 0.9)}
          <path d={d([c2 - 0.6, 0.95, 0.9], [c2 + 0.6, 0.95, 0.9]) + d([c2 - 0.6, 1.15, 0.9], [c2 + 0.6, 1.15, 0.9]) + d([c2, 0.75, 0.9], [c2, 1.35, 0.9])} />
        </>,
      )}
      {st(
        3,
        <>
          {box(c3 - 0.55, c3 + 0.55, 0.75, 1.35, 0.3, 1.4)}
          {faceY(1.35, c3 - 0.3, c3 + 0.3, 0.8, 1.15, "t")}
        </>,
      )}
      {st(
        4,
        <>
          {box(c4 - 0.4, c4 + 0.4, 0.75, 1.35, 0.3, 1.8)}
          <path d={[0.7, 1.1, 1.5].map((z) => d([c4 - 0.3, 1.35, z], [c4 + 0.3, 1.35, z])).join("")} />
        </>,
      )}
      {live && <path className="ff-post" d={post} />}
      <g className="ff-st ff-return" style={{ "--i": 3 } as CSSProperties}>
        <path d={d([10.5, 2.4, 0], [10.5, 3.4, 0], [1.5, 3.4, 0], [1.5, 2.4, 0])} />
        <path className="ff-arrow" d={d([1.4, 2.6, 0], [1.5, 2.4, 0], [1.6, 2.6, 0])} />
      </g>
      <g className="ff-card">{box(13.2, 13.8, 1.75, 2.25, 0.3, 0.4)}</g>
    </svg>
  );
}

export function FactoryFloor({ still }: { still?: boolean }) {
  if (still) {
    return (
      <figure className="mt-7 max-w-sm">
        <Link
          href="/harness#the-factory"
          data-cursor="See it"
          className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4"
        >
          <Drawing live={false} />
        </Link>
        <figcaption className="mt-3 text-sm text-mute">One task through the factory</figcaption>
      </figure>
    );
  }
  return (
    <figure className="grid-page pb-12 lg:pb-18">
      <div className="relative col-span-4 lg:col-start-5 lg:col-span-8">
        <Drawing live />
        <ol role="list" className="mt-6 list-decimal pl-4 marker:text-mute text-sm leading-5 md:mt-0 md:list-none md:pl-0">
          {stations.map((s) => (
            <li
              key={s.label}
              style={{ "--x": s.left, "--y": s.top } as CSSProperties}
              className="mt-2 md:absolute md:mt-0 md:left-(--x) md:top-(--y) md:-translate-y-full md:translate-x-1.5 md:whitespace-nowrap md:bg-paper md:px-1"
            >
              {s.label}
            </li>
          ))}
        </ol>
        <p
          style={{ "--x": back.left, "--y": back.top } as CSSProperties}
          className="mt-2 text-sm leading-5 text-mute md:absolute md:mt-0 md:left-(--x) md:top-(--y) md:-translate-x-full md:translate-y-3 md:whitespace-nowrap md:bg-paper md:px-1"
        >
          Repeated findings queue a rule fix
        </p>
      </div>
      <figcaption className="col-span-4 mt-6 text-sm text-mute lg:col-start-1 lg:row-start-1 lg:mt-0">
        One task through the factory, from the board to production.
      </figcaption>
    </figure>
  );
}

export async function MergedPrs() {
  const prs = await getMergedPrs();
  if (prs.length === 0) return null;
  return (
    <div className="grid-page pb-12 lg:pb-18">
      <p className="col-span-4 text-sm text-mute">
        Recently merged in my public repositories, as of {formatDate(new Date())}. Deparly, the project the factory runs on, is private, so its pull requests are not listed.
      </p>
      <ol className="col-span-4 mt-6 divide-y divide-faint border-y border-faint lg:col-start-5 lg:col-span-8 lg:mt-0">
        {prs.map((p) => (
          <li key={p.url} className="py-3 md:grid md:grid-cols-[1fr_auto] md:gap-x-6">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link break-words focus-visible:outline focus-visible:outline-1 focus-visible:outline-ink focus-visible:outline-offset-2"
            >
              {p.title}
            </a>
            <span className="block text-sm text-mute tabular-nums">
              {p.repo}, <time dateTime={p.mergedAt}>{formatDate(p.mergedAt)}</time>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
