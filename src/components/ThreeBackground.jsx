import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const WavePlane = () => {
  const meshRef = useRef();
  const { viewport, mouse } = useThree();
  
  // Custom Shader Material for flow field
  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#1E293B') }, // Slightly lighter than bg
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        vertexShader: `
          uniform float uTime;
          uniform vec2 uMouse;
          varying vec2 vUv;
          
          void main() {
            vUv = uv;
            vec3 pos = position;

            // Sine wave distortion
            float noiseX = sin(pos.x * 1.5 + uTime * 0.15) * 0.1;
            float noiseY = cos(pos.y * 1.5 + uTime * 0.15) * 0.1;
            
            // Mouse repulsion ripple
            float dist = distance(uv, uMouse);
            float ripple = smoothstep(0.4, 0.0, dist) * sin(dist * 5.0 - uTime * 1.0) * 0.1;
            
            pos.z += noiseX + noiseY + ripple;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying vec2 vUv;

          void main() {
            // Soft gradient lines or wireframe feel
            float grid = sin(vUv.x * 50.0) * sin(vUv.y * 50.0);
            float alpha = smoothstep(0.4, 0.5, grid) * 0.15; // Kept very low opacity

            gl_FragColor = vec4(uColor, alpha);
          }
        `,
        transparent: true,
        wireframe: true,
        depthWrite: false,
      }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Map mouse to UV space (-1 to 1 -> 0 to 1) for the ripple effect
      const targetMouse = new THREE.Vector2(
        (mouse.x + 1) / 2,
        (mouse.y + 1) / 2
      );
      // Smooth interpolation for mouse uniform
      meshRef.current.material.uniforms.uMouse.value.lerp(targetMouse, 0.1);
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} scale={[viewport.width * 2, viewport.height * 2, 1]}>
      <planeGeometry args={[1, 1, 64, 64]} />
      <primitive object={shaderMaterial} attach="material" />
    </mesh>
  );
};

const ThreeBackground = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none', opacity: 0.3 }}>
      <Canvas camera={{ position: [0, 0, 2], fov: 75 }}>
        <WavePlane />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
