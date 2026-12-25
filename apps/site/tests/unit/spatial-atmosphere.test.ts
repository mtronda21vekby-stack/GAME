import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { AdditiveBlending, Color, Group, Mesh, NoBlending, ShaderMaterial, Vector3 } from "three";
import { SpatialAtmosphere } from "../../src/components/spatial/SpatialAtmosphere";
import { createOrbitCard } from "../../src/components/spatial/SpatialObjects";
import { SpatialFlight } from "../../src/components/spatial/SpatialFlight";
import { SpatialCloth } from "../../src/components/spatial/SpatialCloth";
import { SPATIAL_BRAND_MODEL } from "../../src/components/spatial/brandModel";

function asset(name:string) {
  const bytes=readFileSync(new URL(`../../public/experience/blackcrown-skull/${name}`,import.meta.url));
  expect(bytes.toString("ascii",0,4)).toBe("glTF");
  expect(bytes.readUInt32LE(8)).toBe(bytes.length);
  return {bytes,json:JSON.parse(bytes.toString("utf8",20,20+bytes.readUInt32LE(12)))};
}

describe("Spatial atmosphere and authored hero budgets",()=>{
  it.each([true,false])("restores every original material state after packed-depth capture, compact=%s",compact=>{
    const atmosphere=new SpatialAtmosphere(compact),materials:ShaderMaterial[]=[];
    atmosphere.traverse(object=>{const material=(object as Mesh).material;if(material instanceof ShaderMaterial)materials.push(material);});
    // Restore values owned by a caller, rather than hard-coding defaults.
    materials[0].depthWrite=true;materials[1].blending=AdditiveBlending;
    const original=materials.map(material=>({depthWrite:material.depthWrite,blending:material.blending}));
    const buffers=materials.map(material=>material.uniforms);
    atmosphere.setBackgroundCapture(-1,1);
    atmosphere.setBackgroundDepthCapture(true);atmosphere.setBackgroundDepthCapture(true);
    for(const material of materials){
      expect(material.depthWrite).toBe(true);expect(material.blending).toBe(NoBlending);
      expect(material.uniforms.uBackgroundDepthCapture).toBe(atmosphere.backgroundDepthCapture);
      expect(material.fragmentShader).toContain("packDepthToRGBA(gl_FragCoord.z)");
    }
    // The outer colour-capture cleanup is also a cancellation boundary.
    atmosphere.setBackgroundCapture(null);
    expect(atmosphere.backgroundDepthCapture.value).toBe(0);
    expect(materials.map(material=>({depthWrite:material.depthWrite,blending:material.blending}))).toEqual(original);
    expect(materials.map(material=>material.uniforms)).toEqual(buffers);
    atmosphere.dispose();
  });

  it("releases packed-depth state before disposing the atmospheric materials",()=>{
    const atmosphere=new SpatialAtmosphere(true),material=atmosphere.dust.material;
    const original={depthWrite:material.depthWrite,blending:material.blending};
    atmosphere.setBackgroundDepthCapture(true);
    const dispose=vi.spyOn(material,"dispose").mockImplementation(()=>{
      expect(atmosphere.backgroundDepthCapture.value).toBe(0);
      expect({depthWrite:material.depthWrite,blending:material.blending}).toEqual(original);
    });
    atmosphere.dispose();expect(dispose).toHaveBeenCalledTimes(1);
  });

  it("preserves the originals and budgets the extra triangles only for the skull",()=>{
    const source=asset("blackcrown-skull-desktop.glb"),sourceMobile=asset("blackcrown-skull-mobile.glb");
    expect(createHash("sha256").update(source.bytes).digest("hex")).toBe("7c1d400b5c8a91c3e3383c7d34fa07757e43a9bcdcbde3c3031c0a110e4c53a4");
    expect(createHash("sha256").update(sourceMobile.bytes).digest("hex")).toBe("8478540437c68bcf3bb1ac584f07a21dd08941b4aa4314b0c6f2ee5fca40d508");
    const desktop=asset(SPATIAL_BRAND_MODEL.url.replace("/experience/blackcrown-skull/",""));
    const mobile=asset(SPATIAL_BRAND_MODEL.mobileUrl.replace("/experience/blackcrown-skull/",""));
    const desktopTriangles=desktop.json.meshes.flatMap((mesh:any)=>mesh.primitives).reduce((n:number,p:any)=>n+desktop.json.accessors[p.indices].count/3,0);
    expect(desktopTriangles).toBe(118937);expect(desktop.json.meshes).toHaveLength(6);expect(mobile.json.meshes).toHaveLength(6);
    for(const model of [desktop,mobile]){
      const face=model.json.meshes.find((mesh:any)=>mesh.name==="SKULL_FACE");
      expect(face.primitives[0].attributes.COLOR_0).toBeTypeOf("number");
    }
    const triangles=mobile.json.meshes.flatMap((mesh:any)=>mesh.primitives).reduce((total:number,primitive:any)=>{
      expect(primitive.mode??4).toBe(4);
      expect(primitive.attributes.TEXCOORD_0).toBeTypeOf("number");
      return total+mobile.json.accessors[primitive.indices].count/3;
    },0);
    const atmosphere=new SpatialAtmosphere(true),cloth=new SpatialCloth(true),flight=new SpatialFlight();
    const panels=new Group().add(...Array.from({length:4},()=>createOrbitCard().group));
    const count=(root:Group|Mesh)=>{
      let n=0;
      root.traverse(object=>{
        const mesh=object as Mesh;
        if(mesh.isMesh)n+=(mesh.geometry.index?.count??mesh.geometry.attributes.position.count)/3*
          ((mesh.geometry as any).isInstancedBufferGeometry?(mesh.geometry as any).instanceCount:1);
      });
      return n;
    };
    // The head and LAB are in different rooms and are never submitted together.
    expect(triangles).toBeLessThanOrEqual(32000);
    const base=count(flight)+count(panels);
    expect(triangles+count(atmosphere)+base).toBeLessThan(35000);
    expect(count(cloth)+base).toBeLessThan(5500);
    expect(mobile.bytes.length).toBeLessThan(2.2*1024*1024);
    expect(mobile.json.images).toHaveLength(6);expect(mobile.json.materials).toHaveLength(3);
    expect(mobile.json.images.every((image:any)=>Number.isInteger(image.bufferView)&&!image.uri)).toBe(true);
    expect(mobile.json.buffers.every((buffer:any)=>!buffer.uri)).toBe(true);
    atmosphere.dispose();cloth.dispose();flight.dispose();flight.basin.material.dispose();flight.traverse(m=>{if(m instanceof Mesh)m.geometry.dispose();});flight.split.material.dispose();
  });

  it("compares each skull with sculpt-v3 and keeps the crown and spine buffers identical",()=>{
    type Model=ReturnType<typeof asset>;
    const view=(m:Model,id:number)=>{
      const {byteOffset=0,byteLength}=m.json.bufferViews[id];
      const start=28+m.bytes.readUInt32LE(12)+byteOffset;
      return createHash("sha256").update(m.bytes.subarray(start,start+byteLength)).digest("hex");
    };
    const primitive=(model:Model,name:string)=>model.json.meshes.find((m:any)=>m.name===name).primitives[0];
    const count=(model:Model,name:string)=>model.json.accessors[primitive(model,name).indices].count/3;
    const head=(m:Model)=>["FACE","CRANIUM","REAR_LEFT","REAR_RIGHT"].reduce((n,k)=>n+count(m,"SKULL_"+k),0);
    for(const url of [SPATIAL_BRAND_MODEL.mobileUrl,SPATIAL_BRAND_MODEL.url]){
      const name=url.split("/").pop()!;
      const old=asset("sculpt-v3/"+name),current=asset(url.replace("/experience/blackcrown-skull/",""));
      const compact=url===SPATIAL_BRAND_MODEL.mobileUrl;
      expect(head(current)).toBeGreaterThan((compact?1.4:2)*head(old));
      expect(count(current,"SKULL_FACE")).toBeGreaterThan((compact?1.5:2)*count(old,"SKULL_FACE"));
      expect(current.bytes.length).toBeLessThan(old.bytes.length);
      for(const k of ["CROWN","SPINE"]){
        const data=(m:Model)=>{
          const p=primitive(m,k);
          const attrs=[p.indices,p.attributes.POSITION,p.attributes.NORMAL,p.attributes.TEXCOORD_0];
          const images=m.json.images.filter((img:any)=>img.name.startsWith(k+"_"));
          return [m.json.nodes.find((node:any)=>node.name===k).translation,
            ...attrs.map(id=>view(m,m.json.accessors[id].bufferView)),
            ...images.map((img:any)=>view(m,img.bufferView))];
        };
        expect(data(current)).toEqual(data(old));
      }
    }
  });

  it("keeps mobile haze interpolation local to the two visible planes and restores desktop quality",()=>{
    const atmosphere=new SpatialAtmosphere(false);
    const fields:Mesh[]=[];
    atmosphere.traverse(object=>{
      const mesh=object as Mesh;
      if(mesh.material instanceof ShaderMaterial && mesh.material.uniforms.uShaft)fields.push(mesh);
    });
    atmosphere.setQuality(true,false);
    const visible=fields.filter(field=>field.visible);
    expect(visible).toHaveLength(2);
    for(const mesh of visible){
      const material=mesh.material as ShaderMaterial;
      expect(material.defines.INTERPOLATE_HAZE).toBe(1);
      expect(mesh.geometry.attributes.position.count).toBeLessThan(300);
    }
    const previous=visible.map(mesh=>mesh.geometry);
    atmosphere.setQuality(true,true);
    visible.forEach((mesh,i)=>expect(mesh.geometry).toBe(previous[i]));
    atmosphere.setQuality(false,false);
    expect(fields.filter(field=>field.visible)).toHaveLength(4);
    fields.forEach(mesh=>expect((mesh.material as ShaderMaterial).defines.INTERPOLATE_HAZE).toBeUndefined());
    atmosphere.dispose();
  });

  it("keeps repeated cloth taps finite and bounded without rewriting the mesh buffer",()=>{
    const cloth=new SpatialCloth(true),positions=cloth.geometry.attributes.position.array,copy=positions.slice();
    for(let i=0;i<20;i++){cloth.touch(i/10,-i/10,i);cloth.update(i+.5);}
    expect(cloth.hits.value).toHaveLength(4);
    expect(cloth.hits.value.every(hit=>hit.x>=.02&&hit.x<=.98&&hit.y>=.02&&hit.y<=.98&&hit.toArray().every(Number.isFinite))).toBe(true);
    expect(cloth.geometry.attributes.position.array).toBe(positions);expect(positions).toEqual(copy);
    cloth.setQuality(true,true);expect(cloth.motion.value).toBe(0);cloth.dispose();
  });

  it("updates GPU uniforms without rewriting or reallocating particle position buffers",()=>{
    const atmosphere=new SpatialAtmosphere(false),positions=atmosphere.dust.geometry.attributes.position;
    const buffer=positions.array,copy=buffer.slice(),anchor=new Vector3(2,1,0),accent=new Color(0x9edfe6);
    atmosphere.update(0,0,0,{x:0,y:0},anchor,1.5,accent);
    atmosphere.update(45,.4,0,{x:.3,y:.1},anchor,1.5,accent);
    expect(positions.array).toBe(buffer);expect(positions.array).toEqual(copy);
    expect(atmosphere.time.value).toBe(45);expect(atmosphere.dust.geometry.drawRange.count).toBe(1800);
    expect(atmosphere.dust.material.depthTest).toBe(true);
    atmosphere.setQuality(true,false);expect(atmosphere.dust.geometry.drawRange.count).toBe(192);
    atmosphere.dispose();
  });

  it("holds static shader time in reduced motion and disposes GPU point resources once",()=>{
    const atmosphere=new SpatialAtmosphere(true),geometry=vi.spyOn(atmosphere.dust.geometry,"dispose"),material=vi.spyOn(atmosphere.dust.material,"dispose");
    atmosphere.setQuality(true,true);
    atmosphere.update(40,.5,0,{x:0,y:0},new Vector3(),1,new Color());
    atmosphere.update(80,.5,0,{x:0,y:0},new Vector3(),1,new Color());
    expect(atmosphere.time.value).toBe(0);expect(atmosphere.motion.value).toBe(0);
    expect(atmosphere.dust.geometry.drawRange.count).toBe(160);
    atmosphere.dispose();expect(geometry).toHaveBeenCalledTimes(1);expect(material).toHaveBeenCalledTimes(1);
  });
});
