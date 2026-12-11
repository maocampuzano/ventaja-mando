import React from "react";
import { Composition } from "remotion";
import { GUIONES } from "./guiones";
import { FPS, VideoGuia, framesTotales } from "./Video";

export const RemotionRoot: React.FC = () => (
  <>
    {GUIONES.map((g) => (
      <Composition key={g.id} id={g.id} component={VideoGuia} defaultProps={{ g }}
        durationInFrames={framesTotales(g)} fps={FPS}
        width={g.formato === "vertical" ? 1080 : 1920} height={g.formato === "vertical" ? 1920 : 1080} />
    ))}
  </>
);
