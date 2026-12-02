import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export function buildWorld(scene){
 const mat=(color,rough=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness});
 const concrete=mat(0xaaa18c),sand=mat(0xc5ad83),dark=mat(0x444b50),metal=mat(0x65727a,.55,.5),glass=new THREE.MeshStandardMaterial({color:0x527b88,metalness:.55,roughness:.22});
 const box=(x,y,z,sx,sy,sz,m)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o};
 box(0,-.25,0,110,.5,90,mat(0x77786e));
 box(0,3,-44,110,6,2,concrete);box(0,3,44,110,6,2,concrete);box(-54,3,0,2,6,90,concrete);box(54,3,0,2,6,90,concrete);
 for(const [x,z,w,d] of [[-35,-27,22,12],[35,27,22,12],[-35,27,18,10],[35,-27,18,10],[0,-34,14,7],[0,34,14,7]])box(x,3,z,w,6,d,sand);
 for(const [x,z] of [[-22,-12],[-12,-18],[18,-8],[27,2],[-27,17],[-12,26],[12,16],[24,28],[0,0]]){box(x,1.3,z,4,2.6,4,dark);box(x,2.7,z,4.2,.25,4.2,metal)}
 for(const [x,z,w,d] of [[-5,-22,2,17],[7,-17,2,19],[-6,21,2,18],[8,19,2,16],[-20,0,12,2],[20,0,12,2]])box(x,2.5,z,w,5,d,concrete);
 function stairs(x,z,dir=1,count=12,width=5,stepD=.75,rise=.28){for(let i=0;i<count;i++){const o=box(x,rise*(i+.5),z+dir*i*stepD,width,rise*(i+1),stepD,concrete);o.userData.stair=true}box(x,rise*count,z+dir*count*stepD,width,.35,4,sand)}
 stairs(-30,-4,1,14,5,.72,.24);stairs(30,4,-1,14,5,.72,.24);stairs(0,-26,1,12,4,.72,.24);
 box(-30,3.4,8,7,.35,17,dark);box(30,3.4,-8,7,.35,17,dark);box(0,3,-17,7,.35,8,dark);
 for(const [x,z] of [[-33,8],[-27,8],[27,-8],[33,-8],[-3,-17],[3,-17]])box(x,1.6,z,.5,3.2,.5,metal);
 // Two central high towers: only these are solid collision targets for the aircraft.
 const towers=[];
 for(const [x,z] of [[-7,4],[7,4]]){
  const tower=box(x,9,z,5,18,5,glass);tower.userData.isTower=true;towers.push(tower);
  box(x,18.2,z,5.5,.4,5.5,metal);
  for(let y=4;y<17;y+=3.5){box(x,y,z-2.53,4,.16,.12,metal);box(x,y,z+2.53,4,.16,.12,metal)}
 }
 for(const [x,z] of [[-48,-38],[48,-38],[-48,38],[48,38],[0,-41],[0,41]]){box(x,2,z,.25,4,.25,metal);const light=new THREE.PointLight(0xffd69a,2,13);light.position.set(x,4,z);scene.add(light)}
 scene.background=new THREE.Color(0x9eb3bd);scene.fog=new THREE.Fog(0x9eb3bd,55,120);
 // Driveable cars: low-poly stylized models with wheels and cabins.
 const cars=[];
 const carColors=[0xc65c4d,0xd4b76b,0x4f8295,0xd9d7c8,0x71916c,0xa77eae];
 const carSpots=[[-38,-34,0],[-20,31,Math.PI/2],[20,-32,Math.PI],[39,13,0],[-40,12,-Math.PI/2],[10,34,Math.PI/2]];
 carSpots.forEach(([x,z,a],i)=>{
  const g=new THREE.Group(),body=new THREE.Mesh(new THREE.BoxGeometry(3.8,.85,1.8),new THREE.MeshStandardMaterial({color:carColors[i],metalness:.25,roughness:.45}));
  body.position.y=.75;body.castShadow=true;g.add(body);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.9,.75,1.55),new THREE.MeshStandardMaterial({color:0x293d4b,metalness:.35,roughness:.25}));cabin.position.set(-.2,1.45,0);g.add(cabin);
  for(const wx of [-1.25,1.25])for(const wz of [-.95,.95]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.28,12),new THREE.MeshStandardMaterial({color:0x16191c,roughness:.95}));wheel.rotation.x=Math.PI/2;wheel.position.set(wx,.42,wz);g.add(wheel)}
  g.position.set(x,0,z);g.rotation.y=a;g.userData={speed:0,angle:a};scene.add(g);cars.push(g);
 });
 return {towers,cars};
}
export {THREE};