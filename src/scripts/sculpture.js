import contours from "../assets/sculpture-contours.json";

/** @param {HTMLCanvasElement} canvas */
export function createSculpture(canvas) {
  // A band of the solid is the intersection of horizontal slices through the
  // two pieces of lettering. Each occupied rectangle connects to the one above.
  const height = contours.length - 1;
  const width = 286,
    depth = 178;

  const vertices = [];
  const addFace = (corners) => {
    const [a, b, c] = corners;
    const u = b.map((v, i) => v - a[i]),
      v = c.map((w, i) => w - a[i]);
    const n = [
      u[1] * v[2] - u[2] * v[1],
      u[2] * v[0] - u[0] * v[2],
      u[0] * v[1] - u[1] * v[0],
    ];
    const length = Math.hypot(...n);
    if (!length) return;
    const normal = n.map((k) => k / length);
    for (const i of [0, 1, 2, 0, 2, 3]) vertices.push(...corners[i], ...normal);
  };
  function connect(from, to, interval, index) {
    // A cut-out starting or ending splits a contour into two runs. Use a
    // horizontal cap on that subpixel transition to preserve the letter hole.
    return from.length === to.length ? to[index] : interval;
  }
  for (let y = 0; y < height; y++) {
    const [xs, zs] = contours[y],
      [xn, zn] = contours[y + 1];
    for (let j = 0; j < xs.length; j++)
      for (let k = 0; k < zs.length; k++) {
        const [l, r] = xs[j],
          [back, front] = zs[k];
        const [tl, tr] = connect(xs, xn, xs[j], j);
        const [tb, tf] = connect(zs, zn, zs[k], k);

        const corners = [
          [l, y, back],
          [r, y, back],
          [r, y, front],
          [l, y, front],
          [tl, y + 1, tb],
          [tr, y + 1, tb],
          [tr, y + 1, tf],
          [tl, y + 1, tf],
        ];
        for (const ids of [
          [3, 2, 6, 7],
          [2, 1, 5, 6],
          [1, 0, 4, 5],
          [0, 3, 7, 4],
        ]) {
          addFace(ids.map((i) => corners[i]));
        }
        const nextChanges = xs.length !== xn.length || zs.length !== zn.length;
        const prevChanges =
          y > 0 &&
          (contours[y - 1][0].length !== xs.length ||
            contours[y - 1][1].length !== zs.length);
        if (y === height - 1 || nextChanges)
          addFace([corners[7], corners[6], corners[5], corners[4]]);
        if (y === 0 || prevChanges)
          addFace([corners[0], corners[1], corners[2], corners[3]]);
      }
  }
  function camera(progress, w, h) {
    const p = Math.max(0, Math.min(1, progress));
    const yaw = 0.01 + (0.5 * Math.PI - 0.02) * p;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    const pitch = 0.045 - 0.012 * p + 0.16 * Math.sin(Math.PI * p);
    const cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    const scale = Math.min(
      (0.89 * w) / (width * c + depth * s),
      (0.77 * h) / (height * cp + (depth * c + width * s) * sp),
    );
    return {
      c,
      s,
      cp,
      sp,
      scale,
      ox: w * 0.5,
      oy: h * 0.52 + scale * height * cp * 0.5,
    };
  }
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    depth: true,
    stencil: false,
  });
  if (!gl) throw new Error("WebGL unavailable");
  function program(vertexSource, fragmentSource) {
    const p = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(p));
    return p;
  }
  const mesh = program(
    `
    attribute vec3 position,normal;
    uniform vec4 rotation;
    uniform vec4 frame;
    uniform mediump float shadow;
    varying mediump float light,heightShade;
    void main() {
      float c=rotation.x,s=rotation.y,cp=rotation.z,sp=rotation.w;
      vec3 v=position;
      v.xz+=shadow*v.y*vec2(.48,.46);
      v.y*=1.-shadow;
      float hor=dot(v.xz,vec2(c,-s)),dep=dot(v.xz,vec2(s,c));
      gl_Position=vec4(frame.xy+vec2(hor,v.y*cp-dep*sp)*frame.zw,-(dep*cp+v.y*sp)/560.,1.);
      vec3 n=vec3(normal.x*c-normal.z*s,normal.y,normal.x*s+normal.z*c);
      light=max(0.,dot(n,normalize(vec3(-.30,.78,.52))));
      heightShade=position.y/float(${height});
    }`,
    `
    precision mediump float;
    uniform mediump float shadow;
    varying mediump float light,heightShade;
    void main() {
      float k=.58+.57*light+.16*heightShade;
      vec3 cobalt=vec3(.195,.268,.742)*k+vec3(.045,.048,.085)*light*light;
      gl_FragColor=vec4(mix(cobalt,vec3(1.),shadow),1.);
    }`,
  );
  const composite = program(
    `
    attribute vec2 point; varying mediump vec2 uv;
    void main(){gl_Position=vec4(point,0.,1.);uv=point*.5+.5;}`,
    `
    precision mediump float;
    uniform sampler2D mask;uniform vec2 stepSize;varying mediump vec2 uv;
    void main(){
      float sum=0.;
      for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++) {
        vec2 o=vec2(float(i),float(j));
        sum+=texture2D(mask,uv+stepSize*o).a*(3.-abs(o.x))*(3.-abs(o.y));
      }
      float a=.21*sum/81.+.055*texture2D(mask,uv).a;
      gl_FragColor=vec4(vec3(.235,.201,.142)*a,a);
    }`,
  );
  const meshBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const vertexCount = vertices.length / 6;
  const screen = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, screen);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const pos = gl.getAttribLocation(mesh, "position"),
    normal = gl.getAttribLocation(mesh, "normal"),
    screenPos = gl.getAttribLocation(composite, "point");
  const rotation = gl.getUniformLocation(mesh, "rotation"),
    frame = gl.getUniformLocation(mesh, "frame"),
    shadow = gl.getUniformLocation(mesh, "shadow"),
    step = gl.getUniformLocation(composite, "stepSize");
  const fb = gl.createFramebuffer(),
    tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  for (const x of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, x, gl.LINEAR);
  for (const x of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, x, gl.CLAMP_TO_EDGE);
  gl.clearColor(0, 0, 0, 0);
  let sw = 0,
    sh = 0;
  function useMesh() {
    gl.useProgram(mesh);
    gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer);
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(normal);
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 24, 12);
  }
  return function draw(progress) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2),
      pw = Math.round(w * d),
      ph = Math.round(h * d);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    const { c, s, cp, sp, scale, ox, oy } = camera(progress, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    if (sw !== Math.ceil(w * 0.66) || sh !== Math.ceil(h * 0.66)) {
      sw = Math.ceil(w * 0.66);
      sh = Math.ceil(h * 0.66);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        sw,
        sh,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null,
      );
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        tex,
        0,
      );
    }
    gl.viewport(0, 0, sw, sh);
    gl.disable(gl.DEPTH_TEST);
    gl.clear(gl.COLOR_BUFFER_BIT);
    useMesh();
    gl.uniform4f(rotation, c, s, cp, sp);
    gl.uniform4f(
      frame,
      (2 * ox) / w - 1,
      1 - (2 * oy) / h,
      (2 * scale) / w,
      (2 * scale) / h,
    );
    gl.uniform1f(shadow, 1);
    gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
    gl.disableVertexAttribArray(pos);
    gl.disableVertexAttribArray(normal);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, pw, ph);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(composite);
    gl.bindBuffer(gl.ARRAY_BUFFER, screen);
    gl.enableVertexAttribArray(screenPos);
    gl.vertexAttribPointer(screenPos, 2, gl.FLOAT, false, 8, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform2f(step, 1.7 / w, 1.7 / h);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.disableVertexAttribArray(screenPos);
    useMesh();
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.uniform1f(shadow, 0);
    gl.drawArrays(gl.TRIANGLES, 0, vertexCount);
  };
}
