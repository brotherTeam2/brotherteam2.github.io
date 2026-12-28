const $=s=>document.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d')
function draw(){
 const w=canvas.width=canvas.clientWidth*2,h=canvas.height=canvas.clientHeight*2
 ctx.translate(w/2,h/2)
 for(let side of [-1,1]){
 const rgb=side<0?'60,229,199':'152,93,255', glow=ctx.createRadialGradient(side*w*.135,0,0,side*w*.135,0,h*.49)
 glow.addColorStop(0,'rgba('+rgb+',.29)');glow.addColorStop(1,'rgba('+rgb+',0)')
 ctx.fillStyle=glow;ctx.fillRect(-w/2,-h/2,w,h)
 for(let i=0;i<60;i++){
 const x=i*w/120, a=Math.pow(Math.sin(i*.27+side),4),m=Math.max(0,1-Math.abs(i-20)/40)
 const y=h*(.008+.23*m*m*(.25+a*.75)*(.6+.4*Math.sin(i*12.7+i*i)))
 ctx.fillStyle='rgba('+rgb+','+m*m*.9+')'
 ctx.beginPath();ctx.roundRect(x*side-3,-y,6,2*y,3);ctx.fill()
 }
 }
}
new ResizeObserver(draw).observe(canvas)
const slides=document.querySelectorAll('[data-slide]')
function show(button){
 const i=+button.dataset.slide
 $(".screen").dataset.view=i
 $('.screen').style.backgroundPosition=(i*100/7)+'% center'
 $('.screen').ariaLabel=button.ariaLabel
 slides.forEach(b=>b.setAttribute('aria-pressed',b.dataset.slide==i))
}
slides.forEach(b=>b.onclick=()=>{show(b);if(b.classList.contains('card'))$('.art').scrollIntoView({block:'center'})})
show(slides[0])
