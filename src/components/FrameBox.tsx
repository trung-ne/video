import React from "react";
import { Img, useCurrentFrame, useVideoConfig } from "remotion";
import { FrameBoxState } from "../engine/timelineEngine";
import { getPaletteSaturationScale, resolveAssetSrc } from "../engine/assetPaths";
import { getEnterAnimation } from "../animations";

interface Props {
  frameBox: FrameBoxState;
  canvasWidth: number;
  canvasHeight: number;
  staticFile: (path: string) => string;
}

// Hand-drawn TV/monitor frame containing a data image (map, chart).
// Matches the real channel's TV-with-world-map shot (t700s).
export const FrameBox: React.FC<Props> = ({
  frameBox,
  canvasWidth,
  canvasHeight,
  staticFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = getEnterAnimation(frameBox.animation, frame - frameBox.enterFrame, 18, fps);

  const x = frameBox.position.x * canvasWidth;
  const y = frameBox.position.y * canvasHeight;
  const w = frameBox.width * frameBox.scale;
  const h = w * 0.62; // monitor aspect

  // A hex/rgb content = a "screen panel" (no real image) → show the caption
  // large ON the screen. Otherwise it's an image path to display.
  const isColor = frameBox.contentSrc.startsWith("#") || frameBox.contentSrc.startsWith("rgb");
  const src = isColor ? frameBox.contentSrc : staticFile(resolveAssetSrc(frameBox.contentSrc));
  const saturationScale = isColor ? 1 : getPaletteSaturationScale(frameBox.contentSrc);

  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        transform: `translate(${entrance.translateX}px, ${entrance.translateY}px) scale(${entrance.scale})`,
        opacity: entrance.opacity,
        clipPath: entrance.clipPath,
        transformOrigin: "center center",
        zIndex: 11,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* TV body */}
      <div
        style={{
          width: "100%",
          height: h,
          background: "#2B2B2B",
          border: "10px solid #1a1a1a",
          borderRadius: 24,
          padding: 22,
          boxSizing: "border-box",
          boxShadow: "10px 12px 0 rgba(0,0,0,0.25)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            background: isColor ? src : "#FFFFFF",
            borderRadius: 10,
            overflow: "hidden",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isColor ? "6% 8%" : 0,
            boxSizing: "border-box",
          }}
        >
          {isColor ? (
            frameBox.caption && (
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: w * 0.06,
                  fontWeight: 800,
                  textAlign: "center",
                  lineHeight: 1.2,
                  fontFamily: "'Segoe UI', 'Arial Rounded MT Bold', sans-serif",
                  textShadow: "0 2px 10px rgba(0,0,0,0.4)",
                }}
              >
                {frameBox.caption}
              </div>
            )
          ) : (
            <>
              <Img src={src} style={{
                width: "100%", height: "100%", objectFit: frameBox.objectFit, background: "#FFFFFF",
                filter: `saturate(${saturationScale}) contrast(0.98)`,
              }} />
              {/* Real-image caption sits ON the screen as a news-style strip. Below
                  the stand it landed in the subtitle band and was cropped. */}
              {frameBox.caption && (
                <div
                  style={{
                    position: "absolute",
                    left: 0, right: 0, bottom: 0,
                    padding: `${w * 0.014}px ${w * 0.03}px`,
                    background: "rgba(20,20,20,0.78)",
                    color: "#FFFFFF",
                    fontSize: w * 0.036,
                    fontWeight: 800,
                    fontFamily: "'Segoe UI', Arial, sans-serif",
                    textAlign: "center",
                    lineHeight: 1.2,
                  }}
                >
                  {frameBox.caption}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {/* Stand */}
      <div style={{ width: w * 0.18, height: h * 0.16, background: "#1a1a1a" }} />
      <div style={{ width: w * 0.42, height: h * 0.05, background: "#1a1a1a", borderRadius: 6 }} />

      {frameBox.source && (
        <div
          style={{
            marginTop: 8,
            fontSize: w * 0.02,
            fontWeight: 600,
            color: "#5A5A5A",
            fontFamily: "'Segoe UI', Arial, sans-serif",
            textAlign: "center",
          }}
        >
          {frameBox.source}
        </div>
      )}
    </div>
  );
};
