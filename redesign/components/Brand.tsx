import type { CSSProperties } from "react";
import { worlds, type Domain } from "@/data/domains";
export function Mark() {
  return (
    <svg
      viewBox="0 0 40 34"
      width="39"
      height="34"
      fill="none"
      aria-hidden="true"
    >
      <path fill="#2454FF" d="M0 31 17.5 2 23 11 11 31z" />
      <path fill="#7147EC" d="m22 9 16 22H27L17.3 16z" />
      <path fill="#132ADC" d="m17.5 2 6.2 10-5.7 7.3-4.5-9z" />
    </svg>
  );
}
export function Dots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={"dots " + className}>
      {worlds.map((w) => (
        <i key={w.id} style={{ "--ink": w.color } as CSSProperties} />
      ))}
    </span>
  );
}
export function DomainIcon({ id }: { id: Domain }) {
  return (
    <svg
      width="54"
      height="42"
      viewBox="0 0 58 45"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "graphic-design" ? (
        <>
          <path d="M4 36C4 18 14 7 29 7s25 11 25 29M5 7h48M29 13 20 31l6 6v4h7v-4l5-6-9-18Zm0 4v13" />
          {[3, 27, 51].map((x) => (
            <rect key={x} x={x} y="5" width="4" height="4" fill="white" />
          ))}
          <rect x="2" y="34" width="4" height="4" />
          <rect x="52" y="34" width="4" height="4" />
          <circle cx="29" cy="30" r="1.6" />
        </>
      ) : id === "product-design" ? (
        <>
          <path d="m3 14 26-12 26 12-26 13z" />
          <path d="m12 19-9 5 26 13 26-13-9-5" />
          <path d="m12 29-9 5 26 10 26-10-9-5" />
        </>
      ) : (
        <path
          strokeWidth="2.6"
          d="M20 11 5 22l15 11m18-22 15 11-15 11M34 3 24 41"
        />
      )}
    </svg>
  );
}
