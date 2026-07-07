import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function EnergyParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 900
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 3.2 + Math.random() * 6.4
      const angle = Math.random() * Math.PI * 2
      data[i * 3] = Math.cos(angle) * radius
      data[i * 3 + 1] = (Math.random() - 0.5) * 4.8
      data[i * 3 + 2] = Math.sin(angle) * radius
    }
    return data
  }, [])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y = clock.elapsedTime * 0.035
    pointsRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.18) * 0.08
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#0ea5e9"
        depthWrite={false}
        opacity={0.42}
        size={0.035}
        transparent
      />
    </points>
  )
}

export function EnergyScene() {
  return (
    <div className="energy-scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 7], fov: 62 }} dpr={[1, 1.5]}>
        <color attach="background" args={['#ffffff']} />
        <ambientLight intensity={0.7} />
        <EnergyParticles />
      </Canvas>
    </div>
  )
}
