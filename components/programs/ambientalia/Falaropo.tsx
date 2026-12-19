"use client";

import { useId } from "react";

interface FalaropoProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

const OUTLINE =
  "M62 268C68 254 78 244 92 240C104 236 116 234 126 230C132 232 136 234 140 236C128 215 120 195 118 176C122 120 138 70 152 44L161 38C176 80 196 150 214 205C222 222 228 230 234 238C270 254 310 270 344 282L349 286C320 292 290 298 262 300C220 303 180 304 150 300C128 297 112 294 100 289C88 282 76 275 62 268Z";

const BELLY =
  "M118 250C170 258 230 268 290 276C320 280 336 284 344 290C320 298 280 304 240 304C190 304 148 294 128 276Z";

const BILL = "M100 258 3 261.8 100 266.2Z";

const BODY = "#5b3421";
const CREAM = "#f6f1e2";
const DARK = "#2a1a12";

export default function Falaropo({ size = 64, className, style }: FalaropoProps) {
  const clipId = useId();
  return (
    <svg
      viewBox="0 20 380 310"
      width={size}
      height={(size * 310) / 380}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={OUTLINE} />
        </clipPath>
      </defs>
      <path d={BILL} fill={DARK} />
      <g clipPath={`url(#${clipId})`}>
        <path d={OUTLINE} fill={BODY} />
        <path d={BELLY} fill={CREAM} />
      </g>
      <path d="M250 300 200 318" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
      <path d="M262 303 212 322" stroke={DARK} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}
