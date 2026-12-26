// Yatra 4.8. World-space material detail and light shared by the main view and mirrors.
const daylight60 = {
  grain: {value: null},
  reflections: {value: false},
  gold: {value: 0},
  light: {value: 0},
  lightColor: {value: new T.Color()},
  mist: {value: 0},
  axisX: new V(),
  axisY: new V(),
  up: new V(0, 1, 0),
  skyTint: new T.Color()
};

// Tileable octave noise. RG store signed surface slopes, B is roughness, A is
// albedo variation. Keep the seed separate from gameplay and scenery placement.
function aggregateMap60() {
  const size = 256;
  const height = new Float32Array(size * size);
  let seed = 28879;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function smooth(t) { return t * t * (3 - 2 * t); }
  for (const [cells, weight] of [[4,.16],[16,.19],[64,.24],[128,.16],[256,.25]]) {
    const grid = Float32Array.from({length: cells * cells}, random);
    for (let y = 0; y < size; y++) {
      const v = y * cells / size, top = Math.floor(v), bottom = (top + 1) % cells;
      const fy = smooth(v - top);
      for (let x = 0; x < size; x++) {
        const u = x * cells / size, left = Math.floor(u), right = (left + 1) % cells;
        const fx = smooth(u - left);
        const a = grid[top*cells+left] * (1-fx) + grid[top*cells+right] * fx;
        const b = grid[bottom*cells+left] * (1-fx) + grid[bottom*cells+right] * fx;
        height[y*size+x] += weight * (a * (1-fy) + b * fy);
      }
    }
  }
  const pixels = new Uint8Array(size * size * 4);
  const at = (x,y) => height[((y+size)%size)*size+(x+size)%size];
  const byte = x => Math.round(255 * clamp(x,0,1));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const offset = (y * size + x) * 4;
      pixels[offset] = byte(.5 + (at(x-1,y)-at(x+1,y)) * 1.35);
      pixels[offset+1] = byte(.5 + (at(x,y-1)-at(x,y+1)) * 1.35);
      pixels[offset+2] = byte(.76 - .53 * at(x,y) + .27 * (random()-.5));
      pixels[offset+3] = byte(at(x,y));
    }
  }
  const tex = new T.DataTexture(pixels, size, size);
  tex.name = 'Aggregate and roughness';
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

function finishMaterials60(level) {
  if (level && !daylight60.grain.value) daylight60.grain.value = aggregateMap60();
  if (!level) {
    daylight60.grain.value?.dispose();
    daylight60.grain.value = null;
    daylight60.gold.value = daylight60.light.value = daylight60.mist.value = 0;
    if (custom12.car) {
      custom12.car.roughness = .23;
      custom12.car.clearcoatRoughness = .125;
    }
    cinema60.release();
  }
  // Three's soft-PCF mode has a fixed footprint. Its PCF mode exposes the
  // filter radius, so the low evening sun can produce a wider penumbra.
  renderer.shadowMap.type = level === 2 ? T.PCFShadowMap : T.PCFSoftShadowMap;
  renderer.shadowMap.needsUpdate = true;
}

// Anchor the directional shadow projection to whole texels as the driver moves.
function stableShadow60(position, direction) {
  const x = daylight60.axisX.crossVectors(daylight60.up, direction).normalize();
  const y = daylight60.axisY.crossVectors(direction, x).normalize();
  const camera = sun.shadow.camera;
  const cell = (camera.right-camera.left) / sun.shadow.mapSize.x;
  const offset = v => Math.round(v/cell)*cell-v;
  const anchor = sun.target.position.copy(position);
  anchor.addScaledVector(x, offset(position.dot(x)));
  anchor.addScaledVector(y, offset(position.dot(y)));
  sun.position.copy(anchor).addScaledVector(direction,90);
  sun.target.updateMatrixWorld();
}

function goldenStrength60(elevation, cloud, night) {
  const ramp = (a,b) => {
    const k = clamp((elevation-a)/(b-a),0,1);
    return k*k*(3-2*k);
  };
  return ramp(-.065,.07) * (1-ramp(.17,.47)) * (1-.78*cloud) * (1-night*night);
}

function sunlight60(m) {
  if (!realism51Mode) return;
  const dark = dusk18.value;
  const cloud = clamp(sky.material.uniforms.cloud.value,0,1);
  const dir = skyPos19.value;
  let elevation = dir.y;
  if (!autoSchedule39(tr) && state.time === 1) {
    // The fixed Dusk preset has a morning timetable. Draw a western sun
    // without modifying the job, passenger or traffic clock.
    dir.set(-1,.205,[.11,-.12,-.31,.26,.48][activeSeason46()] ?? .11).normalize();
    elevation = dir.y;
  } else if (autoSchedule39(tr)) {
    elevation = sunVector48(scheduleHour39(tr),[0,11,22,-10,-22][activeSeason46()] ?? 0)[1];
  }
  const gold = goldenStrength60(elevation,cloud,dark);
  daylight60.gold.value = gold;
  daylight60.mist.value = mist12.value;
  realism51Sun.value.copy(dir);
  realism51Dark.value = dark;
  sunBlend.value = 1-dark;
  // lightWorld resets all four values at the start of each frame.
  sun.color.r += .23*gold;
  sun.color.g *= 1-.19*gold;
  sun.color.b *= 1-.49*gold;
  sun.intensity *= (1+.67*gold) * clamp((elevation+.085)/.105,0,1);
  hemi.color.r *= 1-.11*gold;
  hemi.color.g *= 1-.06*gold;
  hemi.color.b += .08*gold;
  hemi.intensity *= 1-.12*gold;
  scene.fog.color.r += .18*gold;
  scene.fog.color.g += .053*gold;
  scene.fog.color.b += .012*gold;
  daylight60.light.value = clamp(sun.intensity*.52,0,1);
  daylight60.lightColor.value.copy(sun.color);
  sun.shadow.radius = 1.85 + 1.35*gold;
  stableShadow60(m.position,dir);
  daylight60.skyTint.copy(scene.fog.color);

  // The older vehicle lighting pass resets these during each frame. Vary
  // clearcoat, paint roughness and environment energy with actual road wetness.
  if (custom12.car) {
    const wetness = roadWet.value;
    const reflection = (1-.86*dark)*(1-.4*cloud);
    custom12.car.roughness = .245-.103*wetness;
    custom12.car.clearcoatRoughness = .134-.076*wetness;
    custom12.car.envMapIntensity = (.87+.28*wetness)*reflection;
    custom12.trim.envMapIntensity = 1.08*reflection;
    custom12.glass.envMapIntensity = (.69+.2*wetness)*reflection;
  }
}

Object.assign(sky.material.uniforms, {
  gold60:daylight60.gold,
  mist60:daylight60.mist,
  airColor60:{value:daylight60.skyTint}
});
sky.material.fragmentShader = `
 uniform float gold60,mist60;
 uniform vec3 airColor60;
` + sky.material.fragmentShader.replace('vec3 night=mix(peaks', `
  float veil60 = gold60*exp(-abs(h-.135)*3.6);
  day = mix(day, day*vec3(1.22,.93,.79)+vec3(.195,.07,.006),veil60*.72);
  day += vec3(1.,.54,.18)*gold60*(.83*exp(-gap*6.)+1.8*exp(-gap*28.));
  vec3 night=mix(peaks`).replace('#include <colorspace_fragment>', `
  float horizon60 = 1.-smoothstep(.04,.68,h);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,airColor60,mist60*horizon60*.93);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`);
sky.material.needsUpdate = true;

// Thin-sheet scattering for leaf clusters. Transmitted sunlight is strongest
// when looking through a leaf toward the sun. Woody branch pixels stay opaque.
function leafLight60(material, billboard) {
  const prior = material.onBeforeCompile;
  material.onBeforeCompile = shader => {
    prior(shader);
    Object.assign(shader.uniforms, {
      sunDir60:skyPos19, sunColor60:daylight60.lightColor, power60:daylight60.light
    });
    shader.vertexShader = 'varying vec3 toViewer60;\n' + shader.vertexShader.replace(
      '#include <project_vertex>', `#include <project_vertex>
       toViewer60 = -mvPosition.xyz;`);
    shader.fragmentShader = `
      varying vec3 toViewer60;
      uniform vec3 sunDir60, sunColor60;
      uniform float power60;
    ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 direction60 = mat3(viewMatrix)*sunDir60;
      float through60 = max(0.,dot(-normalize(toViewer60),direction60));
      float thickness60 = ${billboard ? 'clamp(1.-.65*diffuseColor.a,.25,1.)' :
        'smoothstep(.0,.022,vColor.g-vColor.b)*smoothstep(-.01,.012,vColor.g-vColor.r)*(.95-.55*scatter19)'};
      float transmission60 = thickness60 * (.15 + 1.85*pow(through60,4.));
      outgoingLight += power60 * transmission60 * diffuseColor.rgb * sunColor60 * vec3(1.35,1.18,.56);
      #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => billboard ? 'leaf-card-60' : 'leaf-cluster-60';
}
leafLight60(leaves18,true);

