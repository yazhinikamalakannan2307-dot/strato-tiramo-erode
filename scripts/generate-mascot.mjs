import fs from 'node:fs'
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'

globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    Promise.resolve().then(() => blob.arrayBuffer()).then((buffer) => {
      this.result = buffer
      this.onloadend?.()
    })
  }
  readAsDataURL(blob) {
    Promise.resolve().then(() => blob.arrayBuffer()).then((buffer) => {
      this.result = `data:${blob.type || 'application/octet-stream'};base64,${Buffer.from(buffer).toString('base64')}`
      this.onloadend?.()
    })
  }
}

const scene = new THREE.Scene()
scene.name = 'STRATO Tiramisu Mascot'
const root = new THREE.Group()
root.name = 'Mascot'
scene.add(root)

const mat = (color, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness })
const layers = [
  [-0.45, 0.22, 0.62, '#c99a68'],
  [-0.22, 0.16, 0.65, '#f4e7cd'],
  [0, 0.22, 0.68, '#b98656'],
  [0.23, 0.15, 0.7, '#f4e7cd'],
  [0.42, 0.18, 0.72, '#a9784a'],
]
for (const [y, h, r, color] of layers) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), mat(color))
  mesh.position.y = y
  root.add(mesh)
}
const cocoa = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.73, 0.06, 48), mat('#4a2f22', 1))
cocoa.position.y = 0.54
root.add(cocoa)

const cup = new THREE.Mesh(
  new THREE.CylinderGeometry(0.8, 0.72, 1.5, 48, 1, true),
  new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.24, roughness: 0.1, side: THREE.DoubleSide }),
)
cup.position.y = 0
root.add(cup)

const eyeGeo = new THREE.SphereGeometry(0.07, 20, 20)
const eyeMat = mat('#171512', 0.3)
for (const [name, x] of [['EyeL', -0.2], ['EyeR', 0.2]]) {
  const eye = new THREE.Mesh(eyeGeo, eyeMat)
  eye.name = name
  eye.position.set(x, 0.22, 0.66)
  root.add(eye)
}
const smile = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 12, 32, Math.PI), mat('#171512', 0.3))
smile.rotation.z = Math.PI
smile.position.set(0, 0.04, 0.69)
root.add(smile)

const idle = new THREE.AnimationClip('Idle Float', 2.4, [
  new THREE.VectorKeyframeTrack('Mascot.position', [0, 1.2, 2.4], [0, 0, 0, 0, 0.13, 0, 0, 0, 0]),
  new THREE.QuaternionKeyframeTrack('Mascot.quaternion', [0, 1.2, 2.4], [
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.12, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.12, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.12, 0)).toArray(),
  ]),
])
const blink = new THREE.AnimationClip('Blink', 3, [
  new THREE.VectorKeyframeTrack('EyeL.scale', [0, 0.9, 1, 1.1, 3], [1, 1, 1, 1, 0.08, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]),
  new THREE.VectorKeyframeTrack('EyeR.scale', [0, 0.9, 1, 1.1, 3], [1, 1, 1, 1, 0.08, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]),
])

const wave = new THREE.AnimationClip('Wave', 1.8, [
  new THREE.QuaternionKeyframeTrack('Mascot.quaternion', [0, 0.45, 0.9, 1.35, 1.8], [
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.28, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.28, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.28, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.28, 0)).toArray(),
    ...new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.28, 0)).toArray(),
  ]),
  new THREE.VectorKeyframeTrack('Mascot.position', [0, 0.9, 1.8], [0, 0, 0, 0.08, 0.06, 0, 0, 0, 0]),
])

const exporter = new GLTFExporter()
exporter.parse(
  scene,
  (result) => {
    const out = 'public/assets/models/strato-mascot.glb'
    fs.writeFileSync(out, Buffer.from(result))
    console.log('wrote', out, fs.statSync(out).size, 'bytes')
  },
  (error) => { console.error(error); process.exit(1) },
  { binary: true, animations: [idle, blink, wave] },
)
