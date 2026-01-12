import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const AboutBackground = () => {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050816, 5, 20);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050816, 0);

    mount.appendChild(renderer.domElement);

    // Create DNA helix structure
    const helixStrands = [];
    const strandCount = 2;
    const pointsPerStrand = 60;

    for (let s = 0; s < strandCount; s += 1) {
      const points = [];
      const offset = s * Math.PI;

      for (let i = 0; i <= pointsPerStrand; i += 1) {
        const t = i / pointsPerStrand;
        const angle = t * Math.PI * 4 + offset;
        const radius = 2.5;
        const x = Math.cos(angle) * radius;
        const y = (t - 0.5) * 12;
        const z = Math.sin(angle) * radius;
        points.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeometry = new THREE.TubeGeometry(curve, 120, 0.12, 8, false);

      const material = new THREE.MeshPhongMaterial({
        color: s === 0 ? 0x22d3ee : 0x6366f1,
        transparent: true,
        opacity: 0.3,
        emissive: s === 0 ? 0x22d3ee : 0x6366f1,
        emissiveIntensity: 0.15,
      });

      const helix = new THREE.Mesh(tubeGeometry, material);
      helixStrands.push({ mesh: helix, strand: s });
      scene.add(helix);
    }

    // Create connecting bars between strands
    const bars = [];
    const barCount = 15;
    const barGeometry = new THREE.CylinderGeometry(0.06, 0.06, 5, 8);

    for (let i = 0; i < barCount; i += 1) {
      const material = new THREE.MeshPhongMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.25,
        emissive: 0x8b5cf6,
        emissiveIntensity: 0.1,
      });

      const bar = new THREE.Mesh(barGeometry, material);
      const t = i / barCount;
      const angle = t * Math.PI * 4;
      const y = (t - 0.5) * 12;

      bar.position.y = y;
      bar.rotation.z = Math.PI / 2;
      bar.rotation.y = angle;

      bars.push({ mesh: bar, angle, yPos: y });
      scene.add(bar);
    }

    // Add energy particles
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorOptions = [
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x6366f1),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      const radius = 3 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 15;

      positions[i3] = Math.cos(theta) * radius;
      positions[i3 + 1] = y;
      positions[i3 + 2] = Math.sin(theta) * radius;

      const color =
        colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0x5d7bff, 0.2);
    const pointLight1 = new THREE.PointLight(0x22d3ee, 0.8, 35);
    pointLight1.position.set(5, 8, 5);
    const pointLight2 = new THREE.PointLight(0x6366f1, 0.8, 35);
    pointLight2.position.set(-5, -8, 5);
    scene.add(ambientLight, pointLight1, pointLight2);

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      helixStrands.forEach(({ mesh }) => {
        mesh.rotation.y = elapsed * 0.3;
      });

      bars.forEach(({ mesh, angle, yPos }) => {
        mesh.rotation.y = angle + elapsed * 0.3;
        mesh.position.x = Math.cos(angle + elapsed * 0.3) * 2.5;
        mesh.position.z = Math.sin(angle + elapsed * 0.3) * 2.5;
        mesh.position.y = yPos + Math.sin(elapsed * 2 + angle) * 0.2;
      });

      particles.rotation.y = elapsed * 0.08;
      particles.rotation.x = Math.sin(elapsed * 0.4) * 0.15;

      pointLight1.position.x = Math.sin(elapsed * 0.7) * 8;
      pointLight2.position.x = Math.cos(elapsed * 0.6) * 8;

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
      helixStrands.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
      barGeometry.dispose();
      bars.forEach(({ mesh }) => mesh.material.dispose());
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-bg" ref={mountRef} aria-hidden="true" />;
};

export default AboutBackground;
