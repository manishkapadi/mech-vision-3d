'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

/* Polished-steel palette. metalness 1 needs an environment map to reflect —
   without one these render near-black. */
const BRIGHT = { color: '#e4e9ed', metalness: 1, roughness: 0.08 }
const STEEL = { color: '#c3cad1', metalness: 1, roughness: 0.16 }
const BODY = { color: '#a3acb5', metalness: 1, roughness: 0.22 }
const MID = { color: '#848e98', metalness: 1, roughness: 0.3 }
const DARK = { color: '#4e565e', metalness: 1, roughness: 0.4 }

type Mat = typeof STEEL

function partMaterial(phase: number, mat: Mat) {
  if (phase === 0) return <meshBasicMaterial color="#2563EB" wireframe />
  if (phase === 1) {
    return (
      <meshStandardMaterial
        color="#06B6D4"
        roughness={0.35}
        metalness={0.5}
        emissive="#06B6D4"
        emissiveIntensity={0.08}
      />
    )
  }
  return <meshStandardMaterial {...mat} />
}

function RoboticArm({ phase }: { phase: number }) {
  const shoulder = useRef<THREE.Group>(null)
  const elbow = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (shoulder.current) shoulder.current.rotation.z = -0.5 + Math.sin(t * 0.7) * 0.32
    if (elbow.current) elbow.current.rotation.z = 0.9 + Math.sin(t * 0.7 + 1.1) * 0.45
  })

  return (
    <group position={[0, -1.05, 0]}>
      {/* Base plate */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 1.05, 0.3, 40]} />
        {partMaterial(phase, DARK)}
      </mesh>

      {/* Column */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.52, 0.72, 32]} />
        {partMaterial(phase, BODY)}
      </mesh>

      <group ref={shoulder} position={[0, 0.85, 0]}>
        {/* Shoulder pivot */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.62, 28]} />
          {partMaterial(phase, BRIGHT)}
        </mesh>

        {/* Upper arm */}
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.44, 1.6, 0.44]} />
          {partMaterial(phase, STEEL)}
        </mesh>

        <group ref={elbow} position={[0, 1.58, 0]}>
          {/* Elbow pivot */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.54, 28]} />
            {partMaterial(phase, BRIGHT)}
          </mesh>

          {/* Forearm */}
          <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.34, 1.3, 0.34]} />
            {partMaterial(phase, MID)}
          </mesh>

          {/* Gripper */}
          <group position={[0, 1.35, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.4, 0.22, 0.4]} />
              {partMaterial(phase, DARK)}
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.16, 0.3, 0]} rotation={[0, 0, s * 0.18]} castShadow>
                <boxGeometry args={[0.1, 0.44, 0.22]} />
                {partMaterial(phase, STEEL)}
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  )
}

function Scene({ phase }: { phase: number }) {
  return (
    <>
      {/* Target sits below the arm's midpoint so the model renders in the upper
         part of the frame, clear of the phase panel overlaying the bottom. */}
      <PerspectiveCamera makeDefault position={[4.6, 2.2, 5]} fov={45} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 6}
        target={[0, 0.35, 0]}
      />

      <Environment preset="warehouse" />
      <ambientLight intensity={0.22} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-5, 3, -5]} intensity={0.4} />

      {phase === 0 && (
        <>
          <pointLight position={[3, 2, 3]} intensity={0.8} color="#2563EB" />
          <pointLight position={[-3, 2, -3]} intensity={0.8} color="#06B6D4" />
        </>
      )}

      <RoboticArm phase={phase} />

      {/* Ground plane with shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial transparent opacity={0.2} />
      </mesh>

      {/* Scanning grid effect for phase 0 */}
      {phase === 0 && (
        <>
          <gridHelper args={[8, 40, '#2563EB', '#3b82f6']} position={[0, -1.2, 0]} />
          <gridHelper
            args={[8, 40, '#06B6D4', '#22d3ee']}
            position={[0, -1.2, 0]}
            rotation={[0, Math.PI / 2, 0]}
          />

          {Array.from({ length: 6 }).map((_, i) => (
            <mesh
              key={`vline-${i}`}
              position={[0, 1 + i * 0.5 - 1.5, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <torusGeometry args={[3, 0.01, 16, 100]} />
              <meshBasicMaterial color="#2563EB" transparent opacity={0.3 - i * 0.05} />
            </mesh>
          ))}

          {Array.from({ length: 30 }).map((_, i) => {
            const angle = (i / 30) * Math.PI * 2
            const radius = 2.2
            const height = (i / 30) * 2.5
            return (
              <mesh
                key={`particle-${i}`}
                position={[Math.cos(angle) * radius, height, Math.sin(angle) * radius]}
              >
                <sphereGeometry args={[0.012, 8, 8]} />
                <meshBasicMaterial color="#2563EB" transparent opacity={0.5} />
              </mesh>
            )
          })}
        </>
      )}

      {phase > 0 && (
        <gridHelper args={[12, 24, '#38465a', '#232f3d']} position={[0, -1.2, 0]} />
      )}

      {/* Matches the backdrop gradient so the grid fades out instead of
         ending on a hard line. */}
      <fog attach="fog" args={['#0e151c', 11, 21]} />
    </>
  )
}

export function EngineeringScene() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((prev) => (prev + 1) % 3)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const phaseLabels = [
    { label: '3D Scanning', description: 'Capturing every detail digitally' },
    { label: 'CAD Processing', description: 'Refining the digital model' },
    { label: 'Precision Manufactured', description: 'Engineered parts, built to spec' },
  ]

  return (
    <div className="relative w-full h-full bg-[radial-gradient(120%_120%_at_50%_0%,#223243_0%,#152028_55%,#0b1116_100%)]">
      <Canvas shadows dpr={[1, 2]}>
        <Scene phase={phase} />
      </Canvas>

      {/* Phase Indicator */}
      <div className="absolute bottom-5 left-5 right-5 bg-background-dark/80 backdrop-blur-sm border border-white/10 rounded-lg px-5 py-4">
        <div className="flex items-center gap-4 mb-2">
          {phaseLabels.map((_, index) => (
            <button
              key={index}
              onClick={() => setPhase(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === phase
                  ? 'w-8 bg-accent-primary'
                  : 'w-1.5 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to phase ${index + 1}`}
            />
          ))}
        </div>
        <div className="text-xs font-medium tracking-wider uppercase text-accent-secondary">
          Step {phase + 1}
        </div>
        <div className="text-lg font-display font-bold text-white">
          {phaseLabels[phase].label}
        </div>
        <div className="text-white/70 text-sm">{phaseLabels[phase].description}</div>
      </div>

      {/* Instructions */}
      <div className="absolute top-4 right-4 text-xs text-white/50 bg-background-dark/50 backdrop-blur-sm px-3 py-2 rounded-full">
        Drag to rotate
      </div>
    </div>
  )
}
