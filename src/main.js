import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js'

import { createStars } from './stars.js'
import { createTubeField } from './tube.js'
import { randomBtw, randomFromList } from './utils.js'

const canvas = document.querySelector('canvas.webgl')

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}

const scene = new THREE.Scene()
const clock = new THREE.Clock()

const camera = new THREE.PerspectiveCamera(
  randomFromList([75, 85]),
  sizes.width / sizes.height,
  0.1,
  100
)
camera.position.set(0, 0, randomFromList([1, 4]))
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.enablePan = false
controls.enableZoom = false
controls.enableDamping = true

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true,
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const renderTarget = new THREE.WebGLRenderTarget(1920, 1080, {
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  format: THREE.RGBAFormat,
})

const composer = new EffectComposer(renderer, renderTarget)
composer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
composer.setSize(sizes.width, sizes.height)
composer.addPass(new RenderPass(scene, camera))

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(sizes.width, sizes.height),
  1.5,
  0.4,
  100
)
bloomPass.strength = randomFromList([3, 4, 4.3])
bloomPass.radius = randomBtw(1, 1.5)
bloomPass.threshold = 0.000001
composer.addPass(bloomPass)

composer.addPass(
  new BokehPass(scene, camera, {
    focus: 2.0,
    aperture: 0.00001,
    maxblur: 0.006,
    width: sizes.width,
    height: sizes.height,
  })
)

const stars = createStars({
  count: Math.round(randomBtw(20000, 30000)),
  time: 0,
  pixelRatio: renderer.getPixelRatio(),
})
scene.add(stars.points)

const tubes = createTubeField()
tubes.forEach((tube) => scene.add(tube.points))

const STARS_ROTATION_SPEED = 0.00002

function tick() {
  const elapsedTime = clock.getElapsedTime()

  stars.material.uniforms.uTime.value = elapsedTime * 0.05
  stars.points.rotation.y += STARS_ROTATION_SPEED

  tubes.forEach((tube) => tube.update())

  controls.update()
  composer.render()

  window.requestAnimationFrame(tick)
}

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  composer.setSize(sizes.width, sizes.height)
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

window.addEventListener('keydown', (event) => {
  if (event.key !== 'd') return

  const link = document.createElement('a')
  link.setAttribute('href', canvas.toDataURL())
  link.setAttribute('download', `galactic-core-${Date.now()}.png`)
  link.click()
})

tick()
