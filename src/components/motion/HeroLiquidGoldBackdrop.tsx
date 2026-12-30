import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BackdropVariant,
  LUMINOUS_SPARKS,
  getBackdropContainerClasses,
} from './goldBackdropConfig';

interface HeroLiquidGoldBackdropProps {
  variant?: BackdropVariant;
}

/**
 * Subtle, restrained liquid-gold silk ribbon accent shared across the homepage
 * and every workspace page. Adds just a refined trace of warm gold along the outer
 * edges and horizon while keeping the obsidian (#080807) / ivory (#FCFCFA) canvas calm.
 */
export function HeroLiquidGoldBackdrop({ variant = 'hero' }: HeroLiquidGoldBackdropProps) {
  const reducedMotion = useReducedMotion();
  const isWorkspace = variant === 'workspace';
  const uid = useId().replace(/:/g, '');

  const ids = {
    topVeil: `taverse-lg-top-veil-${uid}`,
    topRim: `taverse-lg-top-rim-${uid}`,
    topGlowBlur: `taverse-lg-top-blur-${uid}`,
    rightVeil: `taverse-lg-right-veil-${uid}`,
    rightRim: `taverse-lg-right-rim-${uid}`,
    rightBlur: `taverse-lg-right-blur-${uid}`,
    btmVeil: `taverse-lg-btm-veil-${uid}`,
    btmRim1: `taverse-lg-btm-rim-1-${uid}`,
    btmRim2: `taverse-lg-btm-rim-2-${uid}`,
    btmGlowBlur: `taverse-lg-btm-blur-${uid}`,
    arc: `taverse-lg-arc-${uid}`,
    ridgeRim: `taverse-lg-ridge-rim-${uid}`,
  };

  return (
    <div
      data-testid="liquid-gold-backdrop"
      data-variant={variant}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#FCFCFA] dark:bg-[#080807] ${getBackdropContainerClasses(
        variant,
      )}`}
    >
      {/* Gentle outer-corner ambient gold warmth */}
      <div className="absolute -top-36 -left-36 h-[440px] w-[440px] rounded-full bg-[#C89B4B]/[0.06] dark:bg-[#D6AD65]/[0.07] blur-[125px]" />
      <div className="absolute -bottom-36 -right-12 h-[440px] w-[540px] rounded-full bg-[#B88432]/[0.06] dark:bg-[#C5A46D]/[0.075] blur-[130px]" />

      {/* Upper-left restrained silk wave sweeping softly near the top margin */}
      <div
        className={`absolute -top-6 -left-[12%] w-[124%] h-[36vh] min-h-[210px] max-h-[340px] ${
          reducedMotion ? '' : 'taverse-silk-drift-a'
        }`}
      >
        <svg
          viewBox="0 0 1600 360"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={ids.topVeil} x1="0%" y1="0%" x2="78%" y2="85%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.12" />
              <stop offset="32%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.05" />
              <stop offset="68%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0.015" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={ids.topRim} x1="0%" y1="10%" x2="76%" y2="82%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.62" />
              <stop offset="30%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.44" />
              <stop offset="64%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.2" />
              <stop offset="92%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
            </linearGradient>
            <filter id={ids.topGlowBlur} x="-10%" y="-30%" width="120%" height="160%">
              <feGaussianBlur stdDeviation="5.5" />
            </filter>
          </defs>

          <path
            d="M-40 18 C 165 102, 295 178, 520 132 C 725 88, 865 172, 1180 152 L 1180 186 C 865 204, 705 122, 505 166 C 280 216, 135 144, -40 62 Z"
            fill={`url(#${ids.topVeil})`}
          />
          <path
            d="M-40 30 C 160 116, 290 190, 515 142 C 720 96, 860 180, 1165 160"
            stroke={`url(#${ids.topRim})`}
            strokeWidth="8"
            filter={`url(#${ids.topGlowBlur})`}
            className="opacity-28 dark:opacity-50"
          />
          <path
            d="M-40 30 C 160 116, 290 190, 515 142 C 720 96, 860 180, 1165 160"
            stroke={`url(#${ids.topRim})`}
            strokeWidth="1.35"
            className="opacity-55 dark:opacity-78"
          />
          <path
            d="M-40 62 C 178 150, 342 198, 560 150 C 745 108, 905 140, 1110 120"
            stroke={`url(#${ids.topRim})`}
            strokeWidth="0.75"
            className="opacity-32 dark:opacity-48"
          />
        </svg>
      </div>

      {/* Right outer-edge delicate silk wisp */}
      <div
        className={`hidden md:block absolute top-[20%] -right-[8%] w-[44%] h-[54vh] ${
          reducedMotion ? '' : 'taverse-silk-drift-b'
        }`}
      >
        <svg
          viewBox="0 0 700 560"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={ids.rightVeil} x1="100%" y1="25%" x2="10%" y2="85%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.11" />
              <stop offset="50%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.045" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={ids.rightRim} x1="100%" y1="30%" x2="10%" y2="76%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.54" />
              <stop offset="40%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.34" />
              <stop offset="78%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
            </linearGradient>
            <filter id={ids.rightBlur} x="-15%" y="-25%" width="130%" height="150%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <path
            d="M720 130 C 580 210, 505 290, 370 335 C 255 375, 165 415, 75 470 L 95 492 C 188 438, 280 398, 398 358 C 535 312, 610 232, 720 156 Z"
            fill={`url(#${ids.rightVeil})`}
          />
          <path
            d="M720 130 C 580 210, 505 290, 370 335 C 255 375, 165 415, 75 470"
            stroke={`url(#${ids.rightRim})`}
            strokeWidth="7"
            filter={`url(#${ids.rightBlur})`}
            className="opacity-22 dark:opacity-44"
          />
          <path
            d="M720 130 C 580 210, 505 290, 370 335 C 255 375, 165 415, 75 470"
            stroke={`url(#${ids.rightRim})`}
            strokeWidth="1.2"
            className="opacity-48 dark:opacity-68"
          />
        </svg>
      </div>

      {/* Lower horizon understated liquid-gold silk ribbon */}
      <div
        className={`absolute bottom-0 -left-[12%] w-[124%] h-[32vh] min-h-[180px] max-h-[300px] ${
          reducedMotion ? '' : 'taverse-silk-drift-b'
        }`}
      >
        <svg
          viewBox="0 0 1600 320"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={ids.btmVeil} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.1" />
              <stop offset="30%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0.035" />
              <stop offset="60%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.075" />
              <stop offset="86%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.07" />
            </linearGradient>
            <linearGradient id={ids.btmRim1} x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.48" />
              <stop offset="25%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.24" />
              <stop offset="52%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.58" />
              <stop offset="78%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.42" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.62" />
            </linearGradient>
            <linearGradient id={ids.btmRim2} x1="100%" y1="50%" x2="0%" y2="50%">
              <stop offset="0%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.38" />
              <stop offset="38%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.2" />
              <stop offset="72%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.32" />
            </linearGradient>
            <filter id={ids.btmGlowBlur} x="-8%" y="-30%" width="116%" height="160%">
              <feGaussianBlur stdDeviation="5.5" />
            </filter>
          </defs>

          <path
            d="M-40 164 C 185 236, 395 244, 655 178 C 890 122, 1085 224, 1325 180 C 1460 154, 1550 116, 1650 86 L 1650 320 L -40 320 Z"
            fill={`url(#${ids.btmVeil})`}
          />
          <path
            d="M-40 164 C 185 236, 395 244, 655 178 C 890 122, 1085 224, 1325 180 C 1460 154, 1550 116, 1650 86"
            stroke={`url(#${ids.btmRim1})`}
            strokeWidth="9.5"
            filter={`url(#${ids.btmGlowBlur})`}
            className="opacity-28 dark:opacity-52"
          />
          <path
            d="M-40 164 C 185 236, 395 244, 655 178 C 890 122, 1085 224, 1325 180 C 1460 154, 1550 116, 1650 86"
            stroke={`url(#${ids.btmRim1})`}
            strokeWidth="1.45"
            className="opacity-58 dark:opacity-82"
          />
          <path
            d="M-40 210 C 215 278, 445 224, 710 214 C 945 204, 1155 262, 1405 212 C 1510 190, 1580 162, 1650 140"
            stroke={`url(#${ids.btmRim2})`}
            strokeWidth="0.95"
            className="opacity-40 dark:opacity-58"
          />
        </svg>
      </div>

      {!isWorkspace && (
        <>
          {/* Upper-right subtle dotted flight arc + delicate aircraft */}
          <div className="hidden lg:block absolute top-[8%] right-[11%] w-[44%] h-[28vh] min-h-[180px] opacity-60 dark:opacity-80">
            <svg viewBox="0 0 640 240" fill="none" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id={ids.arc} x1="0%" y1="100%" x2="92%" y2="18%">
                  <stop offset="0%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
                  <stop offset="30%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.18" />
                  <stop offset="72%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <ellipse
                cx="260"
                cy="255"
                rx="320"
                ry="190"
                stroke="var(--taverse-gold-rim-mid)"
                strokeOpacity="0.09"
                strokeWidth="0.7"
              />
              <path
                d="M65 205 C 185 110, 325 66, 470 54"
                stroke={`url(#${ids.arc})`}
                strokeWidth="1.1"
                strokeDasharray="3 5"
                strokeLinecap="round"
              />
              <g
                transform="translate(474, 52)"
                className={reducedMotion ? '' : 'taverse-plane-float'}
              >
                <circle cx="0" cy="0" r="10" fill="var(--taverse-gold-rim-bright)" fillOpacity="0.1" />
                <path
                  d="M9 0 L2 -1.8 L-3.8 -7.8 L-5.6 -7.4 L-2.6 -1.5 L-7.6 -0.8 L-9.6 -3.2 L-10.8 -2.8 L-9.5 0 L-10.8 2.8 L-9.6 3.2 L-7.6 0.8 L-2.6 1.5 L-5.6 7.4 L-3.8 7.8 L2 1.8 Z"
                  fill="var(--taverse-gold-rim-peak)"
                  fillOpacity="0.7"
                />
              </g>
            </svg>
          </div>

          {/* Upper-right low-opacity geometric compass rose */}
          <div
            className={`hidden md:block absolute top-[21%] right-[3.5%] w-[96px] h-[96px] opacity-[0.16] dark:opacity-[0.26] ${
              reducedMotion ? '' : 'taverse-compass-sway'
            }`}
          >
            <svg viewBox="0 0 120 120" fill="none" className="h-full w-full">
              <circle cx="60" cy="60" r="42" stroke="var(--taverse-gold-rim-mid)" strokeWidth="0.7" strokeOpacity="0.55" />
              <circle cx="60" cy="60" r="28" stroke="var(--taverse-gold-rim-mid)" strokeWidth="0.5" strokeOpacity="0.4" strokeDasharray="2 3" />
              <path
                d="M60 16 L64.2 55.8 L104 60 L64.2 64.2 L60 104 L55.8 64.2 L16 60 L55.8 55.8 Z"
                fill="var(--taverse-gold-rim-bright)"
                fillOpacity="0.45"
              />
              <path
                d="M60 36 L62.5 57.5 L84 60 L62.5 62.5 L60 84 L57.5 62.5 L36 60 L57.5 57.5 Z"
                stroke="var(--taverse-gold-rim-peak)"
                strokeWidth="0.6"
                strokeOpacity="0.65"
                transform="rotate(45 60 60)"
              />
              <circle cx="60" cy="60" r="2" fill="var(--taverse-gold-rim-peak)" fillOpacity="0.7" />
              <text x="60" y="10" textAnchor="middle" fontSize="9" fill="var(--taverse-gold-rim-mid)" className="font-serif" fillOpacity="0.8">N</text>
              <text x="60" y="117" textAnchor="middle" fontSize="9" fill="var(--taverse-gold-rim-mid)" className="font-serif" fillOpacity="0.7">S</text>
              <text x="114" y="63" textAnchor="middle" fontSize="9" fill="var(--taverse-gold-rim-mid)" className="font-serif" fillOpacity="0.7">E</text>
              <text x="6" y="63" textAnchor="middle" fontSize="9" fill="var(--taverse-gold-rim-mid)" className="font-serif" fillOpacity="0.7">W</text>
            </svg>
          </div>

          {/* Bottom-right distant mountain ridge silhouette */}
          <div className="hidden sm:block absolute bottom-0 right-0 w-[58%] max-w-[820px] h-[22vh] min-h-[130px] max-h-[220px]">
            <svg
              viewBox="0 0 820 240"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id={ids.ridgeRim} x1="15%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--taverse-gold-rim-deep)" stopOpacity="0" />
                  <stop offset="52%" stopColor="var(--taverse-gold-rim-mid)" stopOpacity="0.18" />
                  <stop offset="88%" stopColor="var(--taverse-gold-rim-peak)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--taverse-gold-rim-bright)" stopOpacity="0.14" />
                </linearGradient>
              </defs>
              <path
                d="M120 240 L260 182 L355 196 L485 130 L580 162 L695 82 L775 118 L820 96 L820 240 Z"
                className="fill-[#EDE9E0]/55 dark:fill-[#110F0B]/70"
              />
              <path
                d="M260 182 L355 196 L485 130 L580 162 L695 82 L775 118 L820 96"
                stroke={`url(#${ids.ridgeRim})`}
                strokeWidth="1"
                className="opacity-50 dark:opacity-80"
              />
              <path
                d="M340 240 L460 198 L545 208 L655 148 L742 174 L820 126 L820 240 Z"
                className="fill-[#E4DFD4]/50 dark:fill-[#090807]/88"
              />
            </svg>
          </div>
        </>
      )}

      {/* Subtle gold dust sparks tucked near outer silk edges */}
      <div className="absolute inset-0">
        {LUMINOUS_SPARKS.map((spark) => {
          const baseClasses = `absolute rounded-full ${
            spark.desktopOnly ? 'hidden md:block' : 'block'
          }`;
          const sharedStyle: React.CSSProperties = {
            top: spark.top,
            left: spark.left,
            width: `${spark.size}px`,
            height: `${spark.size}px`,
            backgroundColor: 'var(--taverse-gold-spark-core)',
            boxShadow: `0 0 ${spark.haloBlur}px 1px var(--taverse-gold-spark-glow)`,
          };

          if (reducedMotion) {
            return (
              <span
                key={spark.id}
                style={{ ...sharedStyle, opacity: spark.peakOpacity * 0.7 }}
                className={baseClasses}
              />
            );
          }

          return (
            <motion.span
              key={spark.id}
              style={sharedStyle}
              animate={{
                y: [0, -9, 0],
                opacity: [spark.peakOpacity * 0.3, spark.peakOpacity, spark.peakOpacity * 0.3],
              }}
              transition={{
                duration: spark.dur,
                delay: spark.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={baseClasses}
            />
          );
        })}
      </div>
    </div>
  );
}
