function setUpGaze(stage){
  if(!stage||!window.PointerEvent||!window.matchMedia)return;
  const pupils=Array.from(stage.querySelectorAll(".pupil"));
  const wantsMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
  const reset=()=>pupils.forEach(p=>p.style.transform="");
  stage.addEventListener("pointermove",event=>{
    if(event.pointerType!=="mouse"||wantsMotion.matches){reset();return;}
    const rect=stage.getBoundingClientRect();
    if(!rect.width||!rect.height){reset();return;}
    const x=(event.clientX-rect.left)/rect.width;
    const y=(event.clientY-rect.top)/rect.height;
    if(x<0||x>1||y<0||y>1){reset();return;}
    const dx=(x-.476)*rect.width,dy=(y-.413)*rect.height;
    const divisor=Math.max(48,Math.hypot(dx,dy));
    const limit=Math.min(3,rect.width*.0065);
    const value="translate("+((dx/divisor)*limit).toFixed(2)+"px, "+((dy/divisor)*limit).toFixed(2)+"px)";
    pupils.forEach(p=>p.style.transform=value);
  });
  stage.addEventListener("pointerleave",reset);
  stage.addEventListener("pointercancel",reset);
}
setUpGaze(document.querySelector(".portrait-stage"));
