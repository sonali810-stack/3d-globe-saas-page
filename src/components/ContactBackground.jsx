import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const ContactBackground = () => {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050816, 8, 25);

    const camera = new THREE.PerspectiveCamera(
      65,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050816, 0);

    mount.appendChild(renderer.domElement);

    // Create pulsing geometric crystals
    const crystals = [];
    const crystalCount = 18;
    const geometries = [
      new THREE.OctahedronGeometry(1, 0),
      new THREE.TetrahedronGeometry(1, 0),
      new THREE.IcosahedronGeometry(1, 0),
    ];

    for (let i = 0; i < crystalCount; i += 1) {
      const geometry = geometries[i % geometries.length];
      const size = 0.4 + Math.random() * 0.6;

      const material = new THREE.MeshPhongMaterial({
        color: i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x6366f1 : 0x8b5cf6,
        transparent: true,
        opacity: 0.3,
        emissive: i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0x6366f1 : 0x8b5cf6,
        emissiveIntensity: 0.15,
        wireframe: Math.random() > 0.5,
        flatShading: true,
      });

      const crystal = new THREE.Mesh(geometry, material);

      const radius = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;

      crystal.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );

      crystal.rotation.set(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2
      );

      crystal.scale.setScalar(size);

      crystals.push({
        mesh: crystal,
        baseScale: size,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.03,
          y: (Math.random() - 0.5) * 0.03,
          z: (Math.random() - 0.5) * 0.03,
        },
        pulseOffset: Math.random() * Math.PI * 2,
        pulseSpeed: 1 + Math.random() * 2,
      });
      scene.add(crystal);
    }

    // Create glowing trails
    const trails = [];
    const trailCount = 6;

    for (let t = 0; t < trailCount; t += 1) {
      const points = [];
      const segments = 80;
      const radius = 5 + t * 1.2;
      const offset = (t / trailCount) * Math.PI * 2;

      for (let i = 0; i <= segments; i += 1) {
        const angle = (i / segments) * Math.PI * 4 + offset;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle * 1.5) * 4;
        const z = Math.sin(angle) * radius;
        points.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(points);
      const tubeGeometry = new THREE.TubeGeometry(curve, 160, 0.04, 8, true);

      const material = new THREE.MeshBasicMaterial({
        color: t % 2 === 0 ? 0x22d3ee : 0x6366f1,
        transparent: true,
        opacity: 0.15,
      });

      const trail = new THREE.Mesh(tubeGeometry, material);
      trails.push({ mesh: trail, speed: 0.3 + t * 0.1 });
      scene.add(trail);
    }

    // Add sparkle particles
    const particleCount = 1500;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const colorOptions = [
      new THREE.Color(0x22d3ee),
      new THREE.Color(0x6366f1),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      const radius = 6 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 2;

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      const color =
        colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;

      sizes[i] = Math.random() * 0.1;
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
    particlesGeometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    const ambientLight = new THREE.AmbientLight(0x5d7bff, 0.25);
    const pointLight1 = new THREE.PointLight(0x22d3ee, 1, 40);
    pointLight1.position.set(8, 8, 8);
    const pointLight2 = new THREE.PointLight(0x8b5cf6, 1, 40);
    pointLight2.position.set(-8, -8, 8);
    scene.add(ambientLight, pointLight1, pointLight2);

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      crystals.forEach(
        ({ mesh, baseScale, rotationSpeed, pulseOffset, pulseSpeed }) => {
          mesh.rotation.x += rotationSpeed.x;
          mesh.rotation.y += rotationSpeed.y;
          mesh.rotation.z += rotationSpeed.z;

          const pulse = 1 + Math.sin(elapsed * pulseSpeed + pulseOffset) * 0.3;
          mesh.scale.setScalar(baseScale * pulse);

          mesh.position.y += Math.sin(elapsed * 0.8 + pulseOffset) * 0.02;
        }
      );

      trails.forEach(({ mesh, speed }) => {
        mesh.rotation.y = elapsed * speed;
        mesh.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
      });

      particles.rotation.y = elapsed * 0.04;
      particles.rotation.x = Math.sin(elapsed * 0.25) * 0.15;

      pointLight1.position.x = Math.sin(elapsed * 0.9) * 12;
      pointLight1.position.z = Math.cos(elapsed * 0.9) * 12;

      pointLight2.position.x = Math.cos(elapsed * 0.7) * 12;
      pointLight2.position.z = Math.sin(elapsed * 0.7) * 12;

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
      geometries.forEach((geo) => geo.dispose());
      crystals.forEach(({ mesh }) => mesh.material.dispose());
      trails.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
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

export default ContactBackground;
