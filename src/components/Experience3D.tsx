import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import * as THREE from 'three'
import { LayeredTiramisu } from './three/TiramisuMascot'

gsap.registerPlugin(ScrollTrigger)

function Scene({ progress }: { progress: { current: number } }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    const p = progress.current
    group.current.rotation.y = p * Math.PI * 2 + state.clock.elapsedTime * 0.08
    group.current.position.y = -0.08 + Math.sin(state.clock.elapsedTime * 0.8) * 0.035
    group.current.scale.setScalar(0.94 + p * 0.22)
  })
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 6, 5]} intensity={2.8} castShadow shadow-mapSize={[2048, 2048]} />
      <spotLight position={[-4, 3, -2]} intensity={2} angle={0.7} penumbra={0.9} color="#ffd6b0" />
      <pointLight position={[0, -2, 3]} intensity={0.8} />
      <EnvironmentLight />
      <Float speed={1} rotationIntensity={0.12} floatIntensity={0.28}>
        <group ref={group}><LayeredTiramisu scale={0.95} spin={false} /></group>
      </Float>
    </>
  )
}

function EnvironmentLight() {
  return <directionalLight position={[-3, -1, -4]} intensity={0.6} color="#ffffff" />
}

export default function Experience3D() {
  const progress = useRef(0)
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!section.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tween = gsap.to(progress, {
      current: 1,
      ease: 'none',
      scrollTrigger: { trigger: section.current, start: 'top top', end: 'bottom top', scrub: 1 },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [])

  return (
    <section ref={section} className="relative h-[175vh] bg-[#1b1715]" aria-label="Interactive 3D tiramisu experience">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute -right-40 top-0 h-[38rem] w-[38rem] rounded-full bg-[#c2472e]/12 blur-3xl" />
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 sm:px-8 lg:px-12">
          <div className="max-w-md text-[#f3eee7]">
            <p className="mono-label text-[#e07a5f]">LAYER BY LAYER</p>
            <h2 className="font-display mt-5 text-5xl leading-[0.98] sm:text-6xl">See what makes it special.</h2>
            <p className="mt-6 text-sm leading-relaxed text-white/60">Scroll to rotate the dessert. Every layer is built with intention — sponge, cream, sponge, cream, cocoa.</p>
            <ol className="mt-9 space-y-3 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.16em] text-white/55">
              {[['01', 'Espresso sponge', '#c99a68'], ['02', 'Fresh mascarpone', '#f4e7cd'], ['03', 'Cocoa finish', '#4a2f22']].map(([n, label, color]) => (
                <li key={n} className="flex items-center gap-3"><span className="text-white/30">{n}</span><span className="h-2 w-2 rounded-full" style={{ background: color }} />{label}</li>
              ))}
            </ol>
          </div>
          <div className="absolute inset-y-0 right-0 hidden w-1/2 md:block" aria-hidden="true">
            <Canvas
              dpr={[1, 2]}
              shadows
              camera={{ position: [0, 0, 4.5], fov: 38 }}
              gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15 }}
            >
              <Scene progress={progress} />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  )
}
