// Start parallel image decoding while the rest of the engine initializes.
// Yatra 1.7 • local texture maps, continuous mountain sky, terrain and streets
const loaded18=[],failed18=[],texture18=name=>{
 const map=new T.TextureLoader().load(atlas18[name],()=>loaded18.push(name),undefined,()=>failed18.push(name))
 delete atlas18[name]
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=min(4,renderer.capabilities.getMaxAnisotropy())
 return map
}
const street19=texture18("street")
const range18=texture18('range'),trees18=texture18('trees'),groundTex18=texture18('ground'),shops18=texture18('shops')
