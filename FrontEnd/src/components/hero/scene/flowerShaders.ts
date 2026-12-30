/*
 * Shaderele florilor: programe mici care rulează pe placa video. Formulele și valorile sunt
 * cele din prototip, neschimbate; aici au doar nume și explicații.
 *
 * Atribute, câte un set pentru fiecare floare:
 *   pos  = x, y, z, mărime
 *   cell = coloana și rândul din foaia de imagini, oglindire, înclinare
 *   len  = cât din tulpină se desenează
 *   bend = îndoirea pe x și z, umbra logo-ului
 */

export const flowerVertexShader = /* glsl */ `
  attribute vec4 pos, cell;
  attribute float len;
  attribute vec3 bend;
  varying vec2 vU, vL;
  varying vec3 vP;
  varying float vS, vF, vT, vH, vK;

  void main() {
    vec3 p = position;
    if (p.y < -.867) p.y = -.867 + (p.y + .867) * len;
    p.x *= cell.z;
    float a = cell.w * smoothstep(-3., -.6, position.y);
    vK = step(9.5, cell.x + (2. - cell.y) * 5.); // 1 = frunză
    p.xy = vec2(p.x - p.y * a, p.y + p.x * a);
    vF = cell.z;
    vH = position.y;
    vL = uv;
    vT = .90 + .10 * fract(pos.x * 7.3 + pos.z * 3.1); // fiecare floare, puțin altă nuanță
    vec3 w = pos.xyz + p * pos.w;
    // Floarea se îndoaie mai mult sus decât jos.
    float h = clamp((position.y + 1.05) / 1.5, 0., 1.4);
    vec2 d = bend.xy * h * h;
    w.x += d.x;
    w.z += d.y;
    w.y -= dot(d, d) * .6;
    vP = w;
    vS = bend.z;
    vU = (cell.xy + vec2(uv.x, uv.y) * .998 + .001) / vec2(5., 3.);
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`;

export const flowerFragmentShader = /* glsl */ `
  uniform sampler2D m;
  varying vec2 vU, vL;
  varying vec3 vP;
  varying float vS, vF, vT, vH, vK;

  void main() {
    // Ușor neclar în spate și foarte aproape, ca la o fotografie.
    float blur = max(smoothstep(-.35, -1.5, vP.z) * 2.6, smoothstep(1.05, 1.6, vP.z) * 1.6) - .6;
    vec4 c = texture2D(m, vU, blur);
    c *= step(vL.y, .996);

    // Umbra moale pe care floarea o lasă peste cele din spate.
    float u = texture2D(m, vU + vec2(-.007 * vF, .013), 4.).a * .55
      + texture2D(m, vU + vec2(-.003 * vF, .006), 2.6).a * .45;
    vec2 mg = smoothstep(vec2(vL.y < .2 ? .25 : 0., -.1), vec2(vL.y < .2 ? .32 : .07, -.05), vL)
      * smoothstep(vec2(vL.y < .2 ? .75 : 1., .955), vec2(vL.y < .2 ? .68 : .93, .87), vL);
    u *= mg.x * mg.y;

    vec3 k = c.rgb / max(c.a, .001);
    float jos = smoothstep(-1.7, -.12, vH);
    k *= mix(vec3(1.), vec3(1.35, 1.42, 1.2), vK);
    k *= mix(vec3(.42, .42, .46), vec3(1.), jos); // tulpina se întunecă spre bază
    k *= 1. - vS * .16; // umbra logo-ului
    k *= vT * 1.09;
    k *= 1. - .16 * smoothstep(.3, -1.2, vP.z); // în spate, puțin mai puțină lumină

    float a = c.a, ua = u * .6 * (1. - a);
    if (a + ua < .01) discard;
    vec3 um = vec3(.10, .05, .15);
    gl_FragColor = vec4(k * a + um * ua, a + ua);
  }
`;

/** Verdele închis din spatele tulpinilor, ca să nu se vadă movul printre ele. */
export const backdropVertexShader = /* glsl */ `
  varying float y;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    y = w.y;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export const backdropFragmentShader = /* glsl */ `
  varying float y;
  void main() {
    gl_FragColor = vec4(
      mix(vec3(.07, .10, .05), vec3(.13, .17, .08), smoothstep(-2.6, -1., y)),
      smoothstep(-.62, -1.02, y)
    );
  }
`;
