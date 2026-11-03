'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingShape({
  position,
  color,
  geometry,
  floatSpeed = 1,
  floatAmp = 0.35,
  rotSpeed = 0.25,
  scale = 1,
}: {
  position: [number, number, number]
  color: string
  geometry: React.ReactNode
  floatSpeed?: number
  floatAmp?: number
  rotSpeed?: number
  scale?: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  const t = useRef(Math.random() * Math.PI * 2)
  useFrame((_, delta) => {
    if (!ref.current) return
    t.current += delta * floatSpeed
    ref.current.position.y = position[1] + Math.sin(t.current) * floatAmp
    ref.current.rotation.x += delta * rotSpeed * 0.6
    ref.current.rotation.y += delta * rotSpeed
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial color={color} roughness={0.32} metalness={0.08} />
    </mesh>
  )
}

function Scene() {
  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!group.current) return
    // Gentle mouse parallax
    const targetX = state.pointer.y * 0.18
    const targetY = state.pointer.x * 0.28
    group.current.rotation.x += (targetX - group.current.rotation.x) * delta * 2.2
    group.current.rotation.y += (targetY - group.current.rotation.y) * delta * 2.2
  })
  return (
    <group ref={group}>
      {/* Donut — sky blue */}
      <FloatingShape position={[-3.4, 1.2, -1]} color="#7dd3fc" floatSpeed={0.9} scale={1.15}
        geometry={<torusGeometry args={[0.85, 0.34, 32, 64]} />} />
      {/* Sphere — lavender */}
      <FloatingShape position={[3.6, 1.6, -0.6]} color="#c4b5fd" floatSpeed={1.2} floatAmp={0.45} rotSpeed={0.15}
        geometry={<sphereGeometry args={[0.75, 48, 48]} />} />
      {/* Icosahedron — peach */}
      <FloatingShape position={[2.6, -1.7, -1.4]} color="#fdba74" floatSpeed={0.8} rotSpeed={0.35} scale={0.95}
        geometry={<icosahedronGeometry args={[0.8, 0]} />} />
      {/* Rounded capsule — mint */}
      <FloatingShape position={[-2.7, -1.5, -0.8]} color="#6ee7b7" floatSpeed={1.1} rotSpeed={0.3}
        geometry={<capsuleGeometry args={[0.42, 0.9, 8, 24]} />} />
      {/* Small torus knot — rose. Kept OUT of the heading's centre column:
          at x=0.2 it sat directly behind "expired cert" and killed contrast
          (blue/violet letters on bright pink), worst on narrow screens where
          the canvas is tall and narrow. Top-right corner instead — visible on
          wide screens, clear of the centred heading everywhere. */}
      <FloatingShape position={[3.1, 2.6, -2.4]} color="#f9a8d4" floatSpeed={0.7} rotSpeed={0.4} scale={0.7}
        geometry={<torusKnotGeometry args={[0.5, 0.18, 96, 16]} />} />
      {/* Tiny sphere accents */}
      <FloatingShape position={[-1.2, 0.4, -2.4]} color="#93c5fd" floatSpeed={1.4} floatAmp={0.25} rotSpeed={0.1} scale={0.55}
        geometry={<sphereGeometry args={[0.6, 32, 32]} />} />
      <FloatingShape position={[1.4, 0.9, -2.6]} color="#fde68a" floatSpeed={1.0} floatAmp={0.3} rotSpeed={0.2} scale={0.5}
        geometry={<icosahedronGeometry args={[0.6, 0]} />} />
    </group>
  )
}

/** Pastel 3D floating shapes with mouse parallax. Transparent background. */
export function Shapes3D({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 8, 6]} intensity={1.6} />
        <directionalLight position={[-6, -4, 4]} intensity={0.5} color="#c4b5fd" />
        <Scene />
      </Canvas>
    </div>
  )
}
