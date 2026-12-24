const calendlyURL = 'https://calendly.com/scalelayer-studio/30min';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const icon=(k,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`;
function cards(id,items){$(id).innerHTML=items.map(([i,t,d])=>`<article><span class="badge">${icon(i,24)}</span><h3 class="h4">${t}</h3><p>${d}</p></article>`).join('')}
cards('#issues',[
['Clock','Campaigns wait on builds','The ads are ready, but the campaign page is still in a development queue. Sending traffic to a generic page risks losing the message that earned the click.'],
['Users','Hiring is a commitment','A busy month calls for extra hands. A quieter month still comes with the same payroll.'],
['Workflow','Handoffs take time','Your account manager spends hours translating feedback between designers, developers and the client.']])
cards('#benefits',[
['ShieldCheck','Your name on the work','I stay behind the scenes. You decide who sees the drafts and when the client gets involved.'],
['MousePointerClick','One point of contact','I design and build your Shopify landing page or WordPress site myself. You send feedback directly to me, from the first mockup to the final build.'],
['PencilRuler','AI-assisted, human-reviewed','I use AI to speed up drafts and repetitive tasks. I check the layout, branding and interactions before handoff.']])
$('#prices').insertAdjacentHTML('afterbegin',[
['shopify','Shopify landing page','$200','I use AI to draft headlines, then match the page to your ad and offer.',['One campaign landing page','Ad-to-page message matching','Mobile-first layout and clear CTAs','Shopify build and device checks'],'Plan a Shopify page'],
["ghl-page", "GoHighLevel landing page", "$200", "Conversion-focused landing pages designed and built directly within your agency's GoHighLevel account.", ["One campaign landing page", "Custom design and GoHighLevel build", "Mobile-first responsive layout", "Lead capture form integration", "Testing and white-label handoff"], "Plan a GoHighLevel page"],
['wordpress','WordPress website','$300','I use AI to outline each page, then build a site your client can edit.',['Five responsive pages','Custom design and WordPress build','Navigation and inquiry form','Content setup and handoff'],'Plan a WordPress site'],
["ghl-site", "GoHighLevel website", "$300", "Professional, responsive five-page websites built within GoHighLevel for your agency's clients.", ["Five responsive website pages", "Custom design and GoHighLevel build", "Contact form and calendar integration", "Basic on-page SEO setup", "Testing and white-label handoff"], "Plan a GoHighLevel website"],
["woo", "WooCommerce website", "$500", "Professional WordPress e-commerce websites built with WooCommerce, designed to help your agency's clients sell online.", ["Eight core e-commerce pages", "Up to 20 product uploads", "Payment and shipping setup", "Essential plugin configuration", "Testing and white-label handoff"], "Plan a WooCommerce store"],
["shop-store", "Custom Shopify store", "$1,000", "Bespoke Shopify storefronts designed around your client's brand, customer journey and conversion goals.", ["Custom UI/UX design and Shopify build", "Six custom page templates", "Up to 20 product uploads", "Payment and shipping configuration", "Testing and white-label handoff"], "Plan a custom Shopify store"],
['code','Custom website','Custom quote','I use AI to draft code, then review and test it against your brief.',['Scope and feasibility review','Custom interface development','Integrations agreed in advance','Testing and technical handoff'],'Discuss a custom build']
].map(([img,title,cost,desc,list,cta])=>`<article><div class="dark"><img loading="lazy" width="1536" height="1024" src="public/images/${img}.webp" alt=""></div><div><h3 class="h4">${title}</h3><strong class="h3">${cost}</strong><p>${desc}</p><ul>${list.map(t=>'<li>'+t+'</li>').join('')}</ul><a class="btn" href="#booking">${cta}${icon('ArrowDown')}</a><a class="scope-link" href="#terms-${img}" aria-haspopup="dialog" aria-controls="terms-${img}" aria-label="View scope &amp; terms for ${title}">View scope &amp; terms</a></div></article>`).join(''))
function answers(id,items){$(id).innerHTML=items.map(([q,a])=>`<details><summary>${q}${icon('Plus')}</summary><p>${a}</p></details>`).join('')}
answers('#conditions',[
['What’s included in the price?','The listed price covers the deliverables shown on each service card. I list any extra pages, copywriting, premium themes, apps or hosting costs in the estimate.'],
['Timeline and revisions','I confirm delivery dates, review rounds and feedback deadlines with you in writing before starting. Requests outside the brief get a separate estimate.'],
['Payment and handoff','I confirm the payment schedule and final handoff requirements in the proposal. Your team reviews the build before it goes live.']])
answers('#questions',[
['Will you speak directly to clients?','Your team manages client communication. I only join a client conversation at your invitation, and you decide how to introduce me.'],
['Can you sign an NDA?','Send me your NDA for review so I can confirm the confidentiality requirements before sending client files or access details.'],
['Can you work inside an existing store?','Yes. I review the theme and apps first, then request the access needed for the agreed work. You approve the changes before publication.'],
['What do you need to get started?','Share the target audience, campaign creative, page goal, approved copy, brand assets and desired launch date. I’ll flag missing items before kickoff.'],
['Do you guarantee an increase in conversions?','No. I design around a measurable action. Your offer, traffic and audience also affect results. Compare performance against your baseline after launch.'],
['Is a monthly commitment required?','No. Start with one paid project and decide whether to continue after reviewing the handoff.']])
$('#steps').innerHTML=[['Share your brief','Send the campaign goal, assets and deadline.'],['Agree on scope','Confirm deliverables, price and review points.'],['Review the build','Check the design and staging link, then send consolidated feedback.'],['Deliver to your client','Approve the final checks and present the work under your brand.']].map(([t,d],i)=>`<article><b>0${i+1}</b><h3 class="h5">${t}</h3><p>${d}</p></article>`).join('')
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
all('li:not(.scope li)').forEach(e=>e.insertAdjacentHTML('afterbegin',icon('Check',18)))
const dialog=$('#title').closest('dialog'),menu=$('#menu')
const calendar=$('#calendar'), waiting=$('#waiting')
const eventURL=new URL(calendlyURL)
eventURL.searchParams.set('embed_domain',location.hostname)
eventURL.searchParams.set('embed_type','Inline')
eventURL.searchParams.set('hide_event_type_details','1')
const fallback=setTimeout(()=>{
 $('#availability').textContent='The calendar is taking longer than expected. If it stays unavailable, refresh this page.'
},10000)
window.addEventListener('message',e=>{
 if(e.origin!==eventURL.origin||e.source!==calendar.contentWindow)return
 if(!['calendly.event_type_viewed','calendly.date_and_time_selected','calendly.event_scheduled'].includes(e.data?.event))return
 clearTimeout(fallback)
 waiting.hidden=true
 calendar.removeAttribute('tabindex')
 calendar.removeAttribute('aria-hidden')
})
calendar.src=eventURL.href
$('#privacy').onclick=()=>{
 $('#title').textContent='Your privacy'
 $('#message').textContent=calendlyURL?'Calendly provides the scheduling calendar and processes the details you enter when booking.':'This page does not collect project details. Online booking is not yet available.'
 dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
function toggle(open){menu.setAttribute('aria-expanded',open);$('#links').classList.toggle('open',open);menu.innerHTML=icon(open?'X':'Menu')}
menu.onclick=()=>toggle(!$('#links').classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#links').classList.contains('open')){toggle(false);menu.focus()}})
const filters=all('[data-filter]'),projects=all('[data-kind]')
filters.forEach(tab=>tab.onclick=()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===tab)))
 projects.forEach(card=>card.hidden=tab.dataset.filter!=='all'&&card.dataset.kind!==tab.dataset.filter)
 $('#workStatus').textContent=projects.every(card=>card.hidden)?'No projects to show yet.':''
})
const viewer=$('#viewer'),formats=$('#formats'),design=$('#viewer img')
function showDesign(btn,mode){
 const mobile=mode==='mobile'
 viewer.classList.toggle('phone',mobile)
 if(!btn.dataset.demo)design.src=mobile?btn.dataset.mobile:btn.dataset.src
 if(!btn.dataset.demo)design.alt=btn.dataset.mobile?btn.querySelector('strong').textContent+' landing page — '+mode:btn.querySelector('img').alt+' — full page'
 all('[data-view]').forEach(control=>control.setAttribute('aria-pressed',String(control.dataset.view===mode)))
 $('#viewer [role=region]').scrollTop=0
 if(btn.dataset.demo)sizeDemo()
}
const demo=$('#viewer iframe')
function sizeDemo(){
 if(demo.hidden||!viewer.open)return
 const area=$('#viewer [role=region]')
 const width=viewer.classList.contains('phone')?390:1280
 const scale=Math.min(1,area.clientWidth/width)
 demo.style.width=width+'px'
 demo.style.height=Math.round(Math.min(innerHeight*.72,innerHeight*.9-128)/scale)+'px'
 demo.style.zoom=scale
}
window.addEventListener('resize',sizeDemo)
viewer.addEventListener('close',()=>{demo.removeAttribute('src');demo.hidden=true})
all('[data-src],[data-demo]').forEach(btn=>btn.onclick=()=>{
 design.hidden=!!btn.dataset.demo
 demo.hidden=!btn.dataset.demo
 if(btn.dataset.demo)demo.src=btn.dataset.demo
 $('#projectName').textContent=btn.querySelector('strong').textContent
 formats.hidden=!(btn.dataset.mobile||btn.dataset.demo)
 all('[data-view]').forEach(control=>control.onclick=()=>showDesign(btn,control.dataset.view))
 showDesign(btn,!formats.hidden&&matchMedia('(max-width: 575px)').matches?'mobile':'desktop')
 viewer.showModal()
 sizeDemo()
})
$('#viewer .row button').onclick=()=>viewer.close()

all('.scope-link').forEach(link=>{
 const modal=document.getElementById(link.getAttribute('aria-controls'))
 const content=modal.querySelector('.scope-body')
 link.addEventListener('click',event=>{
   event.preventDefault()
   modal.showModal()
   content.scrollTop=0
 })
 modal.querySelector('button').onclick=()=>modal.close()
 let outside=false
 modal.onpointerdown=e=>{outside=e.target===modal}
 modal.onclick=e=>{if(outside && e.target===modal)modal.close()}
 modal.querySelector('.btn').onclick=()=>{
   modal.close()
   $('#booking').focus({preventScroll:true})
 }
})
