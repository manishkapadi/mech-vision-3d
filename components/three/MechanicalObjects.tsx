'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* Polished-steel palette. metalness 1 needs an environment map to reflect —
   without one these render near-black. */
const BRIGHT = { color: '#e4e9ed', metalness: 1, roughness: 0.08 }
const STEEL = { color: '#c3cad1', metalness: 1, roughness: 0.16 }
const BODY = { color: '#a3acb5', metalness: 1, roughness: 0.22 }
const MID = { color: '#848e98', metalness: 1, roughness: 0.3 }
const DARK = { color: '#4e565e', metalness: 1, roughness: 0.4 }

type Mat = typeof STEEL

function Gear({
  radius,
  teeth,
  thickness = 0.34,
  bore = 0,
  mat = STEEL,
}: {
  radius: number
  teeth: number
  thickness?: number
  bore?: number
  mat?: Mat
}) {
  const toothWidth = ((2 * Math.PI * radius) / teeth) * 0.55

  return (
    <group>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, thickness, 48]} />
        <meshStandardMaterial {...mat} />
      </mesh>

      {Array.from({ length: teeth }).map((_, i) => {
        const a = (i / teeth) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * (radius + 0.08), 0, Math.sin(a) * (radius + 0.08)]}
            rotation={[0, -a, 0]}
            castShadow
          >
            <boxGeometry args={[0.2, thickness, toothWidth]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        )
      })}

      {bore > 0 && (
        <mesh>
          <cylinderGeometry args={[bore, bore, thickness + 0.04, 24]} />
          <meshStandardMaterial {...DARK} />
        </mesh>
      )}
    </group>
  )
}

function BoltCircle({ count, radius, mat = DARK }: { count: number; radius: number; mat?: Mat }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2
        return (
          <mesh key={i} position={[0, Math.cos(a) * radius, Math.sin(a) * radius]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.26, 6]} />
            <meshStandardMaterial {...mat} />
          </mesh>
        )
      })}
    </>
  )
}

/* ============ 1. Planetary gear assembly ============ */
export function PlanetaryGearbox() {
  const sun = useRef<THREE.Group>(null)
  const carrier = useRef<THREE.Group>(null)

  useFrame((_, dt) => {
    if (sun.current) sun.current.rotation.y += dt * 1.1
    if (carrier.current) carrier.current.rotation.y -= dt * 0.38
  })

  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <torusGeometry args={[2.05, 0.26, 20, 64]} />
        <meshStandardMaterial {...BODY} />
      </mesh>

      {Array.from({ length: 30 }).map((_, i) => {
        const a = (i / 30) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 1.76, 0, Math.sin(a) * 1.76]}
            rotation={[0, -a, 0]}
            castShadow
          >
            <boxGeometry args={[0.22, 0.34, 0.2]} />
            <meshStandardMaterial {...BODY} />
          </mesh>
        )
      })}

      <group ref={sun}>
        <Gear radius={0.56} teeth={12} thickness={0.42} bore={0.17} mat={MID} />
      </group>

      <group ref={carrier}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2
          return (
            <group key={i} position={[Math.cos(a) * 1.18, 0, Math.sin(a) * 1.18]}>
              <Gear radius={0.48} teeth={11} thickness={0.38} bore={0.13} />
            </group>
          )
        })}
      </group>
    </group>
  )
}

/* ============ 2. Industrial valve with flanges ============ */
export function IndustrialValve() {
  const wheel = useRef<THREE.Group>(null)

  useFrame((_, dt) => {
    if (wheel.current) wheel.current.rotation.y += dt * 0.6
  })

  return (
    <group position={[0, -0.3, 0]}>
      <mesh scale={[1, 0.88, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.78, 48, 48]} />
        <meshStandardMaterial {...BODY} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.05, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.95, 32]} />
            <meshStandardMaterial {...STEEL} />
          </mesh>
          <mesh position={[side * 1.55, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.6, 0.6, 0.17, 40]} />
            <meshStandardMaterial {...STEEL} />
          </mesh>
          <group position={[side * 1.55, 0, 0]}>
            <BoltCircle count={6} radius={0.44} />
          </group>
        </group>
      ))}

      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.42, 0.62, 32]} />
        <meshStandardMaterial {...STEEL} />
      </mesh>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 0.72, 20]} />
        <meshStandardMaterial {...DARK} />
      </mesh>

      <group ref={wheel} position={[0, 1.6, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.46, 0.07, 14, 40]} />
          <meshStandardMaterial {...BRIGHT} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, (i / 4) * Math.PI * 2, 0]} castShadow>
            <boxGeometry args={[0.9, 0.05, 0.06]} />
            <meshStandardMaterial {...BRIGHT} />
          </mesh>
        ))}
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.14, 16]} />
          <meshStandardMaterial {...DARK} />
        </mesh>
      </group>
    </group>
  )
}

/* ============ 3. Engine piston and crankshaft ============ */
export function PistonCrank() {
  const piston = useRef<THREE.Group>(null)
  const rod = useRef<THREE.Mesh>(null)
  const crank = useRef<THREE.Group>(null)

  const throwR = 0.58
  const rodLen = 1.75

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 1.7
    const pinX = Math.sin(t) * throwR
    const pinY = Math.cos(t) * throwR
    const pistonY = pinY + Math.sqrt(rodLen * rodLen - pinX * pinX)

    if (crank.current) crank.current.rotation.z = -t
    if (piston.current) piston.current.position.y = pistonY
    if (rod.current) {
      rod.current.position.set((pinX + 0) / 2, (pinY + pistonY) / 2, 0)
      rod.current.rotation.z = Math.atan2(pistonY - pinY, -pinX) - Math.PI / 2
    }
  })

  return (
    <group position={[0, -0.85, 0]}>
      <mesh position={[0, 1.95, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.62, 1.7, 40, 1, true]} />
        <meshStandardMaterial {...STEEL} side={THREE.DoubleSide} transparent opacity={0.32} />
      </mesh>

      <group ref={piston}>
        <mesh castShadow>
          <cylinderGeometry args={[0.55, 0.55, 0.62, 36]} />
          <meshStandardMaterial {...MID} />
        </mesh>
        {[0.18, 0.04, -0.1].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.55, 0.035, 10, 36]} />
            <meshStandardMaterial {...DARK} />
          </mesh>
        ))}
      </group>

      <mesh ref={rod} castShadow>
        <capsuleGeometry args={[0.1, rodLen - 0.2, 10, 24]} />
        <meshStandardMaterial {...STEEL} />
      </mesh>

      <group ref={crank}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.78, 0.78, 0.26, 40]} />
          <meshStandardMaterial {...BODY} />
        </mesh>
        <mesh position={[0, throwR, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.15, 0.5, 24]} />
          <meshStandardMaterial {...BRIGHT} />
        </mesh>
        <mesh position={[0, -0.34, 0]} castShadow>
          <boxGeometry args={[0.42, 0.7, 0.3]} />
          <meshStandardMaterial {...DARK} />
        </mesh>
      </group>
    </group>
  )
}

/* ============ 4. Turbine impeller ============ */
export function TurbineImpeller() {
  const spin = useRef<THREE.Group>(null)

  useFrame((_, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 1.4
  })

  const blades = 9

  return (
    <group ref={spin}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.5, 0.62, 1.05, 40]} />
        <meshStandardMaterial {...BODY} />
      </mesh>
      <mesh position={[0, 0.58, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.5, 24]} />
        <meshStandardMaterial {...DARK} />
      </mesh>

      {Array.from({ length: blades }).map((_, i) => {
        const a = (i / blades) * Math.PI * 2
        return (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[1.0, 0, 0]} rotation={[0, -0.55, 0.42]} castShadow receiveShadow>
              <boxGeometry args={[1.25, 0.72, 0.09]} />
              <meshStandardMaterial {...STEEL} />
            </mesh>
          </group>
        )
      })}

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.42, 0]} castShadow>
        <torusGeometry args={[1.62, 0.1, 14, 56]} />
        <meshStandardMaterial {...MID} />
      </mesh>
    </group>
  )
}

/* ============ 5. Robotic arm joint ============ */
export function RoboticArm() {
  const shoulder = useRef<THREE.Group>(null)
  const elbow = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (shoulder.current) shoulder.current.rotation.z = -0.5 + Math.sin(t * 0.7) * 0.32
    if (elbow.current) elbow.current.rotation.z = 0.9 + Math.sin(t * 0.7 + 1.1) * 0.45
  })

  return (
    <group position={[0, -1.3, 0]}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 1.05, 0.3, 40]} />
        <meshStandardMaterial {...DARK} />
      </mesh>
      <mesh position={[0, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.52, 0.72, 32]} />
        <meshStandardMaterial {...BODY} />
      </mesh>

      <group ref={shoulder} position={[0, 0.85, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.62, 28]} />
          <meshStandardMaterial {...BRIGHT} />
        </mesh>

        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.44, 1.6, 0.44]} />
          <meshStandardMaterial {...STEEL} />
        </mesh>

        <group ref={elbow} position={[0, 1.58, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.54, 28]} />
            <meshStandardMaterial {...BRIGHT} />
          </mesh>

          <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.34, 1.3, 0.34]} />
            <meshStandardMaterial {...MID} />
          </mesh>

          <group position={[0, 1.35, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.4, 0.22, 0.4]} />
              <meshStandardMaterial {...DARK} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} position={[s * 0.16, 0.3, 0]} rotation={[0, 0, s * 0.18]} castShadow>
                <boxGeometry args={[0.1, 0.44, 0.22]} />
                <meshStandardMaterial {...STEEL} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  )
}
