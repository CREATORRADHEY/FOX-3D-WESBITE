import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D uTexture;
uniform float uProgress; // 0 to 1 fade in
uniform vec2 uMouse;
uniform float uTime;

varying vec2 vUv;

void main() {
  // basic liquid distortion via sine waves based on time, uv, and mouse
  vec2 p = vUv;
  
  float distToMouse = distance(p, uMouse);
  float ripple = sin(distToMouse * 20.0 - uTime * 5.0) * 0.02 * smoothstep(0.5, 0.0, distToMouse);
  
  // wavy edges
  float wave = sin(p.y * 10.0 + uTime) * 0.01 * uProgress;
  
  vec2 distortedUv = p + vec2(wave + ripple, ripple);
  
  vec4 color = texture2D(uTexture, distortedUv);
  
  // Apply opacity (uProgress)
  gl_FragColor = vec4(color.rgb, color.a * uProgress);
}
`;

export default function LiquidBackground({ activeImageId }) {
  const { viewport } = useThree();
  const materialRef = useRef();
  
  // Preload all textures
  const textures = useTexture({
    tomorrowland: "/tommorowland.png",
    "navy-pier": "/navy-pier.png",
    "msi-chicago": "/msi-chicago.png",
    phone: "/phone.png",
    kikk: "/kikk.png",
    kennedy: "/kennedy.png",
    opera: "/opera.png",
  });

  // Shader Uniforms
  const uniforms = useMemo(() => ({
    uTexture: { value: textures['tomorrowland'] },
    uProgress: { value: 0.0 }, // starts hidden
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) }
  }), [textures]);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      // map pointer from -1,1 to 0,1
      materialRef.current.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uMouse.value.x,
        (state.pointer.x + 1) / 2,
        0.05
      );
      materialRef.current.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uMouse.value.y,
        (state.pointer.y + 1) / 2,
        0.05
      );
    }
  });

  // Handle crossfade/texture swap when activeImageId changes
  useEffect(() => {
    if (!materialRef.current) return;
    
    if (activeImageId && textures[activeImageId]) {
      // Switch texture and fade in
      materialRef.current.uniforms.uTexture.value = textures[activeImageId];
      gsap.to(materialRef.current.uniforms.uProgress, {
        value: 1.0,
        duration: 0.8,
        ease: "power2.out"
      });
    } else {
      // Fade out
      gsap.to(materialRef.current.uniforms.uProgress, {
        value: 0.0,
        duration: 0.5,
        ease: "power2.out"
      });
    }
  }, [activeImageId, textures]);

  return (
    <mesh position={[0, 0, -2]}>
      {/* Plane large enough to cover screen */}
      <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
      />
    </mesh>
  );
}
