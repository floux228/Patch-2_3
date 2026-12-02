export class Controls {
 constructor(renderer){
  this.canvas=renderer.domElement;this.keys={};this.move={x:0,y:0};this.yaw=0;this.pitch=0;this.joyId=null;this.lookId=null;this.fire=false;
  window.addEventListener('keydown',e=>{this.keys[e.code]=true;if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()});
  window.addEventListener('keyup',e=>this.keys[e.code]=false);
  this.canvas.addEventListener('click',()=>{if(!this.mobile())this.canvas.requestPointerLock?.()});
  document.addEventListener('mousemove',e=>{if(document.pointerLockElement===this.canvas){this.yaw-=e.movementX*.0022;this.pitch-=e.movementY*.0022;this.clampPitch()}});
  const stick=document.querySelector('#stick'),knob=document.querySelector('#knob');
  const setJoy=e=>{const r=stick.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),lim=r.width*.34,d=Math.hypot(dx,dy);if(d>lim){dx*=lim/d;dy*=lim/d}this.move.x=dx/lim;this.move.y=dy/lim;knob.style.transform=`translate(${dx}px,${dy}px)`};
  const clearJoy=()=>{this.joyId=null;this.move.x=this.move.y=0;knob.style.transform='translate(0,0)'};
  stick.addEventListener('pointerdown',e=>{if(this.joyId!==null)return;e.preventDefault();e.stopPropagation();this.joyId=e.pointerId;stick.setPointerCapture?.(e.pointerId);setJoy(e)});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===this.joyId){e.preventDefault();setJoy(e)}});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])stick.addEventListener(ev,e=>{if(e.pointerId===this.joyId)clearJoy()});
  this.canvas.addEventListener('pointerdown',e=>{if(!this.mobile()||e.clientX<innerWidth*.38)return;if(this.lookId===null){this.lookId=e.pointerId;this.lastLook={x:e.clientX,y:e.clientY};this.canvas.setPointerCapture?.(e.pointerId)}});
  this.canvas.addEventListener('pointermove',e=>{if(e.pointerId!==this.lookId)return;const dx=e.clientX-this.lastLook.x,dy=e.clientY-this.lastLook.y;this.lastLook={x:e.clientX,y:e.clientY};this.yaw-=dx*.006;this.pitch-=dy*.005;this.clampPitch()});
  const clearLook=e=>{if(e.pointerId===this.lookId)this.lookId=null};
  this.canvas.addEventListener('pointerup',clearLook);this.canvas.addEventListener('pointercancel',clearLook);
  const fire=document.querySelector('#fire');
  fire.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();this.fire=true;fire.setPointerCapture?.(e.pointerId)});
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])fire.addEventListener(ev,()=>this.fire=false);
  window.addEventListener('blur',()=>this.clear());document.addEventListener('visibilitychange',()=>{if(document.hidden)this.clear()});
 }
 mobile(){return matchMedia('(pointer:coarse)').matches}
 clear(){this.move.x=this.move.y=0;this.fire=false;this.joyId=this.lookId=null;this.keys={}}
 clampPitch(){this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch))}
 consume(code){if(this.keys[code]){this.keys[code]=false;return true}return false}
 direction(){return {forward:(this.keys.KeyW||this.keys.ArrowUp?1:0)-(this.keys.KeyS||this.keys.ArrowDown?1:0)-this.move.y,right:(this.keys.KeyD||this.keys.ArrowRight?1:0)-(this.keys.KeyA||this.keys.ArrowLeft?1:0)+this.move.x}}
}
