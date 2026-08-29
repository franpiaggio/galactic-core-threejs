import * as THREE from 'three'

export function mapRange(value, a, b, c, d) {
  value = (value - a) / (b - a)
  return c + value * (d - c)
}

export function randomBtw(a, b) {
  return mapRange(Math.random(), 0, 1, a, b)
}

export function randomFromList(items) {
  return items[Math.floor(Math.random() * items.length)]
}

export function shuffle(array) {
  let currentIndex = array.length
  let randomIndex

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex--
    ;[array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]]
  }

  return array
}

export function randomPointInSphere(radius) {
  const x = randomBtw(-1, 1)
  const y = randomBtw(-1, 1)
  const z = randomBtw(-1, 1)
  const norm = 1 / Math.sqrt(x * x + y * y + z * z)

  return new THREE.Vector3(x * norm * radius, y * norm * radius, z * norm * radius)
}

export const palette = [
  ['#845EC2', '#D65DB1', '#FF6F91', '#FF9671'],
  [0xef476f, 0xffd166, 0x06d6a0, 0x118ab2],
  [0xf08080, 0xf4978e, 0xffdab9, 0xe5383b],
  [0x5800ff, 0x5800ff, 0x72ffff, 0x00d7ff],
  [0x7678ed, 0x3d348b],
  [0x7678ed, 0x3d348b, 0xf35b04],
  [0xfe938c, 0xe6b89c, 0xead2ac, 0x9cafb7, 0x4281a4],
  [0xffe66d, 0xff6b6b, 0xf7fff7, 0x4ecdc4, 0x1a535c],
  [0x6667ab, 0xcc2936, 0xf1bf98, 0xeee5e9, 0x580aff, 0x86a59c],
  [0x143f6b, 0xf55353, 0xfeb139, 0xf6f54d],
  [0x7579e7, 0x9ab3f5, 0xa3d8f4, 0xa3d8f4],
  [0x851de0, 0xaa26da, 0xc355f5, 0xf1fa3c],
  [0xff5d9e, 0x8f71ff, 0x82acff, 0x8bffff],
  [0xd34848, 0xff8162, 0xffcd60, 0xffcd60, 0xfffa67],
  [0x35013f, 0xb643cd, 0xffcd60, 0xa91079],
  [0x7c83fd, 0x96baff, 0x7dedff, 0x88fff7],
  [0xff9090, 0xffcf7f, 0xfffa62, 0x89c4ff],
]
