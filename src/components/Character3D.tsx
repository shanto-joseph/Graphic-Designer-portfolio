import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

type Character3DProps = {
  /** Normalized cursor offset: x in [-1, 1], y in [-1, 1] */
  mouseX: number;
  mouseY: number;
  /** Extra yaw rotation in radians (e.g. turning toward About Me text on scroll) */
  scrollYaw?: number;
  className?: string;
};

export function Character3D({
  mouseX,
  mouseY,
  scrollYaw = 0,
  className = "",
}: Character3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ mouseX, mouseY, scrollYaw });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    targetRef.current = { mouseX, mouseY, scrollYaw };
  }, [mouseX, mouseY, scrollYaw]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 4.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting + Purple Rim Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xf3e8ff, 0x1a0b2e, 1.1);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(2.5, 3.2, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe9d5ff, 0.8);
    fillLight.position.set(-3, 1.5, 2.5);
    scene.add(fillLight);

    const rimLeft = new THREE.PointLight(0xa855f7, 9, 12);
    rimLeft.position.set(-2.4, 1.4, -2.0);
    scene.add(rimLeft);

    const rimRight = new THREE.PointLight(0xc084fc, 8, 12);
    rimRight.position.set(2.4, 1.2, -2.0);
    scene.add(rimRight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let mixer: THREE.AnimationMixer | null = null;
    let headBone: THREE.Object3D | null = null;

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      "/3d/Character_Refined_Web.glb",
      (gltf) => {
        const model = gltf.scene;

        // Center & normalize scale to fit viewport cleanly
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetHeight = 2.35;
        const scale = targetHeight / maxDim;

        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale - 0.05, -center.z * scale);

        model.traverse((obj) => {
          if (
            !headBone &&
            obj.name &&
            /^(head|mixamorighead|neck)$/i.test(obj.name.trim())
          ) {
            headBone = obj;
          }
        });

        pivot.add(model);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          gltf.animations.forEach((clip) => {
            mixer?.clipAction(clip).play();
          });
        }

        setLoaded(true);
      },
      undefined,
      (err) => {
        console.error("Failed to load 3D character:", err);
      },
    );

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    let currentYaw = 0;
    let currentPitch = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (mixer) {
        mixer.update(delta);
      }

      const { mouseX: mx, mouseY: my, scrollYaw: sy } = targetRef.current;
      const targetYaw = mx * 0.42 + sy;
      const targetPitch = my * 0.22;

      currentYaw += (targetYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      pivot.rotation.y = currentYaw;
      pivot.rotation.x = currentPitch;
      pivot.position.y = Math.sin(elapsed * 1.7) * 0.045;

      if (headBone) {
        headBone.rotation.y = mx * 0.22;
        headBone.rotation.x = my * 0.14;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dracoLoader.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative transition-opacity duration-500 ${
        loaded ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
}
