'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import * as THREE from 'three'

function RunningChild({ wireframe = false, phase = 0 }: { wireframe: boolean; phase: number }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    // Very gentle floating/breathing motion only
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02
    }
  })

  // Realistic color palette
  const skinColor = '#ffd5c2'
  const skinDarkColor = '#ffb89d'
  const hairColor = '#4a3728'
  const shirtColor = '#ff6b6b'
  const pantsColor = '#4dabf7'
  const shoesColor = '#ffffff'
  const shoesSoleColor = '#1a1a1a'
  const eyeWhiteColor = '#ffffff'
  const eyeColor = '#3b2f2f'
  const mouthColor = '#de7c7c'

  const getColor = () => {
    if (phase === 0) return '#2563EB'
    if (phase === 1) return '#06B6D4'
    return skinColor
  }

  const getSkinMaterial = (isDark = false) => {
    const color = isDark ? skinDarkColor : getColor()
    if (wireframe) {
      return <meshBasicMaterial color={color} wireframe />
    }
    if (phase === 2) {
      return (
        <meshStandardMaterial
          color={color}
          roughness={0.4}
          metalness={0.0}
          emissive={color}
          emissiveIntensity={0.05}
        />
      )
    }
    return <meshStandardMaterial color={color} roughness={0.5} metalness={0.2} />
  }

  const getClothMaterial = (clothColor: string) => {
    if (wireframe) return <meshBasicMaterial color={getColor()} wireframe />
    if (phase === 2) {
      return (
        <meshStandardMaterial
          color={clothColor}
          roughness={0.8}
          metalness={0.0}
        />
      )
    }
    return <meshStandardMaterial color={getColor()} roughness={0.5} metalness={0.2} />
  }

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0, -0.3, 0]}>
      {/* HEAD */}
      <mesh position={[0, 1.65, 0.05]} castShadow>
        <sphereGeometry args={[0.38, 128, 128]} />
        {getSkinMaterial()}
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.28, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.13, 0.18, 64]} />
        {getSkinMaterial()}
      </mesh>

      {/* DETAILED FACE - Final Phase Only */}
      {!wireframe && phase === 2 && (
        <>
          {/* Left Eye White - Happy squinted eyes */}
          <mesh position={[-0.14, 1.72, 0.34]} scale={[1, 0.7, 1]}>
            <sphereGeometry args={[0.08, 64, 64]} />
            <meshStandardMaterial color={eyeWhiteColor} roughness={0.1} metalness={0.1} />
          </mesh>
          {/* Right Eye White - Happy squinted eyes */}
          <mesh position={[0.14, 1.72, 0.34]} scale={[1, 0.7, 1]}>
            <sphereGeometry args={[0.08, 64, 64]} />
            <meshStandardMaterial color={eyeWhiteColor} roughness={0.1} metalness={0.1} />
          </mesh>

          {/* Left Iris - Bright and joyful */}
          <mesh position={[-0.14, 1.72, 0.40]}>
            <sphereGeometry args={[0.04, 32, 32]} />
            <meshStandardMaterial
              color="#5bb3ff"
              roughness={0.2}
              metalness={0.3}
              emissive="#5bb3ff"
              emissiveIntensity={0.2}
            />
          </mesh>
          {/* Right Iris - Bright and joyful */}
          <mesh position={[0.14, 1.72, 0.40]}>
            <sphereGeometry args={[0.04, 32, 32]} />
            <meshStandardMaterial
              color="#5bb3ff"
              roughness={0.2}
              metalness={0.3}
              emissive="#5bb3ff"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Left Pupil */}
          <mesh position={[-0.14, 1.72, 0.415]}>
            <sphereGeometry args={[0.02, 32, 32]} />
            <meshStandardMaterial color={eyeColor} roughness={0.1} />
          </mesh>
          {/* Right Pupil */}
          <mesh position={[0.14, 1.72, 0.415]}>
            <sphereGeometry args={[0.02, 32, 32]} />
            <meshStandardMaterial color={eyeColor} roughness={0.1} />
          </mesh>

          {/* Bright Eye highlights - Multiple for sparkle effect */}
          <mesh position={[-0.12, 1.74, 0.42]}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
          <mesh position={[0.16, 1.74, 0.42]}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
          {/* Secondary sparkles */}
          <mesh position={[-0.15, 1.70, 0.42]}>
            <sphereGeometry args={[0.008, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.5} />
          </mesh>
          <mesh position={[0.13, 1.70, 0.42]}>
            <sphereGeometry args={[0.008, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.5} />
          </mesh>

          {/* Happy squinted eye lines - crow's feet */}
          <mesh position={[-0.22, 1.72, 0.32]} rotation={[0, 0, -0.4]}>
            <capsuleGeometry args={[0.002, 0.06, 8, 16]} />
            <meshStandardMaterial color={skinDarkColor} />
          </mesh>
          <mesh position={[-0.21, 1.69, 0.32]} rotation={[0, 0, -0.2]}>
            <capsuleGeometry args={[0.002, 0.05, 8, 16]} />
            <meshStandardMaterial color={skinDarkColor} />
          </mesh>
          <mesh position={[0.22, 1.72, 0.32]} rotation={[0, 0, 0.4]}>
            <capsuleGeometry args={[0.002, 0.06, 8, 16]} />
            <meshStandardMaterial color={skinDarkColor} />
          </mesh>
          <mesh position={[0.21, 1.69, 0.32]} rotation={[0, 0, 0.2]}>
            <capsuleGeometry args={[0.002, 0.05, 8, 16]} />
            <meshStandardMaterial color={skinDarkColor} />
          </mesh>

          {/* Raised happy eyebrows */}
          <mesh position={[-0.14, 1.82, 0.34]} rotation={[0, 0, -0.2]}>
            <capsuleGeometry args={[0.015, 0.11, 8, 16]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.14, 1.82, 0.34]} rotation={[0, 0, 0.2]}>
            <capsuleGeometry args={[0.015, 0.11, 8, 16]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>

          {/* Nose */}
          <mesh position={[0, 1.62, 0.38]} castShadow>
            <sphereGeometry args={[0.045, 32, 32]} />
            <meshStandardMaterial color={skinDarkColor} roughness={0.5} />
          </mesh>
          {/* Nostrils */}
          <mesh position={[-0.025, 1.60, 0.40]}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial color="#3d3025" />
          </mesh>
          <mesh position={[0.025, 1.60, 0.40]}>
            <sphereGeometry args={[0.015, 16, 16]} />
            <meshStandardMaterial color="#3d3025" />
          </mesh>

          {/* BIG U-SHAPED HAPPY SMILE - Much more curved and visible */}
          {/* Large curved U-shape smile */}
          <mesh position={[0, 1.42, 0.37]} rotation={[-0.5, 0, 0]} castShadow>
            <torusGeometry args={[0.18, 0.030, 24, 64, Math.PI]} />
            <meshStandardMaterial
              color="#d94545"
              roughness={0.4}
              emissive="#d94545"
              emissiveIntensity={0.1}
            />
          </mesh>

          {/* Bright white teeth - larger and more visible */}
          <mesh position={[0, 1.44, 0.38]} rotation={[-0.2, 0, 0]} castShadow>
            <boxGeometry args={[0.24, 0.040, 0.025]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.1}
              emissive="#ffffff"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Individual teeth separations - more visible */}
          <mesh position={[-0.08, 1.44, 0.395]}>
            <boxGeometry args={[0.008, 0.040, 0.012]} />
            <meshStandardMaterial color="#e8e8e8" />
          </mesh>
          <mesh position={[-0.04, 1.44, 0.395]}>
            <boxGeometry args={[0.008, 0.040, 0.012]} />
            <meshStandardMaterial color="#e8e8e8" />
          </mesh>
          <mesh position={[0.04, 1.44, 0.395]}>
            <boxGeometry args={[0.008, 0.040, 0.012]} />
            <meshStandardMaterial color="#e8e8e8" />
          </mesh>
          <mesh position={[0.08, 1.44, 0.395]}>
            <boxGeometry args={[0.008, 0.040, 0.012]} />
            <meshStandardMaterial color="#e8e8e8" />
          </mesh>

          {/* Upper lip to frame the smile */}
          <mesh position={[0, 1.53, 0.36]} rotation={[0.2, 0, 0]}>
            <capsuleGeometry args={[0.12, 0.012, 16, 32]} />
            <meshStandardMaterial color="#ff9999" roughness={0.5} />
          </mesh>

          {/* Rosy cheeks removed */}

          {/* Natural Hair - Full coverage */}
          {/* Hair top */}
          <mesh position={[0, 1.92, -0.02]} castShadow>
            <sphereGeometry args={[0.40, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
            <meshStandardMaterial color={hairColor} roughness={0.85} />
          </mesh>

          {/* Hair - Front bangs */}
          <mesh position={[0, 1.84, 0.28]} castShadow>
            <sphereGeometry args={[0.28, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
            <meshStandardMaterial color={hairColor} roughness={0.85} />
          </mesh>

          {/* Hair - Left side */}
          <mesh position={[-0.32, 1.70, 0]} castShadow>
            <sphereGeometry args={[0.20, 64, 64]} />
            <meshStandardMaterial color={hairColor} roughness={0.85} />
          </mesh>

          {/* Hair - Right side */}
          <mesh position={[0.32, 1.70, 0]} castShadow>
            <sphereGeometry args={[0.20, 64, 64]} />
            <meshStandardMaterial color={hairColor} roughness={0.85} />
          </mesh>

          {/* Hair - Back */}
          <mesh position={[0, 1.72, -0.32]} castShadow>
            <sphereGeometry args={[0.28, 64, 64]} />
            <meshStandardMaterial color={hairColor} roughness={0.85} />
          </mesh>

          {/* Hair volume/poof on top */}
          <mesh position={[0, 2.0, -0.05]} castShadow>
            <sphereGeometry args={[0.32, 64, 64]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>

          {/* Ears */}
          <mesh position={[-0.35, 1.65, 0]} rotation={[0, 0, -0.3]} castShadow>
            <sphereGeometry args={[0.08, 32, 32, 0, Math.PI]} />
            <meshStandardMaterial color={skinDarkColor} roughness={0.6} />
          </mesh>
          <mesh position={[0.35, 1.65, 0]} rotation={[0, 0, 0.3]} castShadow>
            <sphereGeometry args={[0.08, 32, 32, 0, Math.PI]} />
            <meshStandardMaterial color={skinDarkColor} roughness={0.6} />
          </mesh>
        </>
      )}

      {/* TORSO */}
      <mesh position={[0, 0.90, 0]} castShadow rotation={[0.1, 0, 0]}>
        <capsuleGeometry args={[0.30, 0.55, 64, 64]} />
        {getClothMaterial(shirtColor)}
      </mesh>

      {/* Shirt collar */}
      {!wireframe && phase === 2 && (
        <mesh position={[0, 1.20, 0.12]}>
          <torusGeometry args={[0.13, 0.03, 16, 32]} />
          <meshStandardMaterial color="#ff5252" roughness={0.8} />
        </mesh>
      )}

      {/* HIPS */}
      <mesh position={[0, 0.48, -0.02]} castShadow>
        <sphereGeometry args={[0.27, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        {getClothMaterial(pantsColor)}
      </mesh>

      {/* LEFT ARM - Extended back in running pose */}
      <group position={[-0.38, 1.10, 0]} rotation={[-0.8, 0, 0.2]}>
        {/* Shoulder */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.11, 64, 64]} />
          {getClothMaterial(shirtColor)}
        </mesh>
        {/* Upper arm */}
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.32, 32, 64]} />
          {getClothMaterial(shirtColor)}
        </mesh>
        {/* Elbow */}
        <mesh position={[0, -0.42, 0]} castShadow>
          <sphereGeometry args={[0.08, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        {/* Forearm */}
        <mesh position={[0, -0.64, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.30, 32, 64]} />
          {getSkinMaterial()}
        </mesh>
        {/* Hand */}
        <group position={[0, -0.85, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.09, 64, 64]} />
            {getSkinMaterial(true)}
          </mesh>
          {/* Fingers */}
          {!wireframe && phase === 2 && (
            <>
              <mesh position={[0, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.06, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
              <mesh position={[0.025, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.07, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
              <mesh position={[-0.025, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.06, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
            </>
          )}
        </group>
      </group>

      {/* RIGHT ARM - Extended forward in running pose */}
      <group position={[0.38, 1.10, 0]} rotation={[0.9, 0, -0.2]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.11, 64, 64]} />
          {getClothMaterial(shirtColor)}
        </mesh>
        <mesh position={[0, -0.22, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.32, 32, 64]} />
          {getClothMaterial(shirtColor)}
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow>
          <sphereGeometry args={[0.08, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        <mesh position={[0, -0.64, 0]} castShadow>
          <capsuleGeometry args={[0.075, 0.30, 32, 64]} />
          {getSkinMaterial()}
        </mesh>
        <group position={[0, -0.85, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.09, 64, 64]} />
            {getSkinMaterial(true)}
          </mesh>
          {!wireframe && phase === 2 && (
            <>
              <mesh position={[0, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.06, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
              <mesh position={[0.025, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.07, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
              <mesh position={[-0.025, -0.08, 0.04]}>
                <capsuleGeometry args={[0.015, 0.06, 8, 16]} />
                {getSkinMaterial(true)}
              </mesh>
            </>
          )}
        </group>
      </group>

      {/* LEFT LEG - Extended back in running pose */}
      <group position={[-0.14, 0.38, 0]} rotation={[-0.7, 0, 0]}>
        {/* Hip joint */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.12, 64, 64]} />
          {getClothMaterial(pantsColor)}
        </mesh>
        {/* Thigh */}
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.45, 32, 64]} />
          {getClothMaterial(pantsColor)}
        </mesh>
        {/* Knee */}
        <mesh position={[0, -0.60, 0]} castShadow>
          <sphereGeometry args={[0.10, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        {/* Calf */}
        <mesh position={[0, -0.85, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.40, 32, 64]} />
          {getSkinMaterial()}
        </mesh>
        {/* Ankle */}
        <mesh position={[0, -1.08, 0]} castShadow>
          <sphereGeometry args={[0.08, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        {/* Shoe */}
        <group position={[0, -1.20, 0.12]}>
          <mesh castShadow>
            <boxGeometry args={[0.16, 0.14, 0.32]} />
            {getClothMaterial(shoesColor)}
          </mesh>
          {/* Sole */}
          {!wireframe && phase === 2 && (
            <mesh position={[0, -0.08, 0]}>
              <boxGeometry args={[0.18, 0.04, 0.34]} />
              <meshStandardMaterial color={shoesSoleColor} roughness={0.9} />
            </mesh>
          )}
        </group>
      </group>

      {/* RIGHT LEG - Extended forward in running pose */}
      <group position={[0.14, 0.38, 0]} rotation={[0.6, 0, 0]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.12, 64, 64]} />
          {getClothMaterial(pantsColor)}
        </mesh>
        <mesh position={[0, -0.32, 0]} castShadow>
          <capsuleGeometry args={[0.12, 0.45, 32, 64]} />
          {getClothMaterial(pantsColor)}
        </mesh>
        <mesh position={[0, -0.60, 0]} castShadow>
          <sphereGeometry args={[0.10, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        <mesh position={[0, -0.85, 0]} castShadow>
          <capsuleGeometry args={[0.09, 0.40, 32, 64]} />
          {getSkinMaterial()}
        </mesh>
        <mesh position={[0, -1.08, 0]} castShadow>
          <sphereGeometry args={[0.08, 64, 64]} />
          {getSkinMaterial()}
        </mesh>
        <group position={[0, -1.20, 0.12]}>
          <mesh castShadow>
            <boxGeometry args={[0.16, 0.14, 0.32]} />
            {getClothMaterial(shoesColor)}
          </mesh>
          {!wireframe && phase === 2 && (
            <mesh position={[0, -0.08, 0]}>
              <boxGeometry args={[0.18, 0.04, 0.34]} />
              <meshStandardMaterial color={shoesSoleColor} roughness={0.9} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  )
}

function Scene({ phase }: { phase: number }) {
  // phase 0: wireframe scan
  // phase 1: processing
  // phase 2: final 3D print
  const wireframe = phase === 0

  return (
    <>
      <PerspectiveCamera makeDefault position={[4, 2.5, 5]} fov={45} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 6}
        target={[0, 1, 0]}
      />

      {/* Realistic lighting setup */}
      <ambientLight intensity={0.4} />

      {/* Main key light */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Fill light */}
      <directionalLight position={[-5, 3, -5]} intensity={0.4} />

      {/* Rim light */}
      <pointLight position={[0, 5, -5]} intensity={0.6} color="#ffffff" />

      {/* Phase-specific lighting */}
      {phase === 0 && (
        <>
          <pointLight position={[3, 2, 3]} intensity={0.8} color="#2563EB" />
          <pointLight position={[-3, 2, -3]} intensity={0.8} color="#06B6D4" />
        </>
      )}

      <RunningChild wireframe={wireframe} phase={phase} />

      {/* Environment lighting */}
      <Environment preset="apartment" />

      {/* Ground plane with shadow */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.2, 0]}
        receiveShadow
      >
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

          {/* Vertical scanning lines */}
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh
              key={`vline-${i}`}
              position={[0, 1 + i * 0.5 - 1.5, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <torusGeometry args={[3, 0.01, 16, 100]} />
              <meshBasicMaterial
                color="#2563EB"
                transparent
                opacity={0.3 - i * 0.05}
              />
            </mesh>
          ))}
        </>
      )}

      {/* Clean grid for other phases */}
      {phase > 0 && (
        <gridHelper args={[12, 24, '#d1d5db', '#f3f4f6']} position={[0, -1.2, 0]} />
      )}

      {/* Minimal scanning particles - only during scan phase */}
      {phase === 0 && (
        <>
          {Array.from({ length: 30 }).map((_, i) => {
            const angle = (i / 30) * Math.PI * 2
            const radius = 2.2
            const height = (i / 30) * 2.5
            return (
              <mesh
                key={`particle-${i}`}
                position={[
                  Math.cos(angle) * radius,
                  height,
                  Math.sin(angle) * radius,
                ]}
              >
                <sphereGeometry args={[0.012, 8, 8]} />
                <meshBasicMaterial
                  color="#2563EB"
                  transparent
                  opacity={0.5}
                />
              </mesh>
            )
          })}
        </>
      )}

      {/* Clean scene - no floating objects */}

      {/* Subtle fog */}
      <fog attach="fog" args={['#f7f8fa', 10, 20]} />
    </>
  )
}

export function EngineeringScene() {
  const [phase, setPhase] = useState(0)

  // Auto-cycle through all 3 phases properly
  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((prev) => {
        const nextPhase = (prev + 1) % 3
        console.log('Phase transition:', prev, '->', nextPhase)
        return nextPhase
      })
    }, 5000) // 5 seconds per phase

    return () => clearInterval(interval)
  }, [])

  const phaseLabels = [
    { label: '3D Scanning', description: 'Capturing every detail digitally' },
    { label: 'CAD Processing', description: 'Refining the digital model' },
    { label: '3D Printed Joy', description: 'Bringing smiles to life' },
  ]

  return (
    <div className="relative w-full h-full">
      <Canvas shadows dpr={[1, 2]}>
        <Scene phase={phase} />
      </Canvas>

      {/* Phase Indicator */}
      <div className="absolute bottom-8 left-8 right-8 bg-background-dark/90 backdrop-blur-sm rounded-lg p-6">
        <div className="flex items-center gap-4 mb-3">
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
        <div className="text-sm font-medium tracking-wider uppercase text-accent-secondary mb-1">
          Step {phase + 1}
        </div>
        <div className="text-xl font-display font-bold text-white mb-1">
          {phaseLabels[phase].label}
        </div>
        <div className="text-white/70 text-sm">
          {phaseLabels[phase].description}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute top-4 right-4 text-xs text-white/50 bg-background-dark/50 backdrop-blur-sm px-3 py-2 rounded-full">
        Drag to rotate
      </div>
    </div>
  )
}
