'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import {
  PlanetaryGearbox,
  IndustrialValve,
  PistonCrank,
  TurbineImpeller,
  RoboticArm,
} from '@/components/three/MechanicalObjects'

const options = [
  {
    key: 1,
    title: 'Planetary gear assembly',
    blurb: 'Sun gear and three planets meshing inside a toothed ring. Reads instantly as mechanical engineering.',
    camera: [3.4, 3.2, 3.4] as const,
    target: [0, 0, 0] as const,
    Model: PlanetaryGearbox,
  },
  {
    key: 2,
    title: 'Industrial valve with flanges',
    blurb: 'Bolted flanges, pipe stubs and a handwheel. Closest to your real plant and tank model work.',
    camera: [3.6, 2.2, 3.6] as const,
    target: [0, 0.2, 0] as const,
    Model: IndustrialValve,
  },
  {
    key: 3,
    title: 'Engine piston and crankshaft',
    blurb: 'Genuinely reciprocates as the crank turns. The most dynamic of the five.',
    camera: [3.9, 1.6, 3.9] as const,
    target: [0, 0.3, 0] as const,
    Model: PistonCrank,
  },
  {
    key: 4,
    title: 'Turbine impeller',
    blurb: 'Nine pitched blades around a hub inside a shroud ring. The most sculptural option.',
    camera: [3.4, 2.4, 3.4] as const,
    target: [0, 0, 0] as const,
    Model: TurbineImpeller,
  },
  {
    key: 5,
    title: 'Robotic arm joint',
    blurb: 'An articulated two-link arm with a gripper, slowly flexing. Suggests automation and precision.',
    camera: [4.2, 2.0, 4.2] as const,
    target: [0, 0.4, 0] as const,
    Model: RoboticArm,
  },
]

export default function PreviewObjectsPage() {
  return (
    <main className="min-h-screen bg-background-primary px-6 py-12">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-display-small font-display font-bold text-text-primary mb-3">
          Hero object — five options
        </h1>
        <p className="text-body-large text-text-secondary mb-10 max-w-3xl">
          Each is live and rotating, built the same way the current scene is. Drag any of them to
          look around. Tell me the number you want and I&apos;ll wire it into the home page hero and
          delete this page.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {options.map(({ key, title, blurb, camera, target, Model }) => (
            <div
              key={key}
              className="bg-background-secondary rounded-lg overflow-hidden border border-border"
            >
              <div className="h-[340px] bg-gradient-to-b from-[#eef3f7] to-[#dfe7ee]">
                <Canvas shadows dpr={[1, 2]}>
                  <PerspectiveCamera makeDefault position={[...camera]} fov={42} />
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.9}
                    maxPolarAngle={Math.PI / 2.1}
                    minPolarAngle={Math.PI / 7}
                    target={[...target]}
                  />

                  <Environment preset="studio" />
                  <ambientLight intensity={0.25} />
                  <directionalLight
                    position={[5, 8, 5]}
                    intensity={1.2}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                  />
                  <directionalLight position={[-5, 3, -5]} intensity={0.4} />

                  <Model />

                  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.65, 0]} receiveShadow>
                    <planeGeometry args={[24, 24]} />
                    <shadowMaterial transparent opacity={0.22} />
                  </mesh>
                </Canvas>
              </div>

              <div className="p-5 space-y-2">
                <div className="text-xs font-medium tracking-wider uppercase text-accent-primary">
                  Option {key}
                </div>
                <h2 className="text-heading-small font-display font-semibold text-text-primary">
                  {title}
                </h2>
                <p className="text-body-medium text-text-secondary">{blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
