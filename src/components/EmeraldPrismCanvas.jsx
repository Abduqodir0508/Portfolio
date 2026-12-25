"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function EmeraldPrismCanvas({ className = "" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Subtle Emerald & Warm Champagne Studio Lighting
    const ambientLight = new THREE.AmbientLight(0x0f3d2e, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xeae3d2, 1.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x2bb673, 4.5, 18);
    rimLight.position.set(-3.5, 2.2, 3.2);
    scene.add(rimLight);

    const bottomFill = new THREE.PointLight(0x186a4d, 3.0, 14);
    bottomFill.position.set(2.5, -3.5, 1.5);
    scene.add(bottomFill);

    // Group holding our sculptural prism
    const group = new THREE.Group();
    scene.add(group);

    // Outer glassmorphic octahedron prism
    const outerGeo = new THREE.OctahedronGeometry(2.15, 0);
    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f3d2e,
      emissive: 0x071a13,
      emissiveIntensity: 0.45,
      metalness: 0.15,
      roughness: 0.18,
      transmission: 0.52,
      transparent: true,
      opacity: 0.52,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const outerPrism = new THREE.Mesh(outerGeo, outerMat);
    outerPrism.scale.set(0.92, 1.18, 0.92);
    group.add(outerPrism);

    // Fine champagne hairline wireframe edges
    const edgesGeo = new THREE.EdgesGeometry(outerGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xc8b99e,
      transparent: true,
      opacity: 0.28,
    });
    const wireframe = new THREE.LineSegments(edgesGeo, edgesMat);
    wireframe.scale.copy(outerPrism.scale);
    group.add(wireframe);

    // Inner glowing emerald core crystal
    const innerGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x186a4d,
      emissive: 0x2bb673,
      emissiveIntensity: 0.32,
      metalness: 0.55,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerCore);

    // Architectural orbital ring
    const ringGeo = new THREE.TorusGeometry(2.65, 0.008, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xeae3d2,
      transparent: true,
      opacity: 0.16,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    ring.rotation.y = -Math.PI * 0.14;
    group.add(ring);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      if (!prefersReduced) {
        group.rotation.y = elapsed * 0.16 + mouse.x * 0.45;
        group.rotation.x = Math.sin(elapsed * 0.25) * 0.12 + mouse.y * 0.28;
        innerCore.rotation.y = -elapsed * 0.32;
        innerCore.rotation.z = elapsed * 0.18;
        ring.rotation.z = elapsed * 0.08;
      } else {
        group.rotation.y = 0.5;
        group.rotation.x = 0.2;
      }

      renderer.render(scene, camera);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      outerGeo.dispose();
      outerMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
