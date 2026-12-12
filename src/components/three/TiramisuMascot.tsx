import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function noiseTexture(base: string, fleck: string, count = 900) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.08 + Math.random() * 0.22
    ctx.fillStyle = fleck
    const r = Math.random() * 1.8 + 0.3
    ctx.beginPath()
    ctx.arc(Math.random() * 256, Math.random() * 256, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(2, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export function useCocoaParticles(count = 34) {
  return useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 1.05 + Math.random() * 1.5
      const a = Math.random() * Math.PI * 2
      arr[i * 3] = Math.cos(a) * r
      arr[i * 3 + 1] = -0.5 + Math.random() * 2.8
      arr[i * 3 + 2] = Math.sin(a) * r
    }
    return arr
  }, [count])
}

function CocoaDust() {
  const ref = useRef<THREE.Points>(null)
  const positions = useCocoaParticles()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.07
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.05
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#5b3a28" size={0.028} transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  )
}

const LAYERS = [
  { y: -0.66, h: 0.2, r: 0.7, type: 'sponge' },
  { y: -0.44, h: 0.14, r: 0.73, type: 'cream' },
  { y: -0.25, h: 0.2, r: 0.75, type: 'sponge' },
  { y: -0.02, h: 0.14, r: 0.77, type: 'cream' },
  { y: 0.18, h: 0.2, r: 0.78, type: 'sponge' },
  { y: 0.4, h: 0.13, r: 0.79, type: 'cream' },
  { y: 0.57, h: 0.16, r: 0.8, type: 'cocoa' },
] as const

export function LayeredTiramisu({ scale = 1, spin = true }: { scale?: number; spin?: boolean }) {
  const group = useRef<THREE.Group>(null)
  const sponge = useMemo(() => noiseTexture('#c99a68', '#825432', 1100), [])
  const cream = useMemo(() => noiseTexture('#f4e7cd', '#d8c19c', 420), [])
  const cocoa = useMemo(() => noiseTexture('#4a2f22', '#1e120d', 1500), [])

  useFrame((state) => {
    if (!group.current || !spin) return
    group.current.rotation.y = state.clock.elapsedTime * 0.16
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.035
  })

  return (
    <group ref={group} scale={scale}>
      <mesh position={[0, -0.88, 0]} receiveShadow>
        <cylinderGeometry args={[1.02, 1.06, 0.07, 128]} />
        <meshPhysicalMaterial color="#ece0cf" roughness={0.32} metalness={0.12} clearcoat={0.4} />
      </mesh>

      <mesh position={[0, -0.02, 0]} renderOrder={2}>
        <cylinderGeometry args={[0.86, 0.79, 1.62, 128, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.22}
          roughness={0.03}
          metalness={0}
          transmission={0.75}
          thickness={0.3}
          ior={1.45}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {LAYERS.map((layer, i) => (
        <group key={i}>
          <mesh position={[0, layer.y, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[layer.r, layer.r, layer.h, 128]} />
            {layer.type === 'cream' ? (
              <meshPhysicalMaterial map={cream} bumpMap={cream} bumpScale={0.012} roughness={0.38} clearcoat={0.55} clearcoatRoughness={0.25} />
            ) : layer.type === 'cocoa' ? (
              <meshStandardMaterial map={cocoa} bumpMap={cocoa} bumpScale={0.035} roughness={1} />
            ) : (
              <meshStandardMaterial map={sponge} bumpMap={sponge} bumpScale={0.028} roughness={0.92} />
            )}
          </mesh>
          {layer.type !== 'cocoa' && (
            <mesh position={[0, layer.y + layer.h / 2, 0]}>
              <torusGeometry args={[layer.r - 0.01, 0.008, 12, 128]} />
              <meshStandardMaterial color={layer.type === 'cream' ? '#ffffff' : '#7a4b2c'} transparent opacity={0.35} />
            </mesh>
          )}
        </group>
      ))}

      <mesh position={[0, 0.66, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.79, 128]} />
        <meshStandardMaterial map={cocoa} bumpMap={cocoa} bumpScale={0.04} roughness={1} />
      </mesh>
      <CocoaDust />
    </group>
  )
}

export function TiramisuMascot({ scale = 1 }: { scale?: number }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.22
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.8) * 0.04
  })
  return (
    <group ref={group} scale={scale}>
      <LayeredTiramisu scale={0.62} spin={false} />
      <mesh position={[-0.2, 0.92, 0.62]}><sphereGeometry args={[0.055, 24, 24]} /><meshBasicMaterial color="#24140f" /></mesh>
      <mesh position={[0.2, 0.92, 0.62]}><sphereGeometry args={[0.055, 24, 24]} /><meshBasicMaterial color="#24140f" /></mesh>
      <mesh position={[0, 0.79, 0.64]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.12, 0.018, 16, 48, Math.PI]} /><meshBasicMaterial color="#24140f" /></mesh>
    </group>
  )
}

function RendererSetup() {
  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 6, 4]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]} />
      <spotLight position={[-4, 3, -2]} intensity={1.8} angle={0.7} penumbra={0.8} color="#ffd9b0" />
      <pointLight position={[0, -2, 3]} intensity={0.7} color="#ffffff" />
      <Environment preset="studio" />
      <ContactShadows position={[0, -0.94, 0]} opacity={0.3} scale={5} blur={2.4} far={3} color="#3b2418" />
    </>
  )
}

export function ProductPreview3D({ accent = '#c2472e' }: { accent?: string }) {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0.45, 4.1], fov: 36 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12 }}
    >
      <pointLight position={[-3, 1, -2]} intensity={1.2} color={accent} />
      <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.32}>
        <LayeredTiramisu scale={0.92} />
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
      <RendererSetup />
    </Canvas>
  )
}
