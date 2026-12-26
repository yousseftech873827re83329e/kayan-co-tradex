const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const intro=$('.intro'), nav=$('nav'), menu=$('#menu')
const slides=[
 [$('h1').innerHTML, $('.intro p').textContent,2],
 ['سيارتك الجديدة<br><span>بقسط يناسبك</span>','حدّد سعر السيارة والمقدم المتاح، وهنساعدك تقارن بين عروض التقسيط وتختار مدة السداد المناسبة.',0],
 ['بيتك الجديد<br><span>أقرب مع كيان</span>','من اختيار خطة السداد لتجهيز المستندات، بنساعدك خطوة بخطوة في رحلة شراء عقارك بالتقسيط.',1]
]
let current=0
all('.controls button').forEach((button,i)=>button.onclick=()=>{
 current=(current+(i?1:2))%3
 const [title,copy,service]=slides[current]
 all('.scene img').forEach((img,j)=>img.classList.toggle('show',j===current))
 $('.line').style.setProperty('--x',current*100+'%')
 $('.controls b').textContent='0'+(current+1)
 $('h1').innerHTML=title
 $('.intro p').textContent=copy
 $('.intro button').dataset.ask=service
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) intro.animate([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'none'}],450)
})
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
document.addEventListener('click',e=>{if(e.target!==menu&&nav.classList.contains('open'))menu.click()})
all('nav a').forEach(a=>a.onclick=()=>{all('nav a').forEach(item=>item.classList.toggle('active',item===a))})
const form=$('#numbers'), out=$('output'), request=$('#request'), modal=$('dialog')
let details=''
function update(){
 const [price,deposit,years,rate]=Array.from(form.elements,input=>input.valueAsNumber)
 details=''
 if(deposit>=price){out.value='المقدم لازم يكون أقل من السعر';return}
 if(!form.checkValidity()){out.value=Number.isNaN(rate)?'أدخل نسبة العائد للحساب':'راجع القيم المدخلة';return}
 const r=rate/1200,n=years*12
 const amount=(price-deposit)*(r?r/(1-(1+r)**-n):1/n)
 out.value=amount.toLocaleString('en-US',{maximumFractionDigits:2})+' جنيه'
 details='السعر '+price+' جنيه، المقدم '+deposit+' جنيه، المدة '+n+' شهر، العائد السنوي '+rate+'%، القسط التقديري '+out.value
}
form.oninput=update
form.onsubmit=e=>e.preventDefault()
update()
all('[data-ask]').forEach(btn=>btn.onclick=()=>{
 $('select').selectedIndex=Number(btn.dataset.ask)
 $('textarea').value=btn.closest('#calc')?details:''
 modal.showModal()
})
$('.close').onclick=()=>modal.close()
request.onsubmit=e=>{
 e.preventDefault()
 const data=Array.from(request.querySelectorAll('label'),l=>l.firstChild.textContent+' — '+l.lastElementChild.value)
 const link=document.createElement('a')
 link.download='Kayan-request.txt'
 link.href=URL.createObjectURL(new Blob(['\uFEFFKayan Co Tradex\n'+data.join('\n')],{type:'text/plain;charset=utf-8'}))
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),2000)
 modal.close()
}
