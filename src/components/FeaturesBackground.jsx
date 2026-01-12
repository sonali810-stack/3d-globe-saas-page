import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const FeaturesBackground = () => {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050816, 10, 25);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050816, 0);

    mount.appendChild(renderer.domElement);

    // Create rotating grid of cubes
    const cubes = [];
    const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);

    for (let x = -8; x <= 8; x += 2) {
      for (let y = -6; y <= 6; y += 2) {
        const material = new THREE.MeshPhongMaterial({
          color: Math.random() > 0.5 ? 0x22d3ee : 0x6366f1,
          transparent: true,
          opacity: 0.5,
          emissive: Math.random() > 0.5 ? 0x22d3ee : 0x6366f1,
          emissiveIntensity: 0.25,
        });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(x, y, -5 + Math.random() * 10);
        cube.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );
        cubes.push({
          mesh: cube,
          rotationSpeed: {
            x: (Math.random() - 0.5) * 0.02,
            y: (Math.random() - 0.5) * 0.02,
            z: (Math.random() - 0.5) * 0.02,
          },
        });
        scene.add(cube);
      }
    }

    const ambientLight = new THREE.AmbientLight(0x5d7bff, 0.4);
    const pointLight1 = new THREE.PointLight(0x22d3ee, 1.2, 40);
    pointLight1.position.set(-10, 5, 10);
    const pointLight2 = new THREE.PointLight(0x6366f1, 1.2, 40);
    pointLight2.position.set(10, -5, 10);

    scene.add(ambientLight, pointLight1, pointLight2);

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      cubes.forEach(({ mesh, rotationSpeed }) => {
        mesh.rotation.x += rotationSpeed.x;
        mesh.rotation.y += rotationSpeed.y;
        mesh.rotation.z += rotationSpeed.z;

        mesh.position.z = -5 + Math.sin(elapsed * 0.5 + mesh.position.x) * 3;
      });

      pointLight1.position.x = Math.sin(elapsed * 0.7) * 12;
      pointLight1.position.y = Math.cos(elapsed * 0.5) * 8;

      pointLight2.position.x = Math.cos(elapsed * 0.6) * 12;
      pointLight2.position.y = Math.sin(elapsed * 0.4) * 8;

      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      cubes.forEach(({ mesh }) => mesh.material.dispose());
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-bg" ref={mountRef} aria-hidden="true" />;
};

export default FeaturesBackground;
