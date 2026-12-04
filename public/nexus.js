function frame(){
  requestAnimationFrame(frame);
  if(document.hidden||document.body.classList.contains('browsing'))return;
  x.clearRect(0,0,W,H);
  const m=center();
  pull+=((holding?1:0)-pull)*.08;
  if(Math.random()<.25+pull)spawn(1+Math.floor(pull*5),false);
  x.lineWidth=1.2;
  for(let i=P.length-1;i>=0;i--){
    const p=P[i];
    p.r-=p.s*(.7+pull*2.6);
    p.a+=p.w*(2.2+pull*2)/Math.max(p.r,24);
    if(p.r<m.r*.7){P.splice(i,1);continue}
    const px=m.x+Math.cos(p.a)*p.r,py=m.y+Math.sin(p.a)*p.r*.62;
    const al=Math.min(1,(p.r-m.r*.7)/(m.r*1.2));
    if(p.px!==null){x.strokeStyle='rgba('+p.hue+','+(al*.8)+')';x.beginPath();x.moveTo(p.px,p.py);x.lineTo(px,py);x.stroke()}
    p.px=px;p.py=py;
  }
  for(let i=rings.length-1;i>=0;i--){
    const g=rings[i];g.r+=g.v;g.a-=.018;
    if(g.a<=0){rings.splice(i,1);continue}
    x.strokeStyle='rgba(255,190,110,'+g.a+')';x.lineWidth=2;
    x.beginPath();x.ellipse(m.x,m.y,g.r,g.r*.62,0,0,6.283);x.stroke();
  }
  tx+=(mx*12-tx)*.1;ty+=(my*8-ty)*.1;
  hole.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+(1+pull*.14).toFixed(3)+')';
  hole.style.filter='brightness('+(1+pull*.45).toFixed(2)+')';
  disk.style.transform='rotate('+(mx*7).toFixed(1)+'deg)';
}
addEventListener('pointermove',e=>{mx=(e.clientX/W-.5)*2;my=(e.clientY/H-.5)*2},{passive:true});
hole.addEventListener('pointerdown',()=>{holding=true;spawn(40,true);const m=center();rings.push({r:m.r*1.1,v:3.2,a:.9},{r:m.r*1.1,v:2,a:.6})});
addEventListener('pointerup',()=>{holding=false});
addEventListener('pointercancel',()=>{holding=false});
frame();
})();
