import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, useAnimations, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export function AnimatedModel({ url, clip, scale = 1, pointer }: { url: string; clip?: string; scale?: number; pointer?: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null)
  const { scene, animations } = useGLTF(url)
  const clone = useMemo(() => scene.clone(true), [scene])
  const { actions, names } = useAnimations(animations, group)

  useEffect(() => {
    if (!clip) return
    const chosen = names.includes(clip) ? clip : names[0]
    const action = actions[chosen]
    if (!action) return
    action.reset().fadeIn(0.35).play()
    return () => { action.fadeOut(0.25) }
  }, [actions, names, clip])

  useFrame((_, delta) => {
    if (!group.current || !pointer?.current) return
    const targetY = pointer.current.x * 0.7
    const targetX = pointer.current.y * 0.35
    const ease = 1 - Math.exp(-delta * 6)
    group.current.rotation.y += (targetY - group.current.rotation.y) * ease
    group.current.rotation.x += (targetX - group.current.rotation.x) * ease
  })

  return <group ref={group} scale={scale}><primitive object={clone} /></group>
}

export function AnimatedModelCard({ url, title, scale = 1, clip }: { url: string; title: string; scale?: number; clip?: string }) {
  const pointer = useRef({ x: 0, y: 0 })
  return (
    <article className="border border-white/15 bg-white/[0.03]">
      <div
        className="h-[20rem] sm:h-[24rem]"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect()
          pointer.current.x = (event.clientX - rect.left) / rect.width * 2 - 1
          pointer.current.y = (event.clientY - rect.top) / rect.height * 2 - 1
        }}
        onPointerLeave={() => { pointer.current.x = 0; pointer.current.y = 0 }}
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0.2, 3.8], fov: 38 }} gl={{ alpha: true, antialias: true }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.1 }}>
          <ambientLight intensity={1.25} />
          <directionalLight position={[3, 5, 4]} intensity={2.4} />
          <spotLight position={[-3, 3, -2]} intensity={1.6} angle={0.7} penumbra={0.8} color="#ffd9b0" />
          <Suspense fallback={null}>
            <AnimatedModel url={url} clip={clip} scale={scale} pointer={pointer} />
          </Suspense>
          <Environment preset="studio" />
          <ContactShadows position={[0, -1, 0]} opacity={0.28} scale={4} blur={2.2} far={2.5} color="#000000" />
        </Canvas>
      </div>
      <div className="border-t border-white/15 p-5">
        <h3 className="font-display text-2xl text-[#f7f0e4]">{title}</h3>
      </div>
    </article>
  )
}
