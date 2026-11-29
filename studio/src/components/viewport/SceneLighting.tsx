import { useModelStore } from "@/store/modelStore";
import { HDR_ENVIRONMENT_OPTIONS } from "@/lib/viewport-lighting";
import { useViewportThemeColors } from "@/hooks/useViewportThemeColors";

function ShadowDirectionalLight({ intensity, color }: { intensity: number; color: string }) {
  const showShadows = useModelStore((s) => s.showShadows);
  return (
    <directionalLight
      position={[6, 10, 6]}
      intensity={intensity}
      color={color}
      castShadow={showShadows}
      shadow-mapSize={[2048, 2048]}
      shadow-camera-far={40}
      shadow-camera-left={-12}
      shadow-camera-right={12}
      shadow-camera-top={12}
      shadow-camera-bottom={-12}
      shadow-bias={-0.0001}
      shadow-normalBias={0.04}
    />
  );
}

/** Flat, studio, and environment lighting for the viewport. */
export function SceneLighting() {
  const lightingMode = useModelStore((s) => s.lightingMode);
  const showShadows = useModelStore((s) => s.showShadows);
  const { sky, ground } = useViewportThemeColors();
  const presetId = useModelStore((s) => s.hdrEnvironment);
  const levels = useModelStore((s) => s.lightLevels);

  if (lightingMode === "flat") {
    return <ambientLight intensity={1.1 * levels.ambient} />;
  }

  if (lightingMode === "studio") {
    return (
      <>
        <ambientLight intensity={0.55 * levels.ambient} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.5 * levels.directional}
          castShadow={showShadows}
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0002}
        />
        <directionalLight position={[-4, 3, -3]} intensity={0.35 * levels.directional} />
        <hemisphereLight args={[sky, ground, 0.35 * levels.environment]} />
      </>
    );
  }

  const preset = HDR_ENVIRONMENT_OPTIONS.find((option) => option.id === presetId) ?? HDR_ENVIRONMENT_OPTIONS[0];
  return (
    <>
      <ambientLight intensity={0.62 * levels.ambient} />
      <ShadowDirectionalLight intensity={1.45 * levels.directional} color={preset.key} />
      <directionalLight position={[-5, 4, -4]} intensity={0.5 * levels.directional} />
      <directionalLight position={[2, 2, 6]} intensity={0.28 * levels.directional} />
      <hemisphereLight args={[preset.sky, preset.ground, 0.48 * levels.environment]} />
    </>
  );
}
