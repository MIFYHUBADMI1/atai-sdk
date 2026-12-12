import { useEffect, useState } from "react";
import { Effects, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { Particles } from "./particles";
import { VignetteShader } from "./shaders/vignetteShader";

// Fixed defaults mirror the previous Leva controls. Keeping them static avoids
// mounting the Leva store/panel and re-rendering the canvas on control changes.
const PARTICLE_SETTINGS = {
  speed: 1.0,
  noiseScale: 0.6,
  noiseIntensity: 0.52,
  timeScale: 1,
  focus: 3.8,
  aperture: 1.79,
  pointSize: 10.0,
  opacity: 0.8,
  planeScale: 10.0,
  size: 512,
  vignetteDarkness: 1.5,
  vignetteOffset: 0.4,
  useManualTime: false,
  manualTime: 0,
} as const;

// The field drifts slowly, so 30 fps is visually indistinguishable from 60 fps
// while halving continuous GPU work. Invalidate on a timer instead of running
// the render loop flat out.
function FrameLimiter({ fps = 30 }: { fps?: number }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const interval = 1000 / fps;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (now - last >= interval) {
        last = now;
        invalidate();
      }
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [invalidate, fps]);

  return null;
}

export const GL = ({ hovering }: { hovering: boolean }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [maxDpr, setMaxDpr] = useState(1.5);
  const {
    speed,
    focus,
    aperture,
    size,
    noiseScale,
    noiseIntensity,
    timeScale,
    pointSize,
    opacity,
    planeScale,
    vignetteDarkness,
    vignetteOffset,
    useManualTime,
    manualTime,
  } = PARTICLE_SETTINGS;

  return (
    <div id="webgl" aria-hidden="true">
      <Canvas
        dpr={[1, maxDpr]}
        frameloop="demand"
        resize={{ scroll: false }}
        gl={{
          antialias: false,
          alpha: false,
          stencil: false,
          powerPreference: "high-performance",
        }}
        camera={{
          position: [
            1.2629783123314589, 2.664606471394044, -1.8178993743288914,
          ],
          fov: 50,
          near: 0.01,
          far: 300,
        }}
      >
        <FrameLimiter fps={reducedMotion ? 1 : 30} />
        <PerformanceMonitor
          bounds={() => [20, 45]}
          onDecline={() => setMaxDpr(1)}
          onFallback={() => setMaxDpr(1)}
          flipflops={2}
        />
        <color attach="background" args={["#000"]} />
        <Particles
          speed={speed}
          aperture={aperture}
          focus={focus}
          size={size}
          noiseScale={noiseScale}
          noiseIntensity={noiseIntensity}
          timeScale={timeScale}
          pointSize={pointSize}
          opacity={opacity}
          planeScale={planeScale}
          useManualTime={useManualTime}
          manualTime={manualTime}
          introspect={hovering}
        />
        <Effects multisamping={0} disableGamma>
          <shaderPass
            args={[VignetteShader]}
            uniforms-darkness-value={vignetteDarkness}
            uniforms-offset-value={vignetteOffset}
          />
        </Effects>
      </Canvas>
    </div>
  );
};
