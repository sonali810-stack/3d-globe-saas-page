import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const PricingBackground = () => {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050816, 8, 22);

    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050816, 0);

    mount.appendChild(renderer.domElement);

    // Create interconnected spheres network
    const spheres = [];
    const lines = [];
    const sphereCount = 25;
    const geometry = new THREE.SphereGeometry(0.15, 16, 16);

    for (let i = 0; i < sphereCount; i += 1) {
      const material = new THREE.MeshPhongMaterial({
        color: i % 2 === 0 ? 0x22d3ee : 0x6366f1,
        transparent: true,
        opacity: 0.3,
        emissive: i % 2 === 0 ? 0x22d3ee : 0x6366f1,
        emissiveIntensity: 0.15,
      });

      const sphere = new THREE.Mesh(geometry, material);
      const radius = 5 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      sphere.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );

      spheres.push({
        mesh: sphere,
        originalPos: sphere.position.clone(),
        angle: Math.random() * Math.PI * 2,
        speed: 0.3 + Math.random() * 0.5,
      });
      scene.add(sphere);
    }

    // Create connection lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.1,
    });

    for (let i = 0; i < sphereCount; i += 1) {
      for (let j = i + 1; j < sphereCount; j += 1) {
        const dist = spheres[i].mesh.position.distanceTo(
          spheres[j].mesh.position
        );
        if (dist < 4) {
          const lineGeom = new THREE.BufferGeometry().setFromPoints([
            spheres[i].mesh.position,
            spheres[j].mesh.position,
          ]);
          const line = new THREE.Line(lineGeom, lineMaterial);
          lines.push({ line, indexA: i, indexB: j });
          scene.add(line);
        }
      }
    }

    const ambientLight = new THREE.AmbientLight(0x5d7bff, 0.2);
    const pointLight = new THREE.PointLight(0x22d3ee, 0.8, 50);
    pointLight.position.set(0, 0, 15);
    scene.add(ambientLight, pointLight);

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      spheres.forEach(({ mesh, originalPos, angle, speed }) => {
        mesh.position.x =
          originalPos.x + Math.sin(elapsed * speed + angle) * 1.2;
        mesh.position.y =
          originalPos.y + Math.cos(elapsed * speed + angle * 1.3) * 1.2;
        mesh.position.z =
          originalPos.z + Math.sin(elapsed * speed * 0.7 + angle * 0.7) * 0.8;
      });

      lines.forEach(({ line, indexA, indexB }) => {
        const positions = line.geometry.attributes.position.array;
        positions[0] = spheres[indexA].mesh.position.x;
        positions[1] = spheres[indexA].mesh.position.y;
        positions[2] = spheres[indexA].mesh.position.z;
        positions[3] = spheres[indexB].mesh.position.x;
        positions[4] = spheres[indexB].mesh.position.y;
        positions[5] = spheres[indexB].mesh.position.z;
        line.geometry.attributes.position.needsUpdate = true;
      });

      camera.position.x = Math.sin(elapsed * 0.1) * 2;
      camera.position.y = Math.cos(elapsed * 0.15) * 1.5;
      camera.lookAt(0, 0, 0);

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
      spheres.forEach(({ mesh }) => mesh.material.dispose());
      lines.forEach(({ line }) => {
        line.geometry.dispose();
      });
      lineMaterial.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-bg" ref={mountRef} aria-hidden="true" />;
};

export default PricingBackground;
