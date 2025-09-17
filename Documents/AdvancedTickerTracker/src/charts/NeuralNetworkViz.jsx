import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Simple 3D neural net visualization component (preserves original behavior)
const NeuralNetworkViz = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 400 / 300, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(400, 300);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    const nodeGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    const activeMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0.8 });
    const inactiveMaterial = new THREE.MeshBasicMaterial({ color: 0x333333, transparent: true, opacity: 0.3 });

    const nodes = [];
    const layers = [4, 6, 6, 3, 1];

    layers.forEach((layerSize, layerIndex) => {
      for (let nodeIndex = 0; nodeIndex < layerSize; nodeIndex++) {
        const node = new THREE.Mesh(nodeGeometry, Math.random() > 0.3 ? activeMaterial : inactiveMaterial);
        node.position.x = (layerIndex - 2) * 2;
        node.position.y = (nodeIndex - layerSize / 2) * 0.8;
        node.position.z = 0;
        scene.add(node);
        nodes.push(node);
      }
    });

    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.2 });

    camera.position.z = 8;
    sceneRef.current = { scene, camera, renderer, nodes };

    let mounted = true;
    const animate = () => {
      if (!mounted) return;
      requestAnimationFrame(animate);

      nodes.forEach((node, index) => {
        node.rotation.y += 0.01;
        node.material.opacity = 0.3 + Math.sin(Date.now() * 0.005 + index) * 0.3;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      mounted = false;
      if (mountRef.current && renderer.domElement) {
        try {
          mountRef.current.removeChild(renderer.domElement);
          renderer.dispose();
        } catch (e) {
          // ignore cleanup errors for now
        }
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-64 mb-4 rounded-xl overflow-hidden"></div>;
};

export default NeuralNetworkViz;
