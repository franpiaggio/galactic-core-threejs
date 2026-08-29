import * as THREE from 'three'
import { ImprovedNoise } from './noise.js'
import { randomBtw, randomFromList } from './utils.js'

const NOISE_PRESETS = [
  [0.1, 0.8],
  [0.1, 0.2],
  [0.12, 0.22],
  [0.5, 0.4],
  [0.1, 0.9],
  [0.2, 1],
  [0.2, 2],
  [0.4, 1],
  [0.8, 1],
]

export function createTubeField() {
  const radius = randomBtw(0.5, 12)
  const length = randomFromList([350, 650])
  const radialSegments = randomFromList([250, 350, 500, 800])
  const speed = randomFromList([0.4, 0.5, 0.8])

  const [noiseFreq, noiseAmp] = randomFromList(NOISE_PRESETS)
  const hueNoiseFreq = randomFromList([0.008, 0.01])

  const source = new THREE.CylinderGeometry(radius, radius, length, radialSegments, 2500, true)
  const vertices = source.attributes.position

  const noise = new ImprovedNoise()
  const colors = []
  const p = new THREE.Vector3()
  const v = new THREE.Vector3()
  const color = new THREE.Color()

  for (let i = 0; i < vertices.count; i++) {
    p.fromBufferAttribute(vertices, i)
    v.copy(p)

    const displacement = noise.noise(v.x * noiseFreq, v.y * noiseFreq, v.z)
    v.addScaledVector(p, displacement * noiseAmp)
    vertices.setXYZ(i, v.x, p.y, v.z)

    const hue = noise.noise(v.x * hueNoiseFreq, v.y * hueNoiseFreq, i * 0.001 * hueNoiseFreq)
    color.setHSL(0.8 - hue, 1, 0.5)
    colors.push(color.r, color.g, color.b)
  }

  const colorAttribute = new THREE.Float32BufferAttribute(colors, 3)
  const material = new THREE.PointsMaterial({ size: 0.000003, vertexColors: true })

  function createSegment(index) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', vertices)
    geometry.setAttribute('color', colorAttribute)

    const points = new THREE.Points(geometry, material)
    points.rotation.x = Math.PI * 0.5
    points.position.z = -length * index

    function update() {
      points.rotation.y -= 0.005
      points.position.z += speed * 0.25

      if (points.position.z > length) {
        points.position.z = -length
      }
    }

    return { points, update }
  }

  return [createSegment(0), createSegment(1)]
}
