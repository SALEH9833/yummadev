// Les six touches de clavier en 3D de la valise (Three.js).
// Ce fichier est chargé seulement quand la valise approche de l'écran.
import * as T from 'three'

const mix=(a,b,t)=>a+(b-a)*t, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))

const boucle=(el,dessin)=>{let on=false,id=0;const f=t=>{if(!on)return;dessin(t/1000);id=requestAnimationFrame(f)};
  const io=new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;id=requestAnimationFrame(f)}else if(!v){on=false;cancelAnimationFrame(id)}});io.observe(el);
  return()=>{on=false;cancelAnimationFrame(id);io.disconnect()}};
const renderer=(c,o)=>{const r=new T.WebGLRenderer({canvas:c,antialias:true,powerPreference:'high-performance',...o});
  r.outputColorSpace=T.SRGBColorSpace;r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.6:1.5));return r};
const fit=(r,cam,c,after)=>{const f=()=>{const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;after&&after(w/h);cam.updateProjectionMatrix()};
  const ro=new ResizeObserver(f);ro.observe(c);f();return()=>ro.disconnect()};

export function demarrerTouches({toile,section,position,tours}){
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const c=toile,r=renderer(c,{alpha:true}),S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100);cam.position.z=13;
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.82;
  let Wd=6;const finFit=fit(r,cam,c,a=>{Wd=2*13*Math.tan(Math.PI/12)*a});
  const E=new T.Scene();E.background=new T.Color(.5,.52,.54);const box=(x,y,z,w,h,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
  box(0,9,3,12,5,5);box(-9,2,5,3,9,3.2);box(9,1,3,2,9,2.4);box(0,-9,0,14,14,.35);
  const pm=new T.PMREMGenerator(r);S.environment=pm.fromScene(E,.03).texture;
  const Lk=new T.DirectionalLight(0xffffff,1.1*Math.PI);Lk.position.set(-4,7,8);S.add(Lk);
  const lin=h=>new T.Color(h);
  const rr=(s,q)=>{const p=new T.Shape(),a=s/2;p.moveTo(-a+q,-a);p.lineTo(a-q,-a);p.quadraticCurveTo(a,-a,a,-a+q);p.lineTo(a,a-q);p.quadraticCurveTo(a,a,a-q,a);p.lineTo(-a+q,a);p.quadraticCurveTo(-a,a,-a,a-q);p.lineTo(-a,-a+q);p.quadraticCurveTo(-a,-a,-a+q,-a);return p};
  const DEP=1.35,bev=.2,g=new T.ExtrudeGeometry(rr(2.5,.34),{depth:DEP,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:8,curveSegments:14,steps:8});
  g.translate(0,0,-DEP/2);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i),f=(z+DEP/2+bev)/(DEP+2*bev),k=1-.25*Math.pow(f,1.25);p.setX(i,p.getX(i)*k);p.setY(i,p.getY(i)*k+.1*f)}g.computeVertexNormals();
    const m=g.attributes.normal,A={},key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*500)).join();const a=new T.Vector3(),b=new T.Vector3(),c0=new T.Vector3();
    for(let i=0;i<p.count;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1).sub(a);c0.fromBufferAttribute(p,i+2).sub(a);b.cross(c0);for(let j=0;j<3;j++)(A[key(i+j)]=A[key(i+j)]||new T.Vector3()).add(b)}
    for(const k in A)A[k].normalize();for(let i=0;i<p.count;i++){const v=A[key(i)];m.setXYZ(i,v.x,v.y,v.z)}}
  const icon=(i,col)=>{const k=document.createElement('canvas');k.width=k.height=512;const x=k.getContext('2d');x.strokeStyle=x.fillStyle=col;x.lineWidth=38;x.lineCap=x.lineJoin='round';
    const l=(...p)=>{x.beginPath();p.forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b));x.stroke()},o=(a,b,q,fill)=>{x.beginPath();x.arc(a,b,q,0,7);fill?x.fill():x.stroke()};
    [()=>{l([256,140],[130,360],[382,360],[256,140]);o(256,140,54,1);o(130,364,54,1);o(382,364,54,1)},
     ()=>{x.beginPath();x.arc(256,190,82,Math.PI,0);x.lineTo(338,240);x.moveTo(174,190);x.lineTo(174,240);x.stroke();x.beginPath();x.moveTo(140,236);x.lineTo(372,236);x.lineTo(372,412);x.lineTo(140,412);x.closePath();x.fill();x.stroke();x.globalCompositeOperation='destination-out';o(256,308,27,1);x.lineWidth=24;l([256,310],[256,364])},
     ()=>{l([160,160],[70,256],[160,352]);l([352,160],[442,256],[352,352]);l([292,120],[220,392])},
     ()=>{for(const s of[1,-1]){x.save();x.translate(256,256);x.scale(s,1);x.beginPath();x.moveTo(-70,-160);x.bezierCurveTo(-150,-160,-110,-30,-176,0);x.bezierCurveTo(-110,30,-150,160,-70,160);x.stroke();x.restore()}for(const a of[196,256,316])o(a,256,17,1)},
     ()=>{x.beginPath();x.ellipse(256,130,140,50,0,0,7);x.stroke();for(const y of[215,300,385]){x.beginPath();x.ellipse(256,y,140,50,0,0,Math.PI);x.stroke()}l([116,130],[116,385]);l([396,130],[396,385])},
     ()=>{x.beginPath();x.moveTo(178,128);x.lineTo(392,256);x.lineTo(178,384);x.closePath();x.fill();x.stroke()}][i]();
    const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
  const C=[['#2b4f86','#ffffff'],['#e8743b','#ffffff'],['#5c8f3e','#ffffff'],['#fffaf0','#1d3a66'],['#6a55d8','#ffffff'],['#1d3a66','#ffd08a']];
  const caps=C.map(([b,f],i)=>{const G=new T.Group(),m=new T.MeshPhysicalMaterial({color:lin(b),roughness:.36,clearcoat:.55,clearcoatRoughness:.22});G.add(new T.Mesh(g,m));
    const lg=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshStandardMaterial({map:icon(i,f),transparent:true,roughness:.45,polygonOffset:true,polygonOffsetFactor:-2}));lg.position.set(0,.1,DEP/2+bev+.006);G.add(lg);
    const dk=new T.MeshStandardMaterial({color:lin(b).multiplyScalar(.35),roughness:.8}),bk=new T.Mesh(new T.ShapeGeometry(rr(2.2,.3)),dk);bk.rotation.y=Math.PI;bk.position.z=-DEP/2-bev-.006;G.add(bk);
    const st=new T.Mesh(new T.CylinderGeometry(.42,.42,.34,32),m);st.rotation.x=Math.PI/2;st.position.z=-DEP/2-bev-.15;G.add(st);
    for(const[w,h]of[[.5,.15],[.15,.5]]){const s=new T.Mesh(new T.PlaneGeometry(w,h),dk);s.rotation.y=Math.PI;s.position.z=-DEP/2-bev-.33;G.add(s)}
    S.add(G);return{G,s:0}});
  let x=position();
  const arret=boucle(section,t=>{x=calm?position():mix(x,position(),.14);if(calm)t=0;const port=cam.aspect<1,k=port?clamp(Wd/4.3,.5,.9):1.3,gap=port?Wd*.72:Math.min(Wd*.33,4.6);
    caps.forEach((o,i)=>{const d=i-x,a=Math.abs(d);o.G.visible=a<2.6;if(!o.G.visible)return;o.s=calm?0:mix(o.s,tours[i],.06);
      o.G.position.set(d*gap,-.1-Math.min(a,1.5)*(i%2?-.5:.55)*(port?1.6:1)+Math.sin(t*1.1+i*1.7)*.09,-a*1.5);
      o.G.rotation.set(-.42+Math.sin(t*.8+i)*.06,.42+d*.75+Math.sin(t*.6+i)*.12+o.s,-.12-d*.22);
      o.G.scale.setScalar(k*(1-Math.min(a,1.6)*.22))});
    r.render(S,cam)});
  return()=>{arret();finFit();r.dispose()};
}
