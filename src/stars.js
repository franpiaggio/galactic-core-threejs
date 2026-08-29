import * as THREE from 'three'
import { randomBtw, randomFromList, palette, randomPointInSphere } from './utils.js'
import vertexShader from './shaders/star.vert.glsl?raw'
import fragmentShader from './shaders/star.frag.glsl?raw'

const FIELD_RADIUS = 20
const COLORED_STAR_CHANCE = 0.15

export function createStars({ count, time, pixelRatio }) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const showRays = new Float32Array(count)
  const raysMult = new Float32Array(count)

  const color = new THREE.Color()

  for (let i = 0; i < count; i++) {
    const i3 = i * 3

    const point = randomPointInSphere(FIELD_RADIUS)
    positions[i3] = point.x
    positions[i3 + 1] = point.y
    positions[i3 + 2] = point.z

    if (Math.random() < COLORED_STAR_CHANCE) {
      color.set(randomFromList(randomFromList(palette)))
    } else {
      color.set(0xffffff)
    }

    colors[i3] = color.r
    colors[i3 + 1] = color.g
    colors[i3 + 2] = color.b

    scales[i] = randomBtw(0.1, 3)
    showRays[i] = Math.random()
    raysMult[i] = randomBtw(0.1, 5)
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
  geometry.setAttribute('showRays', new THREE.BufferAttribute(showRays, 1))
  geometry.setAttribute('raysMult', new THREE.BufferAttribute(raysMult, 1))

  const material = new THREE.ShaderMaterial({
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    transparent: false,
    uniforms: {
      uTime: { value: time },
      uSize: { value: 50 * pixelRatio },
    },
    vertexShader,
    fragmentShader,
  })

  return { points: new THREE.Points(geometry, material), material }
}
