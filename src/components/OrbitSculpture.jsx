import { useEffect, useRef } from 'react'

// A continuous orbital sculpture. Geometry and lighting are calculated on the GPU;
// there is no photograph, video, image texture or external graphics library.
const vertexShader = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform vec3 uRotation;
uniform vec2 uScale;
uniform float uFloat;
varying vec3 vNormal;
varying vec3 vPosition;
vec3 turn(vec3 p) {
  float cy=cos(uRotation.y), sy=sin(uRotation.y);
  p=vec3(cy*p.x+sy*p.z,p.y,-sy*p.x+cy*p.z);
  float cx=cos(uRotation.x), sx=sin(uRotation.x);
  p=vec3(p.x,cx*p.y-sx*p.z,sx*p.y+cx*p.z);
  float cz=cos(uRotation.z), sz=sin(uRotation.z);
  return vec3(cz*p.x-sz*p.y,sz*p.x+cz*p.y,p.z);
}
void main(){
  vec3 p=turn(aPosition)+vec3(0.,uFloat,0.);
  vNormal=turn(aNormal);
  vPosition=p;
  float w=6.6-p.z;
  gl_Position=vec4(p.xy*uScale,w*0.65-0.9,w);
}
`
const fragmentShader = `
precision mediump float;
varying vec3 vNormal;
varying vec3 vPosition;
void main() {
  vec3 n=normalize(vNormal);
  vec3 v=normalize(vec3(0.,0.,6.6)-vPosition);
  vec3 r=reflect(-v,n);
  vec3 l=normalize(vec3(-.6,.8,1.));
  float diffuse=max(dot(n,l),0.);
  float bounce=max(dot(n,normalize(vec3(.85,-.3,.5))),0.);
  float rim=pow(1.-max(dot(n,v),0.),3.0);
  // Large imaginary softboxes and a cooler counter-light reflected in polished resin.
  float top=pow(max(dot(r,normalize(vec3(-.48,.82,.75))),0.),12.);
  float strip=pow(max(dot(r,normalize(vec3(.9,.36,.2))),0.),30.);
  float lower=pow(max(dot(r,normalize(vec3(-.4,-.7,.65))),0.),10.);
  float upperFill=smoothstep(-.35,.94,r.y);
  vec3 base=mix(vec3(.095,.034,.24),vec3(.39,.17,.79),diffuse);
  base+=vec3(.08,.025,.25)*bounce;
  base+=vec3(.065,.045,.12)*upperFill;
  vec3 col=base+vec3(.65,.59,.82)*top*.78
      +vec3(.46,.33,.9)*strip*.78
      +vec3(.18,.10,.37)*lower*.67
      +vec3(.20,.13,.35)*rim;
  gl_FragColor=vec4(min(col,vec3(1.)),1.);
}
`

const TAU = Math.PI * 2
const normalize = v => {
  const length = Math.hypot(...v) || 1
  return v.map(n => n / length)
}
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
const subtract = (a,b) => a.map((n,i) => n-b[i])
function center(t) {
  const radius = 1.18 + .54 * Math.cos(t)
  return [radius * Math.cos(2*t), radius * Math.sin(2*t), .54 * Math.sin(t)]
}
function sculptureMesh(rings = 160, sides = 36) {
  const vertices = [], indices = []
  const point = (t,a) => {
    const c=center(t)
    const tangent=normalize(subtract(center(t+.001),center(t-.001)))
    const radial=normalize([Math.cos(2*t),Math.sin(2*t),0])
    const binormal=normalize(cross(tangent,radial))
    const normal=normalize(cross(binormal,tangent))
    const twist=.18*Math.sin(t)
    return c.map((n,i)=>n+normal[i]*Math.cos(a+twist)*.35+binormal[i]*Math.sin(a+twist)*.29)
  }
  for(let i=0;i<=rings;i++) {
    const t=TAU*i/rings
    for(let j=0;j<=sides;j++) {
      const a=TAU*j/sides
      const p=point(t,a)
      const dt=subtract(point(t+.001,a),point(t-.001,a))
      const da=subtract(point(t,a+.001),point(t,a-.001))
      let n=normalize(cross(da,dt))
      if(n.reduce((sum,x,k)=>sum+x*(p[k]-center(t)[k]),0)<0) n=n.map(x=>-x)
      vertices.push(...p,...n)
      if(i<rings&&j<sides){
        const k=i*(sides+1)+j
        indices.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2)
      }
    }
  }
  return {vertices:new Float32Array(vertices),indices:new Uint16Array(indices)}
}

// Software rasterizer for browsers without WebGL. It uses the same mesh,
// perspective and directional lighting, not a flat image or CSS imitation.
function startSoftwareOrbit(canvas,scene) {
  const ctx=canvas?.getContext('2d',{alpha:true})
  if(!ctx) return ()=>{}
  const small=window.matchMedia('(max-width: 600px)').matches
  const rings=small?92:128,sides=small?26:32
  const {vertices}=sculptureMesh(rings,sides)
  const count=vertices.length/6
  const screen=new Float32Array(count*6)
  const faces=[]
  for(let i=0;i<rings;i++)for(let j=0;j<sides;j++){
    const a=i*(sides+1)+j
    faces.push({a,b:a+sides+1,c:a+sides+2,d:a+1,z:0})
  }
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  const light=normalize([-.6,.8,1]),bounce=normalize([.85,-.3,.5])
  const softbox=normalize([-.48,.82,.75]),sidebox=normalize([.9,.36,.2]),bottom=normalize([-.4,-.7,.65])
  const dot=(x,y,z,l)=>Math.max(0,x*l[0]+y*l[1]+z*l[2])
  const byte=n=>Math.min(255,Math.max(0,Math.round(255*n)))
  let raf=0,last=0,elapsed=0,visible=true,disposed=false,tx=0,ty=0,px=0,py=0
  function draw(now){
    raf=0
    if(disposed||!visible||document.hidden)return
    if(last&&now-last<40&&!reduced.matches){raf=requestAnimationFrame(draw);return}
    if(last&&!reduced.matches)elapsed+=Math.min((now-last)/1000,.09)
    last=now
    px+=(tx-px)*.115;py+=(ty-py)*.115
    const rect=scene.getBoundingClientRect()
    if(rect.width<1||rect.height<1)return
    const dpr=Math.min(window.devicePixelRatio||1,1.55)
    const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr)
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    const t=reduced.matches?0:elapsed
    const x=.62+.19*Math.sin(t*.37)+(reduced.matches?0:py*.23)
    const y=.22+t*.16+(reduced.matches?0:px*.38)
    const z=-.49+.09*Math.sin(t*.29)
    const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z)
    const aspect=w/h,fit=3.30*Math.min(1,aspect/1.22)
    const floating=.07*Math.sin(t*.82)
    // Rotate all positions and normals once per frame, then project in perspective.
    for(let i=0;i<count;i++){
      const k=i*6
      for(let n=0;n<2;n++){
        const o=k+n*3
        const vx=vertices[o],vy=vertices[o+1],vz=vertices[o+2]
        const xx=cy*vx+sy*vz,zz=-sy*vx+cy*vz
        const yy=cx*vy-sx*zz,pz=sx*vy+cx*zz
        const rx=cz*xx-sz*yy,ry=sz*xx+cz*yy
        if(n===0){
          const scale=fit*h*.5/(6.6-pz)
          screen[o]=w*.5+rx*scale;screen[o+1]=h*.5-(ry+floating)*scale;screen[o+2]=pz
        }else{screen[o]=rx;screen[o+1]=ry;screen[o+2]=pz}
      }
    }
    for(const f of faces){
      const a=f.a*6,b=f.b*6,c=f.c*6,d=f.d*6
      f.z=(screen[a+2]+screen[b+2]+screen[c+2]+screen[d+2])*.25
    }
    faces.sort((a,b)=>a.z-b.z)
    ctx.clearRect(0,0,w,h)
    ctx.lineWidth=.65*dpr
    ctx.lineJoin='round'
    for(const f of faces){
      const a=f.a*6,b=f.b*6,c=f.c*6,d=f.d*6
      let nx=screen[a+3]+screen[b+3]+screen[c+3]+screen[d+3],
        ny=screen[a+4]+screen[b+4]+screen[c+4]+screen[d+4],
        nz=screen[a+5]+screen[b+5]+screen[c+5]+screen[d+5]
      const len=Math.hypot(nx,ny,nz)||1;nx/=len;ny/=len;nz/=len
      const mx=(screen[a]+screen[b]+screen[c]+screen[d])*.25
      const my=(screen[a+1]+screen[b+1]+screen[c+1]+screen[d+1])*.25
      const invScale=(6.6-f.z)/(fit*h*.5)
      let vx=-(mx-w*.5)*invScale,vy=(my-h*.5)*invScale,vz=6.6-f.z
      const vl=Math.hypot(vx,vy,vz);vx/=vl;vy/=vl;vz/=vl
      const ndv=nx*vx+ny*vy+nz*vz
      if(ndv<-.08)continue
      const rx=2*ndv*nx-vx,ry=2*ndv*ny-vy,rz=2*ndv*nz-vz
      const diff=dot(nx,ny,nz,light),bce=dot(nx,ny,nz,bounce)
      const rim=Math.pow(1-Math.max(0,ndv),3)
      const top=Math.pow(dot(rx,ry,rz,softbox),12)*.78
      const strip=Math.pow(dot(rx,ry,rz,sidebox),30)*.78
      const lower=Math.pow(dot(rx,ry,rz,bottom),10)*.67
      const u=Math.min(1,Math.max(0,(ry+.35)/1.29)),upper=u*u*(3-2*u)
      const red=byte(.095+.295*diff+.08*bce+.065*upper+.65*top+.46*strip+.18*lower+.20*rim)
      const green=byte(.034+.136*diff+.025*bce+.045*upper+.59*top+.33*strip+.10*lower+.13*rim)
      const blue=byte(.24+.55*diff+.25*bce+.12*upper+.82*top+.9*strip+.37*lower+.35*rim)
      ctx.fillStyle=ctx.strokeStyle='rgb('+red+','+green+','+blue+')'
      ctx.beginPath();ctx.moveTo(screen[a],screen[a+1]);ctx.lineTo(screen[b],screen[b+1]);ctx.lineTo(screen[c],screen[c+1]);ctx.lineTo(screen[d],screen[d+1]);ctx.closePath();ctx.fill();ctx.stroke()
    }
    scene.dataset.renderer='software-3d'
    if(!reduced.matches)raf=requestAnimationFrame(draw)
  }
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0}
  const schedule=()=>{if(!disposed&&visible&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(draw)}}
  const resize=new ResizeObserver(schedule);resize.observe(scene)
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visible?schedule():stop()},{rootMargin:'80px'})
  intersection.observe(scene)
  const onVisibility=()=>document.hidden?stop():schedule()
  const onMotion=()=>{stop();schedule()}
  const onPointer=e=>{if(e.pointerType!=='mouse'||reduced.matches)return;const r=scene.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1}
  const leave=()=>{tx=0;ty=0}
  document.addEventListener('visibilitychange',onVisibility)
  reduced.addEventListener('change',onMotion)
  scene.addEventListener('pointermove',onPointer);scene.addEventListener('pointerleave',leave)
  schedule()
  return()=>{disposed=true;stop();resize.disconnect();intersection.disconnect();document.removeEventListener('visibilitychange',onVisibility);reduced.removeEventListener('change',onMotion);scene.removeEventListener('pointermove',onPointer);scene.removeEventListener('pointerleave',leave);delete scene.dataset.renderer}
}

export function startOrbit(canvas, scene, fallbackCanvas) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true, powerPreference:'low-power',failIfMajorPerformanceCaveat:false})
  if(!gl) return startSoftwareOrbit(fallbackCanvas,scene)
  function shader(type,src) {
    const s=gl.createShader(type)
    gl.shaderSource(s,src); gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) {
      const message=gl.getShaderInfoLog(s)
      gl.deleteShader(s)
      throw new Error(message)
    }
    return s
  }
  let vertex,fragment,program,vertexBuffer,indexBuffer
  try {
    vertex=shader(gl.VERTEX_SHADER,vertexShader)
    fragment=shader(gl.FRAGMENT_SHADER,fragmentShader)
    program=gl.createProgram()
    gl.attachShader(program,vertex); gl.attachShader(program,fragment); gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    const mesh=sculptureMesh()
    vertexBuffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,vertexBuffer)
    gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW)
    indexBuffer=gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW)
    for(const [name,offset] of [['aPosition',0],['aNormal',12]]) {
      const loc=gl.getAttribLocation(program,name)
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset)
    }
    const rotation=gl.getUniformLocation(program,'uRotation')
    const scale=gl.getUniformLocation(program,'uScale')
    const floating=gl.getUniformLocation(program,'uFloat')
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0,0,0,0)
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed=false,visible=true,lost=false,raf=0,last=0,elapsed=0,px=0,py=0,tx=0,ty=0
    function draw(now) {
      raf=0
      if(disposed||lost||!visible||document.hidden) return
      if(last && !reduced.matches) elapsed+= Math.min((now-last)/1000,.05)
      last=now
      px+=(tx-px)*.055; py+=(ty-py)*.055
      const rect=scene.getBoundingClientRect()
      if(rect.width<1||rect.height<1) return
      const dpr=Math.min(window.devicePixelRatio||1,rect.width<600?1.65:1.5)
      const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr)
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      gl.viewport(0,0,w,h)
      const aspect=w/h
      const fit=3.30*Math.min(1,aspect/1.22)
      gl.uniform2f(scale,fit/aspect,fit)
      const t=reduced.matches?0:elapsed
      gl.uniform3f(rotation,.62+.19*Math.sin(t*.37)+(reduced.matches?0:py*.23),.22+t*.16+(reduced.matches?0:px*.38),-.49+.09*Math.sin(t*.29))
      gl.uniform1f(floating,.07*Math.sin(t*.82))
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0)
      scene.dataset.renderer='3d'
      if(!reduced.matches) raf=requestAnimationFrame(draw)
    }
    function schedule(){if(!disposed&&!lost&&visible&&!document.hidden&&!raf){last=0;raf=requestAnimationFrame(draw)}}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
    const resize=new ResizeObserver(schedule)
    resize.observe(scene)
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();else stop()},{rootMargin:'80px'})
    intersection.observe(scene)
    const onVisibility=()=>{if(document.hidden)stop();else schedule()}
    const onMotion=()=>{stop();schedule()}
    const onPointer=e=>{
      if(e.pointerType!=='mouse' || reduced.matches)return
      const r=scene.getBoundingClientRect()
      tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1))
      ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1))
    }
    const onLeave=()=>{tx=0;ty=0}
    const onLost=e=>{e.preventDefault();lost=true;stop();delete scene.dataset.renderer}
    const onRestore=()=>{lost=false;cleanup();window.requestAnimationFrame(()=>{if(scene.isConnected)scene.dispatchEvent(new Event('orbitrestore'))})}
    document.addEventListener('visibilitychange',onVisibility)
    reduced.addEventListener('change',onMotion)
    scene.addEventListener('pointermove',onPointer)
    scene.addEventListener('pointerleave',onLeave)
    canvas.addEventListener('webglcontextlost',onLost)
    canvas.addEventListener('webglcontextrestored',onRestore)
    function cleanup(){
      disposed=true;stop();resize.disconnect();intersection.disconnect()
      document.removeEventListener('visibilitychange',onVisibility)
      reduced.removeEventListener('change',onMotion)
      scene.removeEventListener('pointermove',onPointer)
      scene.removeEventListener('pointerleave',onLeave)
      canvas.removeEventListener('webglcontextlost',onLost)
      canvas.removeEventListener('webglcontextrestored',onRestore)
      gl.deleteBuffer(vertexBuffer);gl.deleteBuffer(indexBuffer)
      gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment)
      delete scene.dataset.renderer
    }
    schedule()
    return cleanup
  }catch(error){
    console.warn('Orbit 3D indisponível:',error)
    if(vertexBuffer)gl.deleteBuffer(vertexBuffer)
    if(indexBuffer)gl.deleteBuffer(indexBuffer)
    if(program)gl.deleteProgram(program)
    if(vertex)gl.deleteShader(vertex)
    if(fragment)gl.deleteShader(fragment)
    return startSoftwareOrbit(fallbackCanvas,scene)
  }
}

export default function OrbitSculpture(){
  const canvas=useRef(null),fallbackCanvas=useRef(null),scene=useRef(null)
  useEffect(()=>{
    const el=scene.current,cv=canvas.current
    let dispose=startOrbit(cv,el,fallbackCanvas.current)
    const restore=()=>{dispose=startOrbit(cv,el,fallbackCanvas.current)}
    el.addEventListener('orbitrestore',restore)
    return()=>{el.removeEventListener('orbitrestore',restore);dispose()}
  },[])
  return <div className="orbit-scene" ref={scene}>
    <div className="orbit-scene-shadow" />
    <div className="orbit-scene-fallback"><i/><i/></div>
    <canvas ref={canvas} data-orbit-gpu aria-hidden="true" />
    <canvas ref={fallbackCanvas} data-orbit-cpu aria-hidden="true" />
  </div>
}
