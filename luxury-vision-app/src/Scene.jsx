import { Sphere, MeshDistortMaterial, Float, MeshGradientMaterial } from '@react-three/drei';

export default function Scene() {
  return (
    <>
      {/* Cinematic Lighting */}
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#D4AF37" />
      <pointLight position={[-10, -10, -10]} color="#ffffff" intensity={1} />
      
      {/* The Floating Luxury Geometry */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 100, 200]} scale={2.2}>
          <MeshDistortMaterial
            color="#0a0a0a"
            distort={0.3}
            speed={2}
            metalness={1}
            roughness={0.1}
          />
        </Sphere>
      </Float>
    </>
  );
}