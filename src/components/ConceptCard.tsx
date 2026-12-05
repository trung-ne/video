import React from "react";
import { Img, useCurrentFrame, useVideoConfig } from "remotion";
import { CardState } from "../engine/timelineEngine";
import { getContentScale, resolveAssetSrc } from "../engine/assetPaths";
import { fitTextToBox } from "../engine/textLayout";
import { clampEntranceProgress } from "../animations";
import { getEnterAnimation } from "../animations";

interface Props {
  card: CardState;
  canvasWidth: number;
  canvasHeight: number;
  staticFile: (path: string) => string;
}

export const ConceptCard: React.FC<Props> = ({
  card,
  canvasWidth,
  canvasHeight,
  staticFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = getEnterAnimation(card.animation, frame - card.enterFrame, 18, fps);

  const x = card.position.x * canvasWidth;
  const y = card.position.y * canvasHeight;
  const w = card.width * card.scale;
  const h = card.height * card.scale;
  const iconPath = card.iconSrc ? resolveAssetSrc(card.iconSrc) : "";
  const iconScale = card.iconSrc ? Math.min(1.28, getContentScale(card.iconSrc)) : 1;
  const labelFit = card.label
    ? fitTextToBox(card.label, Math.min(52, w * 0.1), 24, w - 44,
        h * (card.iconSrc ? 0.30 : 0.72), card.iconSrc ? 3 : 5)
    : undefined;

  const motion: React.CSSProperties = {
    position: "absolute",
    left: x - w / 2,
    top: y - h / 2,
    width: w,
    height: h,
    transform: `translate(${entrance.translateX}px, ${entrance.translateY}px) scale(${entrance.scale})`,
    opacity: entrance.opacity,
    clipPath: entrance.clipPath,
    transformOrigin: "center center",
    zIndex: 10,
  };

  // Reference look: the icon itself sits on the canvas with a short dark label
  // under it — no bordered panel, no coloured fill. Without an icon the label
  // becomes a large hand-lettered word.
  if (card.variant === "icon") {
    const iconBox = card.label ? h * 0.64 : h;
    const iconFit = card.label
      ? fitTextToBox(card.label, Math.min(60, w * 0.12), 26, w, h * 0.34, 2)
      : undefined;
    const wordFit = !card.iconSrc && card.label
      ? fitTextToBox(card.label, Math.min(84, w * 0.13), 32, w, h, 4)
      : undefined;
    const fit = wordFit ?? iconFit;
    const color = card.labelColor ?? "#2A2A2A";
    const onDark = card.labelColor === "#FFFFFF";
    return (
      <div style={{ ...motion, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        {card.iconSrc && (
          <div style={{ width: w, height: iconBox, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img
              src={staticFile(iconPath)}
              style={{
                width: "100%", height: "100%", objectFit: "contain",
                transform: `scale(${iconScale})`,
                filter: onDark ? "drop-shadow(0 6px 14px rgba(0,0,0,0.45))" : undefined,
              }}
            />
          </div>
        )}
        {card.label && fit && (
          <div
            style={{
              fontSize: fit.fontSize,
              fontWeight: 800,
              color,
              // Same face fitTextToBox's glyph metrics are tuned for; a wider
              // handwriting font would overflow the computed fit.
              fontFamily: "'Segoe UI', Arial, sans-serif",
              textAlign: "center",
              lineHeight: 1.15,
              textShadow: onDark ? "0 2px 8px rgba(0,0,0,0.75)" : undefined,
            }}
          >
            {fit.lines.map((line, index) => (
              <React.Fragment key={line + index}>{index > 0 && <br />}{line}</React.Fragment>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        transform: `translate(${entrance.translateX}px, ${entrance.translateY}px) scale(${entrance.scale})`,
        opacity: entrance.opacity,
        clipPath: entrance.clipPath,
        transformOrigin: "center center",
        zIndex: 10,
      }}
    >
      {/* Card border (dark gray, hand-drawn feel) */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 20,
          background: "#3A3A3A",
          border: "4px solid #1a1a1a",
          padding: 8,
          boxSizing: "border-box",
          boxShadow: "6px 6px 0px #1a1a1a",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Colored inner area */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 14,
            background: card.background,
            display: "flex",
            flexDirection: "column",
            alignItems: card.iconSrc && !card.label ? "flex-start" : "center",
            justifyContent: "center",
            gap: 8,
            paddingLeft: card.iconSrc && !card.label ? 54 : 0,
            boxSizing: "border-box",
          }}
        >
          {/* Icon */}
          {card.iconSrc && (
            <div style={{
              width: h * (card.label ? 0.45 : 0.36),
              height: h * (card.label ? 0.45 : 0.36),
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <Img
                src={staticFile(iconPath)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  transform: `scale(${iconScale})`,
                }}
              />
            </div>
          )}
          {/* Label */}
          {card.label && (
            <div
              style={{
                fontSize: labelFit?.fontSize ?? w * 0.1,
                fontWeight: 800,
                color: "white",
                fontFamily: "'Segoe UI', Arial, sans-serif",
                textShadow: "2px 2px 0 rgba(0,0,0,0.3)",
                textAlign: "center",
                padding: "0 10px",
                letterSpacing: 0.3,
                lineHeight: 1.18,
                overflow: "hidden",
              }}
            >
              {labelFit?.lines.map((line, index) => (
                <React.Fragment key={line + index}>{index > 0 && <br />}{line}</React.Fragment>
              )) ?? card.label}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
