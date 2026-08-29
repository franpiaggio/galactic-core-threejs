uniform float uTime;
uniform float uSize;

attribute float aScale;
attribute float showRays;
attribute float raysMult;

varying vec3 vColor;
varying float vShowRays;
varying float vRaysMult;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;

  gl_PointSize = uSize * aScale;

  if (showRays > 0.992) {
    gl_PointSize += uSize * aScale * raysMult;
  }

  gl_PointSize *= (1.0 / -viewPosition.z);

  vColor = color;
  vShowRays = showRays;
  vRaysMult = raysMult;
}
