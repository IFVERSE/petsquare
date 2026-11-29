import { useEffect, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AnimationMixer, type AnimationClip, type Object3D } from "three";
import { SkeletonUtils } from "three-stdlib";
import { frameObjectForCamera } from "@/lib/animation-preview";

function PlayingModel({ source, clip }: { source: Object3D; clip: AnimationClip }) {
  const root = useMemo(() => SkeletonUtils.clone(source), [source]);
  const mixer = useMemo(() => new AnimationMixer(root), [root]);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    const nodeIds = new Map<string, string>();
    const cloneIds: string[] = [];
    root.traverse((node) => cloneIds.push(node.uuid));
    let index = 0;
    source.traverse((node) => nodeIds.set(node.uuid, cloneIds[index++]));

    const previewClip = clip.clone();
    for (const track of previewClip.tracks) {
      track.name = track.name.replace(/^[0-9a-f-]{36}(?=\.)/i, (id) => nodeIds.get(id) ?? id);
    }

    frameObjectForCamera(root, camera, null, 1.2);
    mixer.clipAction(previewClip).play();
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
    };
  }, [source, root, camera, mixer, clip]);

  useFrame((_, delta) => mixer.update(Math.min(delta, 0.05)));

  return <primitive object={root} dispose={null} />;
}

export function EmbeddedClipThumbnail({ source, clip }: { source: Object3D; clip: AnimationClip }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-md">
      <Canvas
        dpr={1}
        camera={{ position: [2, 1.5, 3], fov: 45 }}
        fallback={null}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 4, 3]} intensity={2} />
        <PlayingModel source={source} clip={clip} />
      </Canvas>
    </div>
  );
}
