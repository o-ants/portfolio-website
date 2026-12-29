const vertexSource = `
precision mediump float;
attribute vec2 aHome;
attribute vec3 aSeed;
uniform float uProgress;
varying vec2 vUv;
varying float vAlpha;
varying float vColorDelay;

void main() {
  float spread = pow(1.0 - abs(2.0 * uProgress - 1.0), .68);
  float heading = aSeed.x * 6.283185;
  vec2 scatter = vec2(cos(heading), sin(heading));
  vec2 direction = normalize(aHome + scatter * .62 + vec2(.001));
  float reach = .26 + aSeed.y * .72;
  float travel = spread * (.82 + aSeed.z * .18);
  vec2 point = aHome * (1.0 - .24 * travel)
    + (direction * reach + scatter * .28) * travel;
  float band = clamp(.5 + aHome.x * .27 - aHome.y * .24, 0.0, 1.0);
  gl_Position = vec4(point, 0.0, 1.0);
  gl_PointSize = mix(5.6, 2.4 + aSeed.z * 2.7, travel);
  vUv = vec2(aHome.x, -aHome.y) * .5 + .5;
  vColorDelay = band * .08;
  vAlpha = smoothstep(0.0, .13, uProgress) * smoothstep(0.0, .13, 1.0 - uProgress)
    * mix(1.0, .58 + aSeed.y * .38, travel);
}
`

const fragmentSource = `
precision mediump float;
uniform sampler2D uAvatar;
uniform sampler2D uPhoto;
uniform float uProgress;
varying vec2 vUv;
varying float vAlpha;
varying float vColorDelay;

void main() {
  vec2 delta = gl_PointCoord - .5;
  float r = dot(delta, delta);
  float edge = 1.0 - smoothstep(.12, .25, r);
  float change = smoothstep(.38 + vColorDelay, .55 + vColorDelay, uProgress);
  vec3 color = mix(texture2D(uAvatar, vUv).rgb, texture2D(uPhoto, vUv).rgb, change);
  gl_FragColor = vec4(color, edge * exp(-4.0 * r) * vAlpha);
}
`

const points: number[] = []
const grid = 126
let seed = 41
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}

for (let row = 0; row < grid; row++) {
  for (let column = 0; column < grid; column++) {
    const x = ((column + random()) / grid) * 2 - 1
    const y = ((row + random()) / grid) * 2 - 1
    if (x * x + y * y < .985) points.push(x, y, random(), random(), random())
  }
}

export function createPortraitParticles(canvas: HTMLCanvasElement, avatar: HTMLImageElement, photo: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true })
  if (!gl) return null
  const program = gl.createProgram()
  if (!program) return null
  const shaders: WebGLShader[] = []
  const textures: WebGLTexture[] = []
  const buffer = gl.createBuffer()
  const dispose = () => {
    shaders.forEach(shader => gl.deleteShader(shader))
    textures.forEach(texture => gl.deleteTexture(texture))
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type)
    if (!shader) { dispose(); return null }
    shaders.push(shader)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { dispose(); return null }
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!buffer || !gl.getProgramParameter(program, gl.LINK_STATUS)) { dispose(); return null }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW)
  for (const [name, count, offset] of [['aHome', 2, 0], ['aSeed', 3, 8]] as const) {
    const location = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location, count, gl.FLOAT, false, 20, offset)
  }
  for (const [unit, image, uniform] of [[0, avatar, 'uAvatar'], [1, photo, 'uPhoto']] as const) {
    const texture = gl.createTexture()
    if (!texture) { dispose(); return null }
    textures.push(texture)
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.uniform1i(gl.getUniformLocation(program, uniform), unit)
  }

  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const progress = gl.getUniformLocation(program, 'uProgress')
  return {
    dispose,
    draw(amount: number) {
      if (gl.isContextLost()) return false
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(progress, amount)
      gl.drawArrays(gl.POINTS, 0, points.length / 5)
      return true
    },
  }
}
