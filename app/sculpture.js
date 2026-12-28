import * as T from "three";

// Each edge follows a different cubic path. The web between the paths
// makes a continuous folded ribbon, with a thin rolled rim on both edges.
function ribbon() {
  const edges = [
    [
      [-1.7, 0.55, 0.17],
      [-1.29, 1.37, 0.08],
    ],
    [
      [-1.1, 0.82, 0.26],
      [-0.7, 1.68, 0.13],
    ],
    [
      [0.36, 0.48, -0.64],
      [0.77, 1.64, -0.62],
    ],
    [
      [0.86, 0.68, -0.56],
      [1.18, 1.34, -0.24],
    ],
    [
      [1.26, 0.84, -0.496],
      [1.59, 1.04, 0.14],
    ],
    [
      [0.53, 0.76, 0.32],
      [1.23, 0.54, 0.49],
    ],
    [
      [-0.06, 0.33, 0.43],
      [0.65, 0.08, 0.51],
    ],
    [
      [-0.65, -0.1, 0.54],
      [0.07, -0.38, 0.53],
    ],
    [
      [-1.6, -0.69, 0.2],
      [-1.17, -0.96, 0.32],
    ],
    [
      [-1.26, -1.13, -0.22],
      [-0.8, -0.77, -0.35],
    ],
    [
      [-0.92, -1.57, -0.64],
      [-0.43, -0.58, -1.02],
    ],
    [
      [0.04, -1.5, -0.49],
      [0.11, -0.57, -0.34],
    ],
    [
      [0.49, -1.38, -0.31],
      [0.55, -0.51, -0.27],
    ],
    [
      [0.94, -1.26, -0.13],
      [0.99, -0.45, -0.2],
    ],
    [
      [1.22, -1.01, 0.16],
      [1.38, -0.31, 0.21],
    ],
    [
      [1.43, -1.18, 0.29],
      [1.72, -0.53, 0.41],
    ],
  ];
  const paths = [0, 1].map((i) => {
    const c = new T.CurvePath();
    for (let j = 0; j < edges.length - 1; j += 3)
      c.add(
        new T.CubicBezierCurve3(
          ...edges.slice(j, j + 4).map((e) => new T.Vector3(...e[i])),
        ),
      );
    return c.curves;
  });
  const pos = [],
    uv = [],
    idx = [],
    n = 500,
    m = 64;
  for (let i = 0; i <= n; i++) {
    const k = Math.min(4, Math.floor(i / 100)),
      t = i / 100 - k;
    const [a, b] = paths.map((c) => c[k].getPoint(t));
    const dir = paths[0][k]
      .getTangent(t)
      .lerp(paths[1][k].getTangent(t), 0.5)
      .normalize();
    const depth = new T.Vector3()
      .crossVectors(dir, b.clone().sub(a))
      .normalize();
    for (let j = 0; j <= m; j++) {
      const v = j / m;
      const p = a
        .clone()
        .lerp(b, v)
        .addScaledVector(depth, 0.075 * Math.sin(v * Math.PI));
      pos.push(...p.toArray());
      uv.push(i / n, v);
      const x = i * (m + 1) + j;
      if (i * j) idx.push(x - m - 2, x - 1, x, x - m - 2, x, x - m - 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.center();
  return g;
}
const vertexShader = `
varying vec3 N,P; varying vec2 U;
void main(){
 U=uv; N=normalMatrix*normal;
 vec4 p=modelViewMatrix*vec4(position,1.);P=p.xyz;
 gl_Position=projectionMatrix*p;
}`;
const fragmentShader = `
varying vec3 N,P; varying vec2 U;
float bell(float v,float w){return exp(-v*v/(w*w));}
void main(){
 vec3 n=normalize(N), view=normalize(-P);
 float f=1.-abs(dot(n,view));
 float x=U.x,y=U.y;
 vec3 r=reflect(-view,n);
 float light=.44+.32*sin(26.*x+2.*y)+.15*cos(y*5.-9.*x)+.09*sin(13.*x);
 float shade=1.-.72*bell(x-.146,.066)-.82*bell(x-.705,.085);
 vec3 ink=vec3(.004,.01,.09),blue=vec3(.08,.14,1.),ice=vec3(.38,.56,1.);
 vec3 col=mix(ink,blue,clamp((.49+light)*shade,0.,1.));
 col+=vec3(.17,.28,.1)*pow(max(light,0.),2.);
 float a=r.x*.63+r.y*.66+r.z*.27;
 float b=r.y*.84-r.x*.39;
 float spec=.45*bell(a-.65,.2)+.7*bell(b+.39,.13)+.67*bell(a+.54,.13);
 col+=ice*spec*shade+vec3(.36,.5,.83)*pow(f,2.);
 col+=vec3(.53,.66,1.)*(.7*bell(a-.63,.028)+.37*bell(b+.44,.032))*shade;
 float lines=y*38.;
 float aa=1.-smoothstep(.22,.8,fwidth(lines));
 float crest=pow(.5+.5*cos(lines*6.283),3.);
 col*=1.-aa*(.21+.19*sin(6.283*lines));
 col+=aa*crest*vec3(.28,.43,.62)*(.28+spec+.45*light)*shade;
 float edge=min(y,1.-y);
 col+=vec3(.62,.82,1.)*(.78*bell(edge,.004)+.23*bell(edge,.034));
 col+=vec3(.4,.63,1.)*bell(min(x,1.-x),.0013);
 gl_FragColor=vec4(col,1.);
}`;
export function mount(canvas, still = false) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: still,
  });
  const camera = new T.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.z = 7.9;
  const scene = new T.Scene();
  const mesh = new T.Mesh(
    ribbon(),
    new T.ShaderMaterial({ vertexShader, fragmentShader, side: T.DoubleSide }),
  );
  scene.add(mesh);
  let tx = 0,
    ty = 0,
    focus = 0,
    start = null,
    id = 0,
    shown = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function render(time = 0) {
    id = 0;
    const phase = reduce.matches || still ? 0 : time * 0.00065;
    mesh.rotation.set(
      0.175 + ty + 0.085 * Math.sin(phase),
      -0.195 + tx + 0.16 * Math.sin(phase * 0.76),
      0.093 + 0.035 * Math.sin(phase * 0.54),
    );
    mesh.position.y = 0.045 * Math.sin(phase);
    renderer.render(scene, camera);
    canvas.style.opacity = 1;
    if (start === null) {
      tx += (focus - tx) * 0.065;
      ty *= 0.94;
    }
    if (shown && !still && (!reduce.matches || Math.abs(tx - focus) > 0.002))
      id = requestAnimationFrame(render);
  }
  function resize() {
    const s = Math.min(
      1500,
      Math.round((canvas.clientWidth || 600) * Math.min(devicePixelRatio, 2)),
    );
    renderer.setSize(s, s, false);
    if (!id) render();
  }
  const io = new IntersectionObserver(([e]) => {
    shown = e.isIntersecting;
    if (shown && !id) render(performance.now());
  });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  io.observe(canvas);
  canvas.onpointerdown = (e) => {
    start = [e.clientX, e.clientY, tx, ty];
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (!start) return;
    tx = start[2] + (e.clientX - start[0]) * 0.011;
    ty = start[3] + (e.clientY - start[1]) * 0.006;
    if (!id) render();
  };
  canvas.onlostpointercapture = () => {
    start = null;
    focus = Math.round(tx / (Math.PI * 2)) * Math.PI * 2;
    if (!id) render();
  };
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      focus += e.key === "ArrowLeft" ? -0.45 : 0.45;
      if (!id) render();
    }
  };
  reduce.addEventListener("change", resize);
  resize();
  return () => {
    io.disconnect();
    ro.disconnect();
    cancelAnimationFrame(id);
    reduce.removeEventListener("change", resize);
    mesh.geometry.dispose();
    mesh.material.dispose();
    renderer.dispose();
  };
}
