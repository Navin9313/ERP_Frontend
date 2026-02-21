import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

// This component defines the 3D cube and its animation
const SpinningCube = () => {
  // Create a ref to get a reference to the mesh object
  const meshRef = useRef();

  // useFrame hook runs on every frame, allowing for animations
  useFrame(() => {
    if (meshRef.current) {
      // Rotate the cube on the Y and X axes
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x += 0.01;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Defines the geometry of the cube */}
      <boxGeometry args={[1, 1, 1]} /> 
      {/* Defines the material and color of the cube */}
      <meshStandardMaterial color="black" />
    </mesh>
  );
};

const Three = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'white' }}>
      {/* Canvas is the entry point for React Three Fiber */}
      <Canvas>
        {/* Lights for the scene */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 15, 10]} angle={0.3} />
        
        {/* Our custom spinning cube component */}
        <SpinningCube />

        {/* OrbitControls allow for camera movement with the mouse */}
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default Three;