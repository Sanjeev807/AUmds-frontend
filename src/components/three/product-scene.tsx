import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei'
import type { Mesh } from 'three'
import type { ConfigPayload } from '@/types/api'

function ProductMesh({ config }: { config: ConfigPayload }) {
  const meshRef = useRef<Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((_state, delta) => {
    if (meshRef.current && config.autoRotate) {
      meshRef.current.rotation.y += delta * 0.9
    }
  })

  return (
    <Float speed={2} floatIntensity={1} rotationIntensity={0.5}>
      <mesh
        ref={meshRef}
        castShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : config.color}
          roughness={config.roughness}
          metalness={config.metalness}
        />
      </mesh>
    </Float>
  )
}

export function ProductScene({ config }: { config: ConfigPayload }) {
  return (
    <div className="h-[500px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <Canvas shadows camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.45} />
        <directionalLight castShadow position={[4, 5, 3]} intensity={1.1} />
        <Suspense fallback={null}>
          <Environment preset="city" />
          <ProductMesh config={config} />
          <ContactShadows position={[0, -1.25, 0]} opacity={0.45} blur={2.5} scale={10} />
        </Suspense>
        <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 3.2} />
        <EffectComposer>
          <Bloom intensity={0.4} luminanceThreshold={0.15} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}