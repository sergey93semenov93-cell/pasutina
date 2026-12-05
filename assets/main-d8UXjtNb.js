import{u as h,r as m,j as e,F as te,C as u,I as f,a as ae,T as se,S as R,b as le,c as B,d as W,e as q,f as Z,g as ie,h as w,i as oe,k as ce,l as de,m as pe,n as J,o as K,p as me,A as xe,q as X,s as Y,t as he,v as ge,w as M,x as ue,y as fe,z as be,B as je,H as F,D as U,E as Ne}from"./policy-BOw35-1e.js";function ve(){const a=h(.1),t=h(.12),l=m.useRef(null),[r,i]=m.useState(-1);return m.useEffect(()=>{const c=l.current;if(!c)return;const s=Array.from(c.querySelectorAll("li")),x=window.matchMedia("(max-width: 1023px) and (hover: none) and (pointer: coarse)");let d;function n(){if(d?.disconnect(),!x.matches){i(-1);return}const p=Math.floor(window.innerHeight/2),$=window.innerHeight-p-1,j=()=>i(s.findIndex(N=>{const{top:T,bottom:I}=N.getBoundingClientRect();return T<=p+1&&I>=p}));d=new IntersectionObserver(j,{rootMargin:`-${p}px 0px -${$}px 0px`});for(const N of s)d.observe(N);j()}return n(),x.addEventListener("change",n),window.addEventListener("resize",n),()=>{d?.disconnect(),x.removeEventListener("change",n),window.removeEventListener("resize",n)}},[]),e.jsx("section",{id:"about",className:"relative border-b border-line bg-paper",children:e.jsxs("div",{className:"shell grid gap-14 py-20 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-24 lg:py-32",children:[e.jsxs("div",{ref:a,className:"lg:sticky lg:top-32 lg:self-start",children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Обо мне"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(38px,5vw,64px)] leading-[1.02] font-semibold tracking-[-0.032em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Меня зовут"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"130ms"},children:"Нина Пасютина"})})]}),e.jsx("p",{className:"rise mt-7 max-w-[42ch] text-[16.5px] leading-[1.62] text-slate",children:"Психолог. Работаю со взрослыми индивидуально, с парами и в группах — помогаю разобраться в отношениях, семейных сценариях и в себе."}),e.jsx("dl",{className:"rise mt-10 m-0 border-t border-line",children:te.map(c=>e.jsxs("div",{className:"group grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b border-line py-4 transition-colors duration-300 hover:bg-sand",children:[e.jsx("dt",{className:"pt-0.5 text-[10.5px] font-bold tracking-[0.14em] text-mist uppercase",children:c.label}),e.jsxs("dd",{className:"m-0",children:[e.jsx("span",{className:"block text-[15px] leading-snug font-semibold text-ink",children:c.value}),c.note&&e.jsx("span",{className:"mt-1 block text-[13px] text-mist",children:c.note})]})]},c.label))}),e.jsxs("a",{href:u.b17,target:"_blank",rel:"noopener noreferrer",className:"group mt-7 inline-flex items-center gap-3 text-[12px] font-bold tracking-[0.1em] text-terra-dark uppercase no-underline transition-colors duration-200 hover:text-terra-deep",children:["Образование и опыт на B17",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]}),e.jsxs("div",{ref:t,children:[e.jsxs("div",{className:"rise flex items-start gap-5 border border-line bg-shell p-7",children:[e.jsx(ae,{className:"mt-1 h-9 w-9 shrink-0 text-terra"}),e.jsx("p",{className:"m-0 font-display text-[clamp(19px,1.9vw,24px)] leading-[1.4] text-ink italic",children:"«Мне было интересно, как история семьи отзывается в сегодняшних отношениях — и почему знакомые слова вдруг звучат чужим голосом»."})]}),e.jsxs("div",{className:"mt-12",children:[e.jsx("p",{className:"eyebrow rise m-0 mb-8",children:"Путь в профессию"}),e.jsxs("ol",{ref:l,className:"relative m-0 list-none p-0",children:[e.jsx("span",{"aria-hidden":!0,className:"absolute top-2 bottom-6 left-[7px] w-px bg-gradient-to-b from-terra via-line-strong to-transparent"}),se.map((c,s)=>e.jsxs("li",{className:"rise group relative pb-11 pl-10 last:pb-0",style:{transitionDelay:`${s*120}ms`},children:[e.jsx("span",{"aria-hidden":!0,className:`absolute top-1.5 left-0 h-[15px] w-[15px] rounded-full border border-terra transition-colors duration-300 motion-reduce:transition-none group-hover:bg-terra ${r===s?"bg-terra":"bg-paper"}`}),e.jsx("p",{className:"m-0 text-[10.5px] font-bold tracking-[0.16em] text-terra-dark uppercase",children:c.period}),e.jsx("h3",{className:"mt-2.5 mb-2.5 font-display text-[25px] leading-tight font-semibold tracking-[-0.02em] text-ink",children:c.title}),e.jsx("p",{className:"m-0 max-w-[54ch] text-[15.5px] leading-[1.66] text-slate",children:c.text})]},c.title))]})]}),e.jsx("div",{className:"rise mt-10 border-t border-line pt-8",children:e.jsx("p",{className:"m-0 max-w-[58ch] text-[16px] leading-[1.68] text-slate",children:"В работе я не остаюсь только слушателем: задаю вопросы, делюсь наблюдениями и говорю, если замечаю, что мы ходим по кругу. Мне важно, чтобы после разговора в жизни что-то менялось — пусть сначала совсем немного."})})]})]})})}const O="np-draft-v1";function ke(a){const t=a.trim();if(!t)return"unknown";const l=t.replace(/\D/g,"");return/^[+\d\s()\-]+$/.test(t)&&l.length>=10&&l.length<=12?"phone":"unknown"}const ye={phone:"Похоже на телефон — Нина позвонит вам.",unknown:""},we=[{key:"max",Icon:le,label:"Написать в MAX",value:"MAX",href:u.max,external:!0},{key:"tg",Icon:B,label:"Написать в Telegram",value:"@NinaPasutina",href:u.telegram,external:!0},{key:"vk",Icon:W,label:"Написать во ВКонтакте",value:"vk.ru/ninapasutina",href:u.vk,external:!0},{key:"tel",Icon:q,label:"Позвонить",value:u.phoneLabel,href:u.phoneHref,external:!1}];function Te({formatId:a,topic:t,onFormatChange:l,onTopicChange:r}){const i=h(),c=h(.08),s=m.useRef(null),[x,d]=m.useState(""),[n,p]=m.useState(""),[$,j]=m.useState(!1),[N,T]=m.useState(!1),[I,A]=m.useState(null),v=m.useRef(null);m.useEffect(()=>{try{const o=window.localStorage.getItem(O);if(!o)return;const g=JSON.parse(o);g.contact&&d(g.contact),g.note&&p(g.note),g.formatId&&l(g.formatId),g.topic&&r(g.topic)}catch{}},[]),m.useEffect(()=>{try{window.localStorage.setItem(O,JSON.stringify({contact:x,note:n,formatId:a,topic:t}))}catch{}},[x,n,a,t]),m.useEffect(()=>()=>{v.current&&window.clearTimeout(v.current)},[]);const b=m.useMemo(()=>R.find(o=>o.id===a)??null,[a]),D=ke(x),k=D!=="unknown",P=$&&x.trim().length>0&&!k,C=m.useMemo(()=>{const o=["Здравствуйте, Нина! Хочу договориться о встрече."];return b&&o.push(`Формат: ${b.title} — ${b.duration}, ${b.price}.`),t&&o.push(`Тема: ${t.toLowerCase()}.`),n.trim()&&o.push(`Коротко о ситуации: ${n.trim()}`),o.push(`Связаться со мной: ${x.trim()}`),o.join(`
`)},[b,t,n,x]),E=o=>{A(o),v.current&&window.clearTimeout(v.current),v.current=window.setTimeout(()=>A(null),3200)},_=async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(C);else{const o=document.createElement("textarea");o.value=C,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}E("Сообщение скопировано")}catch{E("Не удалось скопировать — выделите текст вручную")}},V=o=>{if(o.preventDefault(),j(!0),!k){s.current?.focus();return}T(!0),E("Сообщение готово")},G=`${u.telegram}?text=${encodeURIComponent(C)}`;return e.jsxs("section",{id:"contact",className:"relative overflow-hidden bg-ink text-paper",children:[e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 opacity-[0.14] grain-layer"}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(65% 60% at 85% 8%, rgba(189,103,75,0.34) 0%, rgba(189,103,75,0) 62%), radial-gradient(55% 55% at 5% 95%, rgba(107,122,99,0.30) 0%, rgba(107,122,99,0) 60%)"}}),e.jsxs("div",{className:"shell relative grid gap-14 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20 lg:py-32",children:[e.jsxs("div",{ref:i,children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra-light"}),e.jsx("p",{className:"eyebrow m-0 text-terra-light",children:"Запись"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(40px,5.4vw,68px)] leading-[1.02] font-semibold tracking-[-0.032em]",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Договориться"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-light",style:{transitionDelay:"130ms"},children:"о встрече"})})]}),e.jsx("p",{className:"rise mt-7 max-w-[44ch] text-[17px] leading-[1.6] text-paper/80",children:"Вы можете написать или позвонить сами. Если удобнее, чтобы Нина связалась с вами первой, оставьте контакт — форма соберёт короткое сообщение, и вы отправите его одним нажатием."}),e.jsx("div",{className:"rise mt-10 border-t border-paper/20",children:we.map(({key:o,Icon:g,label:Q,value:ee,href:re,external:ne})=>e.jsxs("a",{href:re,...ne?{target:"_blank",rel:"noopener noreferrer"}:{},className:"group flex items-center gap-5 border-b border-paper/20 py-5 no-underline transition-colors duration-300 hover:bg-paper/[0.06]",children:[e.jsx(g,{className:"h-7 w-7 shrink-0 text-terra-light transition-transform duration-400 group-hover:-translate-y-0.5"}),e.jsxs("span",{className:"flex-1",children:[e.jsx("span",{className:"block text-[10.5px] font-bold tracking-[0.16em] text-paper/55 uppercase",children:Q}),e.jsx("span",{className:"mt-1 block font-display text-[21px] text-paper",children:ee})]}),e.jsx("span",{"aria-hidden":"true",className:"mr-2 inline-flex h-8 w-12 shrink-0 items-center justify-center rounded-lg border-2 border-terra-light text-terra-light motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105",children:e.jsx(f,{strokeWidth:2,className:"size-4"})})]},o))}),e.jsxs("p",{className:"rise mt-7 flex items-start gap-3 text-[13.5px] leading-relaxed text-paper/60",children:[e.jsx(Z,{className:"mt-0.5 h-5 w-5 shrink-0 text-paper/55"}),"Для первого сообщения достаточно: «Здравствуйте, Нина. Хочу договориться о встрече»."]})]}),e.jsxs("div",{ref:c,className:"rise",children:[e.jsx("div",{className:"border border-paper/20 bg-paper/[0.04] p-6 backdrop-blur-[2px] sm:p-9",children:N?e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"flex h-11 w-11 shrink-0 items-center justify-center border border-success-soft/70 bg-success-soft/15 text-success-soft",children:e.jsx(w,{className:"h-5 w-5"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"m-0 font-display text-[24px] font-semibold tracking-[-0.02em]",children:"Сообщение готово"}),e.jsx("p",{className:"m-0 mt-1 text-[13.5px] text-paper/60",children:"Осталось отправить его удобным способом."})]})]}),e.jsx("pre",{className:"m-0 mb-7 max-h-[240px] overflow-auto border border-paper/20 bg-ink/60 p-5 font-sans text-[14.5px] leading-[1.7] whitespace-pre-wrap text-paper/85",children:C}),e.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row",children:[e.jsxs("a",{href:G,target:"_blank",rel:"noopener noreferrer",onClick:()=>{_()},className:"group inline-flex min-h-[54px] flex-1 items-center justify-center gap-3 border border-terra bg-terra px-5 text-[12px] font-bold tracking-[0.1em] text-shell uppercase no-underline transition-colors duration-300 hover:border-terra-light hover:bg-terra-light",children:[e.jsx(B,{className:"h-5 w-5"}),"Отправить в Telegram"]}),e.jsxs("a",{href:u.vk,target:"_blank",rel:"noopener noreferrer",onClick:()=>{_()},className:"group inline-flex min-h-[54px] flex-1 items-center justify-center gap-3 border border-paper/35 px-5 text-[12px] font-bold tracking-[0.1em] text-paper uppercase no-underline transition-colors duration-300 hover:border-terra-light hover:text-terra-light",children:[e.jsx(W,{className:"h-5 w-5"}),"ВКонтакте"]})]}),e.jsxs("div",{className:"mt-3 flex flex-col gap-3 sm:flex-row",children:[e.jsxs("button",{type:"button",onClick:()=>{_()},className:"inline-flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-3 border border-paper/25 bg-transparent px-5 text-[12px] font-bold tracking-[0.1em] text-paper/80 uppercase transition-colors duration-300 hover:border-paper/60 hover:text-paper",children:[e.jsx(oe,{className:"h-4 w-4"}),"Скопировать текст"]}),e.jsxs("a",{href:u.phoneHref,className:"inline-flex min-h-[50px] flex-1 items-center justify-center gap-3 border border-paper/25 px-5 text-[12px] font-bold tracking-[0.1em] text-paper/80 uppercase no-underline transition-colors duration-300 hover:border-paper/60 hover:text-paper",children:[e.jsx(q,{className:"h-4 w-4"}),u.phoneLabel]})]}),e.jsx("button",{type:"button",onClick:()=>T(!1),className:"mt-6 cursor-pointer border-0 bg-transparent p-0 text-[13px] font-semibold text-paper/60 underline underline-offset-4 transition-colors duration-200 hover:text-terra-light",children:"Изменить данные"})]}):e.jsxs("form",{onSubmit:V,noValidate:!0,children:[e.jsx("h3",{className:"m-0 font-display text-[26px] font-semibold tracking-[-0.02em]",children:"Оставить контакт для Нины"}),e.jsx("p",{className:"mt-2.5 mb-8 text-[14px] leading-relaxed text-paper/65",children:"Данные никуда не отправляются автоматически: вы сами решаете, где отправить готовое сообщение."}),e.jsx("label",{className:"mb-2.5 block text-[10.5px] font-bold tracking-[0.16em] text-paper/55 uppercase",children:"Формат встречи"}),e.jsx("div",{className:"mb-6 grid gap-2 sm:grid-cols-3",children:R.map(o=>{const g=o.id===a;return e.jsxs("button",{type:"button",onClick:()=>l(g?null:o.id),"aria-pressed":g,className:`cursor-pointer border px-3 py-3 text-left transition-all duration-300 ${g?"border-terra-light bg-terra/25 text-paper":"border-paper/25 bg-transparent text-paper/70 hover:border-paper/60 hover:text-paper"}`,children:[e.jsx("span",{className:"block text-[13px] leading-tight font-semibold",children:o.title}),e.jsxs("span",{className:"mt-1 block text-[11.5px] text-paper/55",children:[o.duration," · ",o.price]})]},o.id)})}),t&&e.jsxs("div",{className:"mb-6 flex flex-wrap items-center gap-3 border border-paper/20 bg-ink/40 px-4 py-3",children:[e.jsx("span",{className:"text-[10.5px] font-bold tracking-[0.16em] text-paper/50 uppercase",children:"Тема"}),e.jsx("span",{className:"font-display text-[17px] text-terra-light italic",children:t}),e.jsx("button",{type:"button",onClick:()=>r(null),"aria-label":"Убрать тему",className:"ml-auto cursor-pointer border-0 bg-transparent p-1 text-paper/50 transition-colors duration-200 hover:text-terra-light",children:e.jsx(ie,{className:"h-4 w-4"})})]}),e.jsx("label",{htmlFor:"contact-value",className:"mb-2.5 block text-[10.5px] font-bold tracking-[0.16em] text-paper/55 uppercase",children:"Куда вам ответить?"}),e.jsx("input",{id:"contact-value",ref:s,value:x,onChange:o=>d(o.target.value),onBlur:()=>j(!0),type:"tel",inputMode:"tel",placeholder:"+7 900 000-00-00",autoComplete:"tel",spellCheck:!1,className:`w-full border bg-ink/50 px-4 py-4 text-[16px] text-paper transition-colors duration-300 outline-none placeholder:text-paper/45 ${P?"border-danger-soft":k?"border-success-soft":"border-paper/25 focus:border-terra-light"}`}),e.jsx("p",{className:"mt-2.5 mb-6 flex min-h-[20px] items-center gap-2 text-[12.5px]",role:"status",children:P?e.jsx("span",{className:"text-danger-soft",children:"Укажите номер телефона."}):k?e.jsxs("span",{className:"flex items-center gap-2 text-success-soft",children:[e.jsx(w,{className:"h-4 w-4"}),ye[D]]}):e.jsx("span",{className:"text-paper/60",children:"Нина позвонит по указанному номеру."})}),e.jsx("label",{htmlFor:"contact-note",className:"mb-2.5 block text-[10.5px] font-bold tracking-[0.16em] text-paper/55 uppercase",children:"Коротко о ситуации — по желанию"}),e.jsx("textarea",{id:"contact-note",value:n,onChange:o=>p(o.target.value.slice(0,320)),rows:3,placeholder:"Например: часто ссоримся с партнёром из-за одного и того же.",className:"w-full resize-none border border-paper/25 bg-ink/50 px-4 py-3.5 text-[15px] leading-relaxed text-paper transition-colors duration-300 outline-none placeholder:text-paper/45 focus:border-terra-light"}),e.jsxs("p",{className:"mt-2 mb-7 text-right text-[11.5px] text-paper/55",children:[n.length,"/320"]}),e.jsxs("button",{type:"submit",className:`group inline-flex min-h-[56px] w-full cursor-pointer items-center justify-center gap-3 border px-6 text-[12.5px] font-bold tracking-[0.1em] uppercase transition-all duration-300 ${k?"border-terra bg-terra text-shell hover:border-terra-light hover:bg-terra-light":"border-paper/30 bg-transparent text-paper/55 hover:border-paper/60 hover:text-paper"}`,children:["Собрать сообщение",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]})}),e.jsx("div",{className:"mt-5 grid gap-px border border-paper/15 bg-paper/15 sm:grid-cols-3",children:[{k:"Стоимость",v:b?b.price:`от ${R[0].price}`},{k:"Длительность",v:b?b.duration:"60 минут"},{k:"Формат",v:"По договорённости"}].map(o=>e.jsxs("div",{className:"bg-ink px-5 py-5",children:[e.jsx("p",{className:"m-0 text-[10px] font-bold tracking-[0.16em] text-paper/60 uppercase",children:o.k}),e.jsx("p",{className:"mt-2 mb-0 font-display text-[19px] text-paper",children:o.v})]},o.k))})]})]}),e.jsx("div",{"aria-live":"polite",className:"pointer-events-none fixed right-4 bottom-4 z-50 flex justify-end sm:right-7 sm:bottom-7",children:I&&e.jsxs("div",{className:"pointer-events-auto flex items-center gap-3 border border-terra bg-paper px-5 py-3.5 text-[13px] font-semibold text-ink shadow-[0_22px_44px_-28px_rgba(0,0,0,0.9)]",children:[e.jsx(w,{className:"h-4 w-4 text-terra-dark"}),I]})})]})}const Ie=""+new URL("diploma-01-Cg15UGd0.jpg",import.meta.url).href,Ce=""+new URL("diploma-02-Ca-KCZM5.jpg",import.meta.url).href,Se=""+new URL("diploma-03-D2YJtEfc.jpg",import.meta.url).href,Re=""+new URL("diploma-04-QUb9iYNL.jpg",import.meta.url).href,$e=""+new URL("diploma-05-DZX7EOAn.jpg",import.meta.url).href,Ee=""+new URL("diploma-06-aligned-B6ZxKW1y.jpg",import.meta.url).href,_e=""+new URL("diploma-07-aligned-CdAPm6Ks.jpg",import.meta.url).href,Le=""+new URL("diploma-08-aligned-DAg3b8wF.jpg",import.meta.url).href,Ae=""+new URL("diploma-09-DgHgnUAr.jpg",import.meta.url).href,De=""+new URL("diploma-10-aligned-DpW0c46W.jpg",import.meta.url).href,Pe=""+new URL("diploma-11-aligned-BNGkbFEz.jpg",import.meta.url).href,Me=""+new URL("diploma-12-AJ7Iu88c.jpg",import.meta.url).href,Fe=""+new URL("diploma-13-BJq9TZCe.jpg",import.meta.url).href,Ue=""+new URL("diploma-14-ByUJSefY.jpg",import.meta.url).href,S=[{type:"Диплом с отличием · 1984",name:"Педагогика и психология (дошкольная)",organisation:"Московский государственный заочный педагогический институт · Москва",image:Ie},{type:"Диплом о профессиональной переподготовке · 2006",name:"Психологическое консультирование",organisation:"Институт психоанализа (факультет психоанализа) · Москва",image:Ce},{type:"Свидетельство о повышении квалификации · 2012",name:"Обучающий терапевт (мастер) системно-феноменологической психотерапии и системных расстановок",organisation:"Институт консультирования и системных решений (ИКСР), ППЛ, ISCA · Москва",image:Se},{type:"Свидетельство о квалификации · ИКСР",name:"Национальный тренер системно-феноменологической психотерапии и системных расстановок",organisation:"Институт консультирования и системных решений (ИКСР), Профессиональная Психотерапевтическая лига · Москва",image:Re},{type:"Свидетельство о квалификации · ИКСР",name:"Национальный тренер-супервизор системно-феноменологической психотерапии и системных расстановок",organisation:"Институт консультирования и системных решений (ИКСР), Профессиональная Психотерапевтическая лига · Москва",image:$e},{type:"Свидетельство · 2009",name:"Структурные расстановки и расстановки внутренних частей",organisation:"ИКСР совместно с APSYS (Институт системной практики, работы с расстановками и реконструкцией, Австрия) · Москва",image:Ee,portrait:!0},{type:"Свидетельство · 2009",name:"Расстановочная работа с зависимыми людьми и членами их семей",organisation:"Институт консультирования и системных решений (ИКСР) · Москва",image:_e,portrait:!0},{type:"Свидетельство · 2009",name:"Консультирование и терапевтическая работа с парами",organisation:"ИКСР совместно с Вислохским институтом системных решений (Германия) · Москва",image:Le,portrait:!0},{type:"Сертификат · 2009",name:"Законы управления и успеха в организациях",organisation:"Институт консультирования и системных решений (ИКСР) · Москва",image:Ae,portrait:!0},{type:"Сертификат участия · 2011",name:"Второй Международный Евроазиатский конгресс по системным расстановкам «Время перемен»",organisation:"ИКСР, ППЛ, Международная академия психологических наук (МАПН), WISL · Москва",image:De},{type:"Сертификат тренера конгресса · 2014",name:"Третий Международный Евроазиатский конгресс по системным расстановкам «Сердце Сибири»",organisation:"Институт консультирования и системных решений (ИКСР), Профессиональная психотерапевтическая лига · Новосибирск",image:Pe},{type:"Удостоверение о повышении квалификации · 2023",name:"Терапия идентичности",organisation:"ЧУ ДПО «ИСТОК» (Санкт-Петербургский институт системной травматерапии) · Санкт-Петербург",image:Me},{type:"Сертификат конференции · 2025",name:"Конференция «Травма и встреча»",organisation:"Санкт-Петербургский институт системной травматерапии «ИСТОК» · Санкт-Петербург",image:Fe},{type:"Сертификат конференции · 2026",name:"Конференция «Точка сборки. Восстановление профессиональной идентичности и организационной устойчивости в Терапии идентичности»",organisation:"Санкт-Петербургский институт системной травматерапии «ИСТОК» · Санкт-Петербург",image:Ue}];function Oe(){const a=h(.18),[t,l]=m.useState(0),[r,i]=m.useState(!1),c=m.useRef(null),s=S[t],x=n=>e.jsx("span",{className:s.portrait?"diploma-frame diploma-frame-portrait":"diploma-frame",children:e.jsx("img",{className:n?void 0:"diplomas-image",src:s.image,alt:`${s.type} — ${s.name}`,onClick:p=>{p.stopPropagation(),n||i(!0)}})}),d=n=>{l(p=>(p+n+S.length)%S.length)};return m.useEffect(()=>{if(!r)return;const n=p=>{p.key==="Escape"&&i(!1),p.key==="ArrowLeft"&&d(-1),p.key==="ArrowRight"&&d(1)};return document.addEventListener("keydown",n),()=>document.removeEventListener("keydown",n)},[r]),e.jsxs("section",{ref:a,id:"diplomas",className:"diplomas-section",children:[e.jsxs("div",{className:"diplomas-inner",children:[e.jsx("p",{className:"diplomas-eyebrow",children:"Образование"}),e.jsxs("h2",{className:"diplomas-title",children:["Дипломы ",e.jsx("em",{children:"и сертификаты"})]}),e.jsxs("div",{className:"diplomas-card",children:[e.jsxs("div",{className:"diplomas-stage diplomas-stage-framed",onTouchStart:n=>{c.current=n.touches[0]?.clientX??null},onTouchEnd:n=>{if(c.current===null)return;const p=n.changedTouches[0].clientX-c.current;Math.abs(p)>45&&d(p<0?1:-1),c.current=null},children:[x(!1),e.jsxs("div",{className:"diplomas-nav","aria-label":"Навигация по дипломам",children:[e.jsx("button",{type:"button",className:"diplomas-arrow",onClick:()=>d(-1),"aria-label":"Предыдущий документ",children:"‹"}),e.jsx("div",{className:"diplomas-dots",children:S.map((n,p)=>e.jsx("button",{type:"button",className:`diplomas-dot ${p===t?"is-active":""}`,onClick:()=>l(p),"aria-label":`Документ ${p+1}`,"aria-current":p===t?"true":void 0},n.image))}),e.jsx("button",{type:"button",className:"diplomas-arrow",onClick:()=>d(1),"aria-label":"Следующий документ",children:"›"})]})]}),e.jsxs("div",{className:"diplomas-caption",children:[e.jsx("p",{className:"diplomas-type",children:s.type}),e.jsx("p",{className:"diplomas-name",children:s.name}),e.jsx("p",{className:"diplomas-organisation",children:s.organisation})]})]})]}),r&&e.jsxs("div",{className:"diplomas-modal",role:"dialog","aria-modal":"true","aria-label":"Просмотр диплома",onClick:()=>i(!1),children:[e.jsx("button",{type:"button",className:"diplomas-modal-arrow diplomas-modal-prev",onClick:n=>{n.stopPropagation(),d(-1)},"aria-label":"Предыдущий документ",children:"‹"}),x(!0),e.jsx("button",{type:"button",className:"diplomas-modal-arrow diplomas-modal-next",onClick:n=>{n.stopPropagation(),d(1)},"aria-label":"Следующий документ",children:"›"}),e.jsx("button",{type:"button",className:"diplomas-close",onClick:()=>i(!1),"aria-label":"Закрыть",children:"×"})]})]})}function He(){const a=h(),t=h(.08),[l,r]=m.useState(0);return e.jsx("section",{id:"faq",className:"relative border-b border-line bg-paper",children:e.jsxs("div",{className:"shell grid gap-12 py-20 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] lg:gap-24 lg:py-28",children:[e.jsxs("div",{ref:a,className:"lg:sticky lg:top-32 lg:self-start",children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Перед записью"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(36px,4.6vw,58px)] leading-[1.03] font-semibold tracking-[-0.032em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Частые"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"130ms"},children:"вопросы"})})]}),e.jsx("p",{className:"rise mt-7 max-w-[34ch] text-[16px] leading-[1.62] text-slate",children:"Здесь — ответы на практические вопросы, которые обычно возникают до первой встречи. Если вашего вопроса тут нет, его можно задать в сообщении."}),e.jsxs("div",{className:"rise mt-8 flex items-center gap-4 border-t border-line pt-6 text-[13px] text-mist",children:[e.jsxs("span",{className:"relative flex h-2.5 w-2.5",children:[e.jsx("span",{className:"absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-sage"}),e.jsx("span",{className:"relative inline-flex h-2.5 w-2.5 rounded-full bg-sage/70"})]}),"Отвечаю обычно в течение дня"]})]}),e.jsx("div",{ref:t,className:"border-t border-line",children:ce.map((i,c)=>{const s=l===c;return e.jsxs("div",{className:"rise border-b border-line",style:{transitionDelay:`${c*70}ms`},children:[e.jsx("h3",{className:"m-0",children:e.jsxs("button",{type:"button",onClick:()=>r(s?null:c),"aria-expanded":s,className:"group flex w-full cursor-pointer items-start justify-between gap-6 border-0 bg-transparent py-6 text-left transition-colors duration-300 hover:text-terra-deep",children:[e.jsxs("span",{className:"flex items-start gap-5",children:[e.jsx("span",{className:"mt-1.5 font-sans text-[11px] font-bold tracking-[0.14em] text-terra",children:String(c+1).padStart(2,"0")}),e.jsx("span",{className:`font-display text-[clamp(19px,1.9vw,23px)] leading-[1.28] font-semibold tracking-[-0.02em] transition-colors duration-300 ${s?"text-terra-deep":"text-ink"}`,children:i.q})]}),e.jsxs("span",{"aria-hidden":!0,className:`relative mt-1.5 h-5 w-5 shrink-0 transition-transform duration-400 ${s?"rotate-180":""}`,children:[e.jsx("span",{className:"absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-terra-dark"}),e.jsx("span",{className:`absolute top-0 left-1/2 h-5 w-px -translate-x-1/2 bg-terra-dark transition-opacity duration-300 ${s?"opacity-0":"opacity-100"}`})]})]})}),e.jsx("div",{className:"grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",style:{gridTemplateRows:s?"1fr":"0fr"},children:e.jsx("div",{className:"overflow-hidden",children:e.jsx("p",{className:`m-0 max-w-[62ch] pb-7 pl-[42px] text-[15.5px] leading-[1.68] text-slate transition-opacity duration-400 ${s?"opacity-100":"opacity-0"}`,children:i.a})})})]},i.q)})})]})})}const ze=""+new URL("nina-portrait-DdHC02nP.jpg",import.meta.url).href,Be=[{Icon:pe,title:"Спокойное пространство",text:"Можно не спешить и говорить своими словами"},{Icon:J,title:"Удобный формат",text:"Встречи подстраиваем под вашу ситуацию"},{Icon:K,title:"60 минут",text:"Ритм встреч подбираем вместе"}];function We(){const a=h(.05),t=de(22);return e.jsxs("section",{id:"top",className:"relative overflow-hidden pt-[var(--header-height,68px)]",children:[e.jsxs("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",children:[e.jsx("div",{className:"absolute -top-40 -left-32 h-[620px] w-[620px] rounded-full opacity-70 blur-[90px]",style:{background:"radial-gradient(circle, rgba(215,131,102,0.30) 0%, rgba(215,131,102,0) 68%)"}}),e.jsx("div",{className:"absolute top-24 right-[-12%] h-[560px] w-[560px] rounded-full opacity-80 blur-[100px]",style:{background:"radial-gradient(circle, rgba(107,122,99,0.24) 0%, rgba(107,122,99,0) 70%)"}})]}),e.jsxs("div",{ref:a,className:"shell relative grid items-start gap-8 pt-9 pb-18 sm:pt-6 lg:grid-cols-[minmax(0,1.06fr)_minmax(340px,0.62fr)] lg:gap-20 lg:pb-24",children:[e.jsxs("div",{className:"@container min-w-0",children:[e.jsx("div",{className:"rise",children:e.jsxs("p",{className:"experience-badge",children:[e.jsxs("svg",{className:"experience-crown","aria-hidden":"true",viewBox:"0 0 42 25",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round",strokeLinecap:"round",children:[e.jsx("path",{d:"m5 7 9 6 7-10 7 10 9-6-4 12H9Z"}),e.jsx("path",{d:"M10 22h22"})]}),e.jsxs("span",{className:"experience-years",children:[e.jsx("span",{children:"Более"})," ",e.jsx("strong",{children:"30"})," ",e.jsx("span",{children:"лет"})]})," ",e.jsx("span",{className:"experience-field",children:"в психологии"}),e.jsx("span",{"aria-hidden":"true",className:"experience-ornament",children:"◆"})]})}),e.jsxs("h1",{className:"m-0 font-display text-[min(12.4cqw,100px)] leading-[0.96] font-semibold tracking-[-0.035em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{style:{transitionDelay:"80ms"},children:"Возвращение"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"220ms"},children:"к себе"})})]}),e.jsx("p",{className:"rise mt-4 max-w-[620px] text-[clamp(16px,1.35vw,19px)] leading-[1.48] text-slate",style:{transitionDelay:"380ms"},children:"Психолог, травматерапевт. Работаю с тревогой, границами, отношениями в паре, в бизнесе (оргконсультирование) и родительской семье, с желанием стать мамой/сопровождение беременных, с зависимостями, болезнями и симптомами."}),e.jsx("p",{className:"rise mt-3 max-w-[560px] border-l border-line pl-5 text-[15px] leading-[1.6] text-mist italic",style:{transitionDelay:"460ms"},children:"Если трудно подобрать слова, можно начать с простого «здравствуйте»."}),e.jsxs("div",{className:"rise mt-5 flex flex-wrap items-center gap-x-5 gap-y-2",style:{transitionDelay:"540ms"},children:[e.jsx("a",{href:"#contact",className:"hero-cta group inline-flex min-h-[50px] sm:min-h-[60px] items-center rounded-[16px] border border-terra bg-terra px-5 sm:px-8 text-[15px] font-bold tracking-[0.08em] text-shell uppercase no-underline transition-all duration-300",children:"Договориться о встрече"}),e.jsx("a",{href:"#about",className:"hero-intro-button inline-flex min-h-[46px] items-center rounded-[16px] border border-terra px-5 text-[15px] font-semibold text-terra-dark no-underline",children:"Познакомиться"})]})]}),e.jsxs("div",{className:"rise relative mx-auto w-[min(92%,388px)]",style:{transitionDelay:"300ms"},children:[e.jsx("div",{"aria-hidden":!0,className:"absolute inset-x-6 -bottom-6 top-10 rounded-t-full bg-sand"}),e.jsx("figure",{ref:t,className:"relative m-0 overflow-hidden rounded-t-full bg-sand shadow-[0_30px_60px_-30px_rgba(31,43,52,0.35)]",children:e.jsx("img",{src:ze,alt:"Нина Пасютина, психолог",className:"block h-auto w-full",loading:"eager",decoding:"async"})})]})]}),e.jsx("div",{className:"relative border-y border-line bg-shell",children:e.jsx("div",{className:"shell grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0",children:Be.map(({Icon:l,title:r,text:i})=>e.jsxs("div",{className:"group flex items-start gap-4 py-6 transition-colors duration-300 hover:bg-sand sm:px-6 sm:first:pl-0 sm:last:pr-0",children:[e.jsx(l,{className:"mt-0.5 h-7 w-7 shrink-0 text-terra transition-transform duration-500 group-hover:-translate-y-0.5"}),e.jsxs("div",{children:[e.jsx("p",{className:"m-0 text-[14.5px] font-semibold text-ink",children:r}),e.jsx("p",{className:"m-0 mt-1 text-[13px] leading-snug text-mist",children:i})]})]},r))})})]})}const qe=["Скорее наоборот. Вы уже много лет стараетесь быть удобнее, спокойнее и внимательнее к другим. Терпите, сглаживаете, находите объяснения чужим поступкам и очень стараетесь не создавать сложностей.","Какое-то время это правда помогает. Но постепенно сами усилия становятся частью проблемы: тревога требует новых проверок, вина — новых уступок, а страх ссоры заставляет молчать до тех пор, пока молчать уже невозможно.","В разговоре мы смотрим не только на то, что вы чувствуете сейчас, но и на то, что снова возвращает вас в этот круг. Часто он начался задолго до вас — в другой семье и в другом поколении."];function Ze(){const a=h(.12);return e.jsxs("section",{className:"relative overflow-x-clip bg-ink text-paper",children:[e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 opacity-[0.16] grain-layer"}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(70% 55% at 12% 0%, rgba(189,103,75,0.30) 0%, rgba(189,103,75,0) 62%), radial-gradient(60% 60% at 96% 100%, rgba(62,98,116,0.35) 0%, rgba(62,98,116,0) 65%)"}}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 overflow-hidden",children:e.jsxs("svg",{className:"absolute -top-28 -left-24 h-[440px] w-[440px] animate-drift text-paper/10",viewBox:"0 0 400 400",fill:"none",children:[e.jsx("circle",{cx:"200",cy:"200",r:"180",stroke:"currentColor"}),e.jsx("circle",{cx:"200",cy:"200",r:"120",stroke:"currentColor"}),e.jsx("circle",{cx:"200",cy:"200",r:"60",stroke:"currentColor"})]})}),e.jsxs("div",{ref:a,className:"shell relative grid gap-12 py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-24 lg:py-32",children:[e.jsxs("div",{className:"lg:sticky lg:top-32 lg:self-start",children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra-light"}),e.jsx("p",{className:"eyebrow m-0 text-terra-light",children:"Почему так происходит"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(36px,4.6vw,58px)] leading-[1.05] font-semibold tracking-[-0.03em]",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Что я делаю не так?"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-light",style:{transitionDelay:"220ms"},children:"Может я мало стараюсь?"})})]}),e.jsxs("figure",{className:"rise mt-10 border-t border-paper/20 pt-8",style:{transitionDelay:"260ms"},children:[e.jsx(me,{className:"h-8 w-8 text-terra-light/80"}),e.jsx("blockquote",{className:"mt-5 font-display text-[clamp(20px,2.1vw,26px)] leading-[1.35] italic",children:"«Мы редко повторяем то, что выбрали. Чаще — то, что когда-то помогло выжить»."})]})]}),e.jsxs("div",{className:"flex flex-col gap-7 lg:pt-4",children:[qe.map((t,l)=>e.jsx("p",{className:"rise m-0 text-[clamp(16px,1.35vw,19px)] leading-[1.68] text-paper/80",style:{transitionDelay:`${140+l*110}ms`},children:l===0?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"float-left mr-3 font-display text-[62px] leading-[0.78] text-terra-light",children:t.slice(0,1)}),t.slice(1)]}):t},l)),e.jsx("div",{className:"rise mt-2 grid gap-px border border-paper/15 bg-paper/15 sm:grid-cols-3",style:{transitionDelay:"500ms"},children:[{k:"Что видно",v:"Повторяющийся круг"},{k:"Где ищем",v:"История семьи"},{k:"К чему идём",v:"Своё решение"}].map(t=>e.jsxs("div",{className:"bg-ink px-5 py-6",children:[e.jsx("p",{className:"m-0 text-[10.5px] font-bold tracking-[0.16em] text-terra-light uppercase",children:t.k}),e.jsx("p",{className:"mt-3 mb-0 font-display text-[21px] leading-tight text-paper",children:t.v})]},t.k))})]})]})]})}function Je(){const a=h(),t=h(.08),l=h(.2);return e.jsx("section",{id:"reading",className:"relative border-b border-line bg-shell",children:e.jsxs("div",{className:"shell py-20 lg:py-28",children:[e.jsxs("div",{ref:a,className:"flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-20",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Из моего канала"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(38px,5vw,64px)] leading-[1.02] font-semibold tracking-[-0.032em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Можно начать"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"130ms"},children:"с чтения"})})]})]}),e.jsx("p",{className:"rise m-0 max-w-[36ch] text-[16.5px] leading-[1.6] text-slate",children:"Если пока хочется сначала присмотреться — в канале я пишу примерно так же, как говорю на встречах: без сложных терминов, но и не упрощая смысл."})]}),e.jsx("div",{ref:t,className:"mt-12 grid gap-5 lg:grid-cols-3 lg:mt-16 lg:gap-6",children:xe.map((r,i)=>e.jsxs("a",{href:r.href,target:"_blank",rel:"noopener noreferrer",className:"rise group flex flex-col border border-line bg-paper p-6 no-underline transition-colors duration-300 hover:border-terra sm:p-7",style:{transitionDelay:`${i*110}ms`},children:[e.jsxs("div",{className:"flex items-center justify-between gap-4",children:[e.jsx("span",{className:"inline-block rounded-full bg-sand px-3 py-1.5 text-[10.5px] font-bold tracking-[0.14em] text-terra-dark uppercase",children:r.topic}),e.jsx("span",{className:"font-display text-[22px] leading-none text-line-strong italic",children:String(i+1).padStart(2,"0")})]}),e.jsx("h3",{className:"mt-6 mb-0 font-display text-[clamp(22px,2.2vw,27px)] leading-[1.18] font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-terra-deep",children:r.title}),e.jsx("p",{className:"mt-3 mb-0 text-[15px] leading-[1.6] text-slate",children:r.text}),e.jsxs("span",{className:"mt-auto flex items-center gap-3 pt-6 text-[12px] font-bold tracking-[0.1em] text-ink-soft uppercase transition-colors duration-300 group-hover:text-terra-deep",children:["Читать статью",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]},r.title))}),e.jsxs("div",{ref:l,className:"rise mt-9 flex flex-wrap items-center justify-between gap-5",children:[e.jsx("p",{className:"m-0 text-[15px] text-mist",children:"Новые тексты появляются в Telegram-канале — там же можно оставить вопрос в комментариях."}),e.jsxs("a",{href:u.channel,target:"_blank",rel:"noopener noreferrer",className:"group inline-flex items-center gap-3 border border-line-strong px-6 py-4 text-[12px] font-bold tracking-[0.1em] text-ink uppercase no-underline transition-colors duration-300 hover:border-terra-dark hover:bg-terra-dark hover:text-shell",children:["Смотреть канал",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]})]})})}const Ke=[X,K,Y];function Xe({selected:a,onSelect:t}){const l=h(),r=h(.08),i=h(.15),c=h(.25);return e.jsx("section",{id:"sessions",className:"relative border-b border-line bg-paper",children:e.jsxs("div",{className:"shell py-20 lg:py-28",children:[e.jsxs("div",{ref:l,className:"flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-20",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Консультации"})]}),e.jsxs("h2",{className:"m-0 font-display text-[clamp(40px,5.2vw,66px)] leading-[1.02] font-semibold tracking-[-0.032em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Время для"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"130ms"},children:"разговора"})})]})]}),e.jsx("p",{className:"rise m-0 max-w-[36ch] text-[16.5px] leading-[1.6] text-slate",children:"Время и формат встречи можно подобрать в переписке — выберите формат ниже, и он подставится в сообщение."})]}),e.jsx("div",{ref:r,className:"mt-14 grid gap-6 lg:mt-18 lg:grid-cols-3 lg:gap-7",children:R.map((s,x)=>{const d=Ke[x],n=a===s.id;return e.jsxs("article",{className:`rise group relative flex flex-col border transition-all duration-400 ${n?"border-terra bg-shell shadow-[0_28px_50px_-40px_rgba(127,61,44,0.9)]":"border-line bg-shell hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_26px_46px_-40px_rgba(31,43,52,0.85)]"}`,style:{transitionDelay:`${x*110}ms`},children:[e.jsx("span",{"aria-hidden":!0,className:`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-terra to-terra-light transition-transform duration-500 ${n?"scale-x-100":"scale-x-0 group-hover:scale-x-100"}`}),e.jsxs("div",{className:"flex items-start justify-between gap-4 border-b border-line px-7 pt-8 pb-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"m-0 font-display text-[27px] leading-tight font-semibold tracking-[-0.02em] text-ink",children:s.title}),e.jsxs("p",{className:"mt-2.5 mb-0 text-[12px] font-semibold tracking-[0.1em] text-mist uppercase",children:[s.duration," · ",s.format]})]}),e.jsx(d,{className:`h-8 w-8 shrink-0 transition-colors duration-300 ${n?"text-terra-dark":"text-line-strong group-hover:text-terra"}`})]}),e.jsxs("div",{className:"flex flex-1 flex-col px-7 py-7",children:[e.jsx("p",{className:"m-0 font-display text-[clamp(36px,3.4vw,46px)] leading-none font-semibold tracking-[-0.03em] text-terra-dark",children:s.price}),e.jsx("p",{className:"mt-5 mb-6 text-[15px] leading-[1.6] text-slate",children:s.description}),e.jsx("ul",{className:"m-0 mb-8 flex list-none flex-col gap-3 p-0",children:s.includes.map(p=>e.jsxs("li",{className:"flex items-start gap-3 text-[14px] leading-snug text-ink-soft",children:[e.jsx(w,{className:"mt-px h-4 w-4 shrink-0 text-sage"}),p]},p))}),e.jsx("button",{type:"button",onClick:()=>t(s.id),"aria-pressed":n,className:`mt-auto inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 border px-6 text-[12px] font-bold tracking-[0.1em] uppercase transition-all duration-300 ${n?"border-terra-dark bg-terra-dark text-shell":"border-ink bg-transparent text-ink hover:border-terra-dark hover:bg-terra-dark hover:text-shell"}`,children:n?e.jsxs(e.Fragment,{children:[e.jsx(w,{className:"h-4 w-4"}),"Формат выбран"]}):e.jsxs(e.Fragment,{children:["Выбрать формат",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})})]})]},s.id)})}),e.jsxs("div",{ref:i,className:"rise group mt-8 flex flex-col gap-6 border border-line bg-sand p-7 transition-colors duration-400 hover:border-line-strong md:flex-row md:items-center md:justify-between",children:[e.jsxs("div",{className:"flex items-start gap-5",children:[e.jsx(Y,{className:"mt-1 h-8 w-8 shrink-0 text-terra transition-transform duration-500 group-hover:-translate-y-0.5"}),e.jsxs("div",{children:[e.jsx("h3",{className:"m-0 font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] text-ink",children:"Групповые встречи"}),e.jsx("p",{className:"mt-2.5 mb-0 max-w-[58ch] text-[15px] leading-[1.6] text-slate",children:"Небольшая группа — до восьми человек. Формат подходит, когда хочется услышать, как похожие истории звучат у других. О ближайшем наборе расскажу в переписке."})]})]}),e.jsxs("a",{href:"#contact",className:"inline-flex shrink-0 items-center justify-center gap-3 border border-ink px-6 py-4 text-[12px] font-bold tracking-[0.1em] text-ink uppercase no-underline transition-colors duration-300 hover:border-terra-dark hover:bg-terra-dark hover:text-shell",children:["Спросить о группе",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]}),e.jsxs("div",{ref:c,className:"rise mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between",children:[e.jsx("p",{className:"m-0 text-[15px] text-mist",children:"Оплата — наличными или переводом перед встречей. Перенос возможен, если предупредить за сутки."}),e.jsxs("a",{href:u.b17,target:"_blank",rel:"noopener noreferrer",className:"group inline-flex shrink-0 items-center gap-3 text-[12px] font-bold tracking-[0.1em] text-terra-dark uppercase no-underline transition-colors duration-200 hover:text-terra-deep",children:["Все форматы и условия на B17",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]})]})})}const Ye=[Z,ge,J,X];function Ve(){const a=h(),t=h(.1),l=h(.2);return e.jsxs("section",{id:"how",className:"relative border-b border-line bg-shell",children:[e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 paper-lines opacity-[0.45]",style:{maskImage:"linear-gradient(180deg, transparent 0%, #000 30%, transparent 85%)",WebkitMaskImage:"linear-gradient(180deg, transparent 0%, #000 30%, transparent 85%)"}}),e.jsxs("div",{className:"shell relative py-20 lg:py-28",children:[e.jsxs("div",{ref:a,className:"grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-20",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Первая встреча"})]}),e.jsxs("h2",{className:"m-0 max-w-[18ch] font-display text-[clamp(34px,4.4vw,56px)] leading-[1.05] font-semibold tracking-[-0.03em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"Не нужно заранее знать,"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{style:{transitionDelay:"120ms"},children:"как правильно"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"240ms"},children:"сформулировать запрос"})})]})]}),e.jsx("p",{className:"rise m-0 self-end text-[16.5px] leading-[1.62] text-slate",children:"Можно начать с «мне тяжело», «я не понимаю, что со мной» или с рассказа о ситуации, которая сейчас беспокоит больше всего. Остальное мы соберём вместе уже в разговоре."})]}),e.jsx("div",{ref:t,className:"mt-16 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4",children:he.map((r,i)=>{const c=Ye[i];return e.jsxs("article",{className:"rise group relative flex flex-col bg-paper p-7 transition-colors duration-400 hover:bg-sand",style:{transitionDelay:`${i*110}ms`},children:[e.jsx("span",{"aria-hidden":!0,className:"absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-terra transition-transform duration-500 group-hover:scale-x-100"}),e.jsxs("div",{className:"flex items-baseline justify-between gap-4",children:[e.jsx("span",{className:"font-display text-[38px] leading-none text-terra/85 transition-colors duration-300 group-hover:text-terra-dark",children:r.n}),e.jsx(c,{className:"h-7 w-7 text-mist transition-colors duration-300 group-hover:text-terra"})]}),e.jsx("h3",{className:"mt-6 mb-3 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em] text-ink",children:r.title}),e.jsx("p",{className:"m-0 text-[14.5px] leading-[1.6] text-slate",children:r.text})]},r.n)})}),e.jsxs("div",{ref:l,className:"rise mt-10 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between",children:[e.jsx("p",{className:"m-0 max-w-[62ch] text-[15.5px] leading-[1.62] text-mist",children:"Уже на первой встрече обычно появляются первые наблюдения и ориентиры. Но это начало разговора, а не окончательное объяснение: по мере работы оно может уточняться и меняться."}),e.jsxs("a",{href:"#contact",className:"group inline-flex shrink-0 items-center gap-3 border border-ink px-6 py-4 text-[12px] font-bold tracking-[0.1em] text-ink uppercase no-underline transition-colors duration-300 hover:border-terra-dark hover:bg-terra-dark hover:text-shell",children:["Написать Нине",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"})]})]})]})]})}function Ge(){const a=[...M,...M];return e.jsxs("div",{className:"ticker-strip group relative mt-5 overflow-hidden border-y border-line bg-sand py-3.5","aria-label":"Темы, с которыми приходят",children:[e.jsx("div",{className:"flex w-max animate-marquee items-center gap-9 group-hover:[animation-play-state:paused]",children:a.map((t,l)=>e.jsxs("span",{className:"flex items-center gap-9 whitespace-nowrap",children:[e.jsx("span",{className:"text-[12.5px] font-semibold tracking-[0.14em] text-ink-soft uppercase",children:t}),e.jsx("span",{"aria-hidden":!0,className:"h-1.5 w-1.5 rotate-45 bg-terra/80"})]},`${t}-${l}`))}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-y-0 left-0 w-24",style:{background:"linear-gradient(90deg,#F2EDE6 12%,rgba(242,237,230,0))"}}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-y-0 right-0 w-24",style:{background:"linear-gradient(270deg,#F2EDE6 12%,rgba(242,237,230,0))"}})]})}const Qe=[fe,be,je],er=["lg:mt-0","lg:mt-14","lg:mt-28"];function rr({onPickTopic:a}){const t=h(),l=h(.08);return e.jsx("section",{id:"topics",className:"relative border-b border-line bg-shell",children:e.jsxs("div",{className:"shell pt-16 pb-20 lg:pt-20 lg:pb-28",children:[e.jsxs("div",{ref:t,className:"flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-20",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-6 flex items-center gap-4",children:[e.jsx("span",{className:"rule h-px w-10 bg-terra"}),e.jsx("p",{className:"eyebrow m-0",children:"Темы для разговора"})]}),e.jsxs("h2",{className:"m-0 max-w-[16ch] font-display text-[clamp(40px,5.4vw,68px)] leading-[1.02] font-semibold tracking-[-0.03em] text-ink",children:[e.jsx("span",{className:"mask-row",children:e.jsx("span",{children:"С чем можно"})}),e.jsx("span",{className:"mask-row",children:e.jsx("span",{className:"italic text-terra-dark",style:{transitionDelay:"140ms"},children:"прийти"})})]})]}),e.jsx("p",{className:"rise m-0 max-w-[38ch] text-[16.5px] leading-[1.6] text-slate",children:"Не нужно приходить с готовой формулировкой или правильным психологическим словом. Достаточно того, что сейчас беспокоит."})]}),e.jsx("div",{ref:l,className:"mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8",children:ue.map((r,i)=>{const c=Qe[i];return e.jsxs("article",{className:`rise group flex flex-col ${er[i]}`,style:{transitionDelay:`${i*130}ms`},children:[e.jsxs("div",{className:"ken relative overflow-hidden bg-sand",children:[e.jsx("img",{src:r.image,alt:r.alt,loading:"lazy",decoding:"async",className:"block aspect-[4/3.2] w-full object-cover [filter:saturate(0.82)_contrast(0.97)]"}),e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-40",style:{background:"linear-gradient(180deg, rgba(31,43,52,0.05) 0%, rgba(31,43,52,0.34) 100%)"}}),e.jsx("span",{className:"absolute top-0 left-0 flex h-11 w-11 items-center justify-center bg-paper font-display text-[17px] text-terra-dark",children:r.index}),e.jsx("span",{className:"absolute right-3 bottom-3 bg-paper/90 px-2.5 py-1.5 text-[10px] font-bold tracking-[0.14em] text-ink-soft uppercase backdrop-blur-sm",children:r.note})]}),e.jsxs("div",{className:"flex flex-1 flex-col border-x border-b border-line bg-paper px-6 pt-6 pb-7 transition-colors duration-400 group-hover:border-line-strong group-hover:bg-sand",children:[e.jsx(c,{className:"h-8 w-8 text-terra transition-transform duration-500 group-hover:rotate-[-6deg]"}),e.jsx("h3",{className:"mt-5 mb-3 font-display text-[26px] leading-[1.12] font-semibold tracking-[-0.02em] text-ink",children:r.title}),e.jsx("p",{className:"m-0 text-[15px] leading-[1.62] text-slate",children:r.text}),e.jsxs("button",{type:"button",onClick:()=>a(r.title),className:"mt-6 inline-flex cursor-pointer items-center gap-2.5 self-start border-0 bg-transparent p-0 text-[12px] font-bold tracking-[0.1em] text-terra-dark uppercase transition-colors duration-200 hover:text-terra-deep",children:["Поговорить об этом",e.jsx(f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"})]})]})]},r.title)})})]})})}const L=`Политика в отношении обработки персональных данных\r
Редакция от 14 августа 2026 года\r
\r
Настоящая Политика определяет порядок обработки персональных данных индивидуальным предпринимателем Пасютиной Ниной [[ОТЧЕСТВО НИНЫ]] при использовании сайта [[АДРЕС САЙТА НИНЫ]], направлении обращений через формы сайта, электронную почту и мессенджер Telegram, записи на консультации и мероприятия, оформлении и оплате услуг и цифровых материалов.\r
\r
1. Общие положения\r
1.1. Политика разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и другими применимыми нормативными правовыми актами Российской Федерации.\r
\r
1.2. Политика применяется к персональным данным:\r
\r
посетителей сайта;\r
лиц, направляющих обращения через формы сайта, электронную почту или мессенджер Telegram;\r
лиц, записывающихся на консультации и другие мероприятия;\r
заказчиков услуг;\r
покупателей цифровых материалов.\r
1.3. Сайт и предлагаемые на нём услуги предназначены для совершеннолетних лиц.\r
\r
1.4. Политика опубликована по адресу: [[АДРЕС САЙТА НИНЫ]]/policy.\r
\r
2. Оператор персональных данных\r
Оператор персональных данных:\r
\r
[[ФИО НИНЫ]]\r
ИНН [[ИНН НИНЫ]]\r
ОГРНИП [[ОГРНИП ИЛИ СТАТУС НИНЫ]]\r
Сайт: [[АДРЕС САЙТА НИНЫ]]\r
Адрес электронной почты для обращений по вопросам обработки персональных данных: [[EMAIL НИНЫ]]\r
\r
3. Какие данные обрабатывает Оператор\r
3.1. В зависимости от способа взаимодействия Оператор может обрабатывать:\r
\r
имя или псевдоним;\r
номер телефона;\r
адрес электронной почты;\r
имя пользователя (username) в Telegram;\r
контактные данные, предусмотренные соответствующей формой сайта или добровольно предоставленные при организационном взаимодействии;\r
содержание организационного сообщения;\r
сведения о выбранной услуге, консультации, мероприятии или цифровом материале;\r
сведения о заказе, его номере, составе, стоимости и статусе;\r
сведения о факте и статусе оплаты;\r
сведения, содержащиеся в кассовом чеке;\r
сведения о времени и формате консультации или мероприятия;\r
IP-адрес;\r
файлы cookie и идентификаторы браузера;\r
тип устройства, браузер и операционную систему;\r
дату и время посещения сайта;\r
адреса просмотренных страниц;\r
источник перехода;\r
действия на сайте, включая переходы, клики и прокрутку страниц;\r
статистические и агрегированные сведения о посещаемости сайта.\r
3.2. Оператор не получает полные реквизиты банковской карты. Данные банковской карты вводятся Пользователем на защищённой странице платёжного сервиса и обрабатываются соответствующим платёжным сервисом.\r
\r
3.3. Персональные данные предоставляются Пользователем добровольно при заполнении формы, направлении сообщения по электронной почте или в Telegram, оформлении заказа, оплате или последующем организационном взаимодействии.\r
\r
3.4. Технические данные могут передаваться автоматически программным обеспечением устройства Пользователя, платформой сайта и сервисом веб-аналитики.\r
\r
3.5. Формы сайта, электронная почта и Telegram предназначены для записи и решения организационных вопросов. Они не предназначены для направления медицинских документов, сведений о диагнозах, лечении или подробного описания психологического состояния. Для первого обращения достаточно указать контактные данные и сообщить о желании записаться либо задать организационный вопрос.\r
\r
4. Цели, основания и сроки обработки\r
4.1. Обеспечение работы и безопасности сайта\r
Цели обработки:\r
\r
обеспечение корректной работы сайта;\r
защита сайта от технических атак и неправомерного доступа;\r
выявление и устранение технических ошибок;\r
сохранение выбранных Пользователем настроек.\r
Обрабатываемые данные:\r
\r
IP-адрес, дата и время обращения, адрес запрошенной страницы, сведения о браузере и устройстве, источник перехода, обязательные технические cookie.\r
\r
Правовое основание:\r
\r
законные интересы Оператора, связанные с обеспечением работоспособности и безопасности сайта, при условии соблюдения прав и свобод Пользователя, а также выполнение требований законодательства.\r
\r
Срок обработки:\r
\r
в течение срока, необходимого для обеспечения работы и безопасности сайта, но не более 12 месяцев, если более длительный срок не требуется законодательством или для защиты прав и законных интересов Оператора.\r
\r
4.2. Рассмотрение обращений и запись\r
Цели обработки:\r
\r
ответ на обращение;\r
предоставление информации об услугах и наличии свободных мест;\r
согласование времени, формата и организационных условий встречи;\r
организация участия в мероприятии.\r
Обрабатываемые данные:\r
\r
имя или псевдоним, номер телефона, адрес электронной почты, имя пользователя (username) в Telegram, контактные данные, предусмотренные соответствующей формой сайта или добровольно предоставленные Пользователем, содержание организационного сообщения, сведения о выбранной услуге или мероприятии.\r
\r
Правовое основание:\r
\r
совершение по инициативе Пользователя действий, направленных на заключение договора, а в предусмотренных законом случаях — согласие Пользователя.\r
\r
Срок обработки:\r
\r
до достижения цели обращения и затем не более одного года с даты последнего взаимодействия, если договор не был заключён и более длительное хранение не требуется для защиты прав и законных интересов Оператора.\r
\r
4.3. Организация и проведение консультаций\r
Цели обработки:\r
\r
заключение и исполнение договора;\r
ведение расписания;\r
согласование времени, формата и организационных условий встреч;\r
направление организационной информации и ссылок на оплату;\r
учёт проведённых и оплаченных консультаций;\r
рассмотрение обращений, связанных с оказанием услуг.\r
Обрабатываемые данные:\r
\r
имя или псевдоним, предоставленные контактные данные, имя пользователя (username) в Telegram, содержание организационной переписки, сведения о выбранной услуге, времени и формате встречи, факте и сумме оплаты.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, стороной которого является Пользователь.\r
\r
Срок обработки:\r
\r
в течение срока действия договора и до трёх лет после его исполнения, если более длительный срок не предусмотрен законодательством или не требуется для исполнения обязанностей Оператора.\r
\r
4.4. Оформление и оплата услуг\r
Цели обработки:\r
\r
оформление заказа;\r
приём и учёт оплаты;\r
формирование и направление кассового чека;\r
ведение налогового и бухгалтерского учёта;\r
рассмотрение вопросов, возвратов и претензий, связанных с оплатой.\r
Обрабатываемые данные:\r
\r
имя, номер телефона, адрес электронной почты, сведения о выбранной услуге, номере и сумме заказа, статусе оплаты и кассовом чеке.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, а также выполнение обязанностей, установленных налоговым, бухгалтерским и иным законодательством Российской Федерации.\r
\r
Срок обработки:\r
\r
в течение договорных отношений и затем в течение сроков хранения платёжных, кассовых, налоговых и бухгалтерских документов, установленных законодательством, как правило не менее пяти лет.\r
\r
4.5. Продажа цифровых материалов\r
Цели обработки:\r
\r
оформление заказа;\r
приём оплаты;\r
предоставление доступа к приобретённому материалу;\r
формирование кассового чека;\r
оказание поддержки по вопросам покупки.\r
Обрабатываемые данные:\r
\r
имя, номер телефона, адрес электронной почты, номер заказа, наименование и стоимость материала, статус оплаты и сведения, необходимые для формирования кассового чека.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, а также выполнение требований законодательства.\r
\r
Срок обработки:\r
\r
в течение договорных отношений и затем в течение сроков хранения платёжных, кассовых, налоговых и бухгалтерских документов, установленных законодательством.\r
\r
4.6. Веб-аналитика и оценка эффективности сайта и рекламы\r
Цели обработки:\r
\r
анализ посещаемости и использования сайта;\r
выявление технических и навигационных затруднений;\r
анализ переходов, кликов и прокрутки страниц;\r
учёт целевых действий;\r
оценка эффективности сайта и рекламных кампаний.\r
Обрабатываемые данные:\r
\r
файлы cookie и идентификаторы браузера, IP-адрес, дата и время посещения, сведения об устройстве, операционной системе и браузере, источник перехода, адреса просмотренных страниц, продолжительность посещения, переходы, клики, прокрутка страниц и другие действия на сайте.\r
\r
Правовое основание:\r
\r
отдельное согласие Пользователя на использование аналитических cookie и связанную с ними обработку данных.\r
\r
Срок обработки:\r
\r
до отзыва согласия, прекращения использования сервиса веб-аналитики Оператором или истечения срока хранения, установленного настройками соответствующего сервиса. Срок действия отдельных файлов cookie Яндекс Метрики может составлять до двух лет.\r
\r
5. Файлы cookie и Яндекс Метрика\r
5.1. На сайте используются обязательные технические и аналитические файлы cookie.\r
\r
5.2. Обязательные технические cookie необходимы для работы платформы сайта, обеспечения безопасности, сохранения выбранных Пользователем настроек и функционирования отдельных элементов сайта.\r
\r
5.3. Обязательные технические cookie используются независимо от согласия на веб-аналитику. Ограничение таких cookie в настройках браузера может повлиять на работу отдельных функций сайта.\r
\r
5.4. Для анализа посещаемости и эффективности сайта используется сервис «Яндекс Метрика», предоставляемый ООО «ЯНДЕКС».\r
\r
5.5. В составе Яндекс Метрики используется функция «Вебвизор», позволяющая анализировать переходы, клики, прокрутку страниц и другие действия посетителей.\r
\r
5.6. В настройках Вебвизора отключена запись содержимого всех полей форм. Имена, номера телефонов, адреса электронной почты, контактные данные и содержание сообщений, введённые в формы сайта, не записываются Вебвизором.\r
\r
5.7. Яндекс Метрика и Вебвизор загружаются только после согласия Пользователя на аналитические cookie. Отказ от аналитических cookie не ограничивает доступ к сайту и его основным функциям.\r
\r
5.8. При первом посещении сайта Пользователь может принять или отклонить аналитические cookie в баннере управления cookie.\r
\r
5.9. Пользователь может в любое время изменить свой выбор с помощью ссылки «Настройки cookie», размещённой в нижней части сайта. После отзыва согласия дальнейший сбор аналитических данных прекращается. Ранее сохранённые cookie можно удалить в настройках браузера.\r
\r
5.10. Решение Пользователя о принятии или отклонении аналитических cookie может сохраняться на его устройстве с помощью технического cookie или локального хранилища браузера. Это необходимо, чтобы сайт не запрашивал один и тот же выбор при каждом переходе между страницами.\r
\r
5.11. Информация об использовании файлов cookie Яндекс Метрикой размещена по адресу: https://yandex.ru/support/metrica/ru/general/cookie-usage.\r
\r
6. Порядок и способы обработки данных\r
6.1. Оператор может совершать с персональными данными следующие действия:\r
\r
сбор;\r
запись;\r
систематизацию;\r
накопление;\r
хранение;\r
уточнение и обновление;\r
извлечение;\r
использование;\r
передачу, предоставление или предоставление доступа в случаях, предусмотренных настоящей Политикой;\r
обезличивание;\r
блокирование;\r
удаление;\r
уничтожение.\r
6.2. Обработка может осуществляться с использованием средств автоматизации, без использования средств автоматизации или смешанным способом, в том числе посредством информационно-телекоммуникационной сети Интернет.\r
\r
6.3. Оператор не распространяет персональные данные неопределённому кругу лиц, не продаёт их и не передаёт для использования в рекламных рассылках третьих лиц.\r
\r
6.4. Персональные данные обрабатываются только в объёме, необходимом для достижения заявленных целей.\r
\r
6.5. По достижении целей обработки данные удаляются или уничтожаются, если отсутствует предусмотренное законом или договором основание для дальнейшего хранения.\r
\r
7. Используемые сервисы и получатели данных\r
В обработке данных в пределах соответствующих функций могут участвовать:\r
\r
АО «Тильда Паблишинг», платформа Tilda — размещение сайта, работа форм и корзины, хранение заявок и заказов;\r
ООО «ВК», сервис Почта Mail — получение Оператором уведомлений о заявках и заказах, обработка обращений, направленных на адрес электронной почты Оператора;\r
АО «ТБанк» — приём безналичной оплаты;\r
ООО «АТОЛ», сервис «АТОЛ Онлайн» — предоставление облачной кассы и формирование кассовых документов;\r
АО «Энергетические системы и коммуникации», Платформа ОФД — выполнение функций оператора фискальных данных;\r
ООО «Продамус», сервис Prodamus — оформление и оплата отдельных цифровых материалов, предоставление покупателю доступа к приобретённому материалу;\r
ООО «ЯНДЕКС», 119021, Россия, Москва, ул. Льва Толстого, д. 16 — предоставление сервиса «Яндекс Метрика», обработка технических данных об использовании сайта и формирование статистических отчётов и записей действий посетителей в Вебвизоре.\r
По выбору Пользователя организационное взаимодействие может осуществляться через мессенджер Telegram, предоставляемый Telegram Messenger Inc. Telegram является внешним облачным сервисом и обрабатывает передаваемые через него сведения в соответствии с собственными условиями использования и политикой конфиденциальности. Оператор использует Telegram для ответа на обращения, записи, согласования времени и формата встреч, направления организационной информации и ссылок на оплату и не просит Пользователя направлять через мессенджер медицинские документы, сведения о диагнозах и лечении или подробное описание психологического состояния.\r
\r
Условия использования Яндекс Метрики размещены по адресу https://yandex.ru/legal/metrica_termsofuse/ru/, политика конфиденциальности Яндекса — по адресу https://yandex.ru/legal/confidential/.\r
\r
Условия использования Telegram размещены по адресу https://telegram.org/tos, политика конфиденциальности Telegram — по адресу https://telegram.org/privacy.\r
\r
Каждому сервису передаются только данные, необходимые для выполнения соответствующей функции.\r
\r
Платёжные сервисы, кредитные организации и другие получатели также могут обрабатывать данные, полученные непосредственно от Пользователя, в качестве самостоятельных операторов на условиях собственных документов.\r
\r
8. Локализация и хранение данных\r
8.1. При сборе через сайт персональных данных граждан Российской Федерации запись, систематизация, накопление, хранение, уточнение и извлечение осуществляются с использованием баз данных, находящихся на территории Российской Федерации, за исключением предусмотренных законодательством случаев.\r
\r
8.2. Для сайта используется российский профиль Tilda с хранением данных на территории Российской Федерации.\r
\r
8.3. При использовании внешних каналов связи Оператор ограничивает обработку данных целями записи, исполнения договора и решения организационных вопросов, не использует такие каналы для намеренного сбора медицинских документов, сведений о диагнозах и лечении или подробного описания психологического состояния и применяет предусмотренные настоящей Политикой сроки обработки.\r
\r
8.4. Срок хранения определяется целью обработки, условиями договора, сроками исковой давности и обязательными сроками хранения документов, установленными законодательством.\r
\r
8.5. По окончании установленного срока данные удаляются, уничтожаются или обезличиваются, если отсутствует законное основание для дальнейшей обработки.\r
\r
9. Защита персональных данных\r
9.1. Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных от неправомерного или случайного доступа, уничтожения, изменения, блокирования, копирования, предоставления, распространения и иных неправомерных действий.\r
\r
9.2. В частности, Оператор:\r
\r
ограничивает доступ к персональным данным;\r
использует пароли и доступные средства двухфакторной аутентификации;\r
контролирует состав обрабатываемых данных и сроки их хранения;\r
использует защищённые соединения и актуальное программное обеспечение;\r
принимает меры при выявлении неправомерного доступа;\r
контролирует настройки используемых сервисов и каналов связи.\r
9.3. В настройках Вебвизора отключена запись содержимого всех полей форм.\r
\r
10. Права Пользователя\r
Пользователь вправе:\r
\r
получить информацию об обработке своих персональных данных;\r
потребовать уточнения неполных, неточных или устаревших данных;\r
потребовать блокирования или удаления данных при наличии предусмотренных законом оснований;\r
отозвать согласие на обработку персональных данных;\r
потребовать прекращения обработки в случаях, предусмотренных законодательством;\r
принять или отклонить аналитические cookie;\r
изменить ранее сделанный выбор в отношении аналитических cookie;\r
обжаловать действия или бездействие Оператора в Роскомнадзор или в суд;\r
осуществлять иные права, предусмотренные законодательством Российской Федерации.\r
11. Обращения и отзыв согласия\r
11.1. Обращение по вопросам обработки персональных данных, требование о прекращении обработки или отзыв согласия можно направить на адрес электронной почты [[EMAIL НИНЫ]] с пометкой «Персональные данные».\r
\r
11.2. В обращении следует указать:\r
\r
имя;\r
контакт, использованный при взаимодействии с Оператором;\r
суть обращения или требования;\r
сведения, позволяющие определить, к каким данным относится обращение.\r
11.3. Для официального запроса о предоставлении сведений об обработке персональных данных дополнительно указываются сведения, предусмотренные статьёй 14 Федерального закона № 152-ФЗ.\r
\r
11.4. Оператор вправе запросить дополнительную информацию, если она необходима для подтверждения личности заявителя и защиты персональных данных других лиц.\r
\r
11.5. После получения отзыва Оператор прекращает обработку и уничтожает данные в срок, не превышающий 30 дней, если их дальнейшее хранение не требуется для исполнения договора, выполнения предусмотренной законом обязанности или при наличии иного законного основания.\r
\r
11.6. Требования и запросы рассматриваются в сроки, установленные законодательством Российской Федерации.\r
\r
11.7. Согласие на аналитические cookie изменяется или отзывается с помощью ссылки «Настройки cookie» в нижней части сайта.\r
\r
12. Изменение Политики\r
12.1. Оператор вправе обновлять Политику при изменении законодательства, состава используемых сервисов или порядка обработки персональных данных.\r
\r
12.2. Новая редакция действует с момента публикации по адресу [[АДРЕС САЙТА НИНЫ]]/policy, если в ней не указан иной срок.\r
\r
12.3. Пользователю рекомендуется периодически проверять актуальность Политики.\r
\r
13. Реквизиты Оператора\r
[[ФИО НИНЫ]]\r
ИНН [[ИНН НИНЫ]]\r
ОГРНИП [[ОГРНИП ИЛИ СТАТУС НИНЫ]]\r
Сайт: [[АДРЕС САЙТА НИНЫ]]\r
Адрес электронной почты: [[EMAIL НИНЫ]]\r
`,nr=`Политика в отношении обработки персональных данных\r
Редакция от 14 августа 2026 года\r
\r
Настоящая Политика определяет порядок обработки персональных данных индивидуальным предпринимателем Пасютиной Ниной [[ОТЧЕСТВО НИНЫ]] при использовании сайта [[АДРЕС САЙТА НИНЫ]], направлении обращений через формы сайта, электронную почту и мессенджер Telegram, записи на консультации и мероприятия, оформлении и оплате услуг и цифровых материалов.\r
\r
1. Общие положения\r
1.1. Политика разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и другими применимыми нормативными правовыми актами Российской Федерации.\r
\r
1.2. Политика применяется к персональным данным:\r
\r
посетителей сайта;\r
лиц, направляющих обращения через формы сайта, электронную почту или мессенджер Telegram;\r
лиц, записывающихся на консультации и другие мероприятия;\r
заказчиков услуг;\r
покупателей цифровых материалов.\r
1.3. Сайт и предлагаемые на нём услуги предназначены для совершеннолетних лиц.\r
\r
1.4. Политика опубликована по адресу: [[АДРЕС САЙТА НИНЫ]]/policy.\r
\r
2. Оператор персональных данных\r
Оператор персональных данных:\r
\r
[[ФИО НИНЫ]]\r
ИНН [[ИНН НИНЫ]]\r
ОГРНИП [[ОГРНИП ИЛИ СТАТУС НИНЫ]]\r
Сайт: [[АДРЕС САЙТА НИНЫ]]\r
Адрес электронной почты для обращений по вопросам обработки персональных данных: [[EMAIL НИНЫ]]\r
\r
3. Какие данные обрабатывает Оператор\r
3.1. В зависимости от способа взаимодействия Оператор может обрабатывать:\r
\r
имя или псевдоним;\r
номер телефона;\r
адрес электронной почты;\r
имя пользователя (username) в Telegram;\r
контактные данные, предусмотренные соответствующей формой сайта или добровольно предоставленные при организационном взаимодействии;\r
содержание организационного сообщения;\r
сведения о выбранной услуге, консультации, мероприятии или цифровом материале;\r
сведения о заказе, его номере, составе, стоимости и статусе;\r
сведения о факте и статусе оплаты;\r
сведения, содержащиеся в кассовом чеке;\r
сведения о времени и формате консультации или мероприятия;\r
IP-адрес;\r
файлы cookie и идентификаторы браузера;\r
тип устройства, браузер и операционную систему;\r
дату и время посещения сайта;\r
адреса просмотренных страниц;\r
источник перехода;\r
действия на сайте, включая переходы, клики и прокрутку страниц;\r
статистические и агрегированные сведения о посещаемости сайта.\r
3.2. Оператор не получает полные реквизиты банковской карты. Данные банковской карты вводятся Пользователем на защищённой странице платёжного сервиса и обрабатываются соответствующим платёжным сервисом.\r
\r
3.3. Персональные данные предоставляются Пользователем добровольно при заполнении формы, направлении сообщения по электронной почте или в Telegram, оформлении заказа, оплате или последующем организационном взаимодействии.\r
\r
3.4. Технические данные могут передаваться автоматически программным обеспечением устройства Пользователя, платформой сайта и сервисом веб-аналитики.\r
\r
3.5. Формы сайта, электронная почта и Telegram предназначены для записи и решения организационных вопросов. Они не предназначены для направления медицинских документов, сведений о диагнозах, лечении или подробного описания психологического состояния. Для первого обращения достаточно указать контактные данные и сообщить о желании записаться либо задать организационный вопрос.\r
\r
4. Цели, основания и сроки обработки\r
4.1. Обеспечение работы и безопасности сайта\r
Цели обработки:\r
\r
обеспечение корректной работы сайта;\r
защита сайта от технических атак и неправомерного доступа;\r
выявление и устранение технических ошибок;\r
сохранение выбранных Пользователем настроек.\r
Обрабатываемые данные:\r
\r
IP-адрес, дата и время обращения, адрес запрошенной страницы, сведения о браузере и устройстве, источник перехода, обязательные технические cookie.\r
\r
Правовое основание:\r
\r
законные интересы Оператора, связанные с обеспечением работоспособности и безопасности сайта, при условии соблюдения прав и свобод Пользователя, а также выполнение требований законодательства.\r
\r
Срок обработки:\r
\r
в течение срока, необходимого для обеспечения работы и безопасности сайта, но не более 12 месяцев, если более длительный срок не требуется законодательством или для защиты прав и законных интересов Оператора.\r
\r
4.2. Рассмотрение обращений и запись\r
Цели обработки:\r
\r
ответ на обращение;\r
предоставление информации об услугах и наличии свободных мест;\r
согласование времени, формата и организационных условий встречи;\r
организация участия в мероприятии.\r
Обрабатываемые данные:\r
\r
имя или псевдоним, номер телефона, адрес электронной почты, имя пользователя (username) в Telegram, контактные данные, предусмотренные соответствующей формой сайта или добровольно предоставленные Пользователем, содержание организационного сообщения, сведения о выбранной услуге или мероприятии.\r
\r
Правовое основание:\r
\r
совершение по инициативе Пользователя действий, направленных на заключение договора, а в предусмотренных законом случаях — согласие Пользователя.\r
\r
Срок обработки:\r
\r
до достижения цели обращения и затем не более одного года с даты последнего взаимодействия, если договор не был заключён и более длительное хранение не требуется для защиты прав и законных интересов Оператора.\r
\r
4.3. Организация и проведение консультаций\r
Цели обработки:\r
\r
заключение и исполнение договора;\r
ведение расписания;\r
согласование времени, формата и организационных условий встреч;\r
направление организационной информации и ссылок на оплату;\r
учёт проведённых и оплаченных консультаций;\r
рассмотрение обращений, связанных с оказанием услуг.\r
Обрабатываемые данные:\r
\r
имя или псевдоним, предоставленные контактные данные, имя пользователя (username) в Telegram, содержание организационной переписки, сведения о выбранной услуге, времени и формате встречи, факте и сумме оплаты.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, стороной которого является Пользователь.\r
\r
Срок обработки:\r
\r
в течение срока действия договора и до трёх лет после его исполнения, если более длительный срок не предусмотрен законодательством или не требуется для исполнения обязанностей Оператора.\r
\r
4.4. Оформление и оплата услуг\r
Цели обработки:\r
\r
оформление заказа;\r
приём и учёт оплаты;\r
формирование и направление кассового чека;\r
ведение налогового и бухгалтерского учёта;\r
рассмотрение вопросов, возвратов и претензий, связанных с оплатой.\r
Обрабатываемые данные:\r
\r
имя, номер телефона, адрес электронной почты, сведения о выбранной услуге, номере и сумме заказа, статусе оплаты и кассовом чеке.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, а также выполнение обязанностей, установленных налоговым, бухгалтерским и иным законодательством Российской Федерации.\r
\r
Срок обработки:\r
\r
в течение договорных отношений и затем в течение сроков хранения платёжных, кассовых, налоговых и бухгалтерских документов, установленных законодательством, как правило не менее пяти лет.\r
\r
4.5. Продажа цифровых материалов\r
Цели обработки:\r
\r
оформление заказа;\r
приём оплаты;\r
предоставление доступа к приобретённому материалу;\r
формирование кассового чека;\r
оказание поддержки по вопросам покупки.\r
Обрабатываемые данные:\r
\r
имя, номер телефона, адрес электронной почты, номер заказа, наименование и стоимость материала, статус оплаты и сведения, необходимые для формирования кассового чека.\r
\r
Правовое основание:\r
\r
заключение и исполнение договора, а также выполнение требований законодательства.\r
\r
Срок обработки:\r
\r
в течение договорных отношений и затем в течение сроков хранения платёжных, кассовых, налоговых и бухгалтерских документов, установленных законодательством.\r
\r
4.6. Веб-аналитика и оценка эффективности сайта и рекламы\r
Цели обработки:\r
\r
анализ посещаемости и использования сайта;\r
выявление технических и навигационных затруднений;\r
анализ переходов, кликов и прокрутки страниц;\r
учёт целевых действий;\r
оценка эффективности сайта и рекламных кампаний.\r
Обрабатываемые данные:\r
\r
файлы cookie и идентификаторы браузера, IP-адрес, дата и время посещения, сведения об устройстве, операционной системе и браузере, источник перехода, адреса просмотренных страниц, продолжительность посещения, переходы, клики, прокрутка страниц и другие действия на сайте.\r
\r
Правовое основание:\r
\r
отдельное согласие Пользователя на использование аналитических cookie и связанную с ними обработку данных.\r
\r
Срок обработки:\r
\r
до отзыва согласия, прекращения использования сервиса веб-аналитики Оператором или истечения срока хранения, установленного настройками соответствующего сервиса. Срок действия отдельных файлов cookie Яндекс Метрики может составлять до двух лет.\r
\r
5. Файлы cookie и Яндекс Метрика\r
5.1. На сайте используются обязательные технические и аналитические файлы cookie.\r
\r
5.2. Обязательные технические cookie необходимы для работы платформы сайта, обеспечения безопасности, сохранения выбранных Пользователем настроек и функционирования отдельных элементов сайта.\r
\r
5.3. Обязательные технические cookie используются независимо от согласия на веб-аналитику. Ограничение таких cookie в настройках браузера может повлиять на работу отдельных функций сайта.\r
\r
5.4. Для анализа посещаемости и эффективности сайта используется сервис «Яндекс Метрика», предоставляемый ООО «ЯНДЕКС».\r
\r
5.5. В составе Яндекс Метрики используется функция «Вебвизор», позволяющая анализировать переходы, клики, прокрутку страниц и другие действия посетителей.\r
\r
5.6. В настройках Вебвизора отключена запись содержимого всех полей форм. Имена, номера телефонов, адреса электронной почты, контактные данные и содержание сообщений, введённые в формы сайта, не записываются Вебвизором.\r
\r
5.7. Яндекс Метрика и Вебвизор загружаются только после согласия Пользователя на аналитические cookie. Отказ от аналитических cookie не ограничивает доступ к сайту и его основным функциям.\r
\r
5.8. При первом посещении сайта Пользователь может принять или отклонить аналитические cookie в баннере управления cookie.\r
\r
5.9. Пользователь может в любое время изменить свой выбор с помощью ссылки «Настройки cookie», размещённой в нижней части сайта. После отзыва согласия дальнейший сбор аналитических данных прекращается. Ранее сохранённые cookie можно удалить в настройках браузера.\r
\r
5.10. Решение Пользователя о принятии или отклонении аналитических cookie может сохраняться на его устройстве с помощью технического cookie или локального хранилища браузера. Это необходимо, чтобы сайт не запрашивал один и тот же выбор при каждом переходе между страницами.\r
\r
5.11. Информация об использовании файлов cookie Яндекс Метрикой размещена по адресу: https://yandex.ru/support/metrica/ru/general/cookie-usage.\r
\r
6. Порядок и способы обработки данных\r
6.1. Оператор может совершать с персональными данными следующие действия:\r
\r
сбор;\r
запись;\r
систематизацию;\r
накопление;\r
хранение;\r
уточнение и обновление;\r
извлечение;\r
использование;\r
передачу, предоставление или предоставление доступа в случаях, предусмотренных настоящей Политикой;\r
обезличивание;\r
блокирование;\r
удаление;\r
уничтожение.\r
6.2. Обработка может осуществляться с использованием средств автоматизации, без использования средств автоматизации или смешанным способом, в том числе посредством информационно-телекоммуникационной сети Интернет.\r
\r
6.3. Оператор не распространяет персональные данные неопределённому кругу лиц, не продаёт их и не передаёт для использования в рекламных рассылках третьих лиц.\r
\r
6.4. Персональные данные обрабатываются только в объёме, необходимом для достижения заявленных целей.\r
\r
6.5. По достижении целей обработки данные удаляются или уничтожаются, если отсутствует предусмотренное законом или договором основание для дальнейшего хранения.\r
\r
7. Используемые сервисы и получатели данных\r
В обработке данных в пределах соответствующих функций могут участвовать:\r
\r
АО «Тильда Паблишинг», платформа Tilda — размещение сайта, работа форм и корзины, хранение заявок и заказов;\r
ООО «ВК», сервис Почта Mail — получение Оператором уведомлений о заявках и заказах, обработка обращений, направленных на адрес электронной почты Оператора;\r
АО «ТБанк» — приём безналичной оплаты;\r
ООО «АТОЛ», сервис «АТОЛ Онлайн» — предоставление облачной кассы и формирование кассовых документов;\r
АО «Энергетические системы и коммуникации», Платформа ОФД — выполнение функций оператора фискальных данных;\r
ООО «Продамус», сервис Prodamus — оформление и оплата отдельных цифровых материалов, предоставление покупателю доступа к приобретённому материалу;\r
ООО «ЯНДЕКС», 119021, Россия, Москва, ул. Льва Толстого, д. 16 — предоставление сервиса «Яндекс Метрика», обработка технических данных об использовании сайта и формирование статистических отчётов и записей действий посетителей в Вебвизоре.\r
По выбору Пользователя организационное взаимодействие может осуществляться через мессенджер Telegram, предоставляемый Telegram Messenger Inc. Telegram является внешним облачным сервисом и обрабатывает передаваемые через него сведения в соответствии с собственными условиями использования и политикой конфиденциальности. Оператор использует Telegram для ответа на обращения, записи, согласования времени и формата встреч, направления организационной информации и ссылок на оплату и не просит Пользователя направлять через мессенджер медицинские документы, сведения о диагнозах и лечении или подробное описание психологического состояния.\r
\r
Условия использования Яндекс Метрики размещены по адресу https://yandex.ru/legal/metrica_termsofuse/ru/, политика конфиденциальности Яндекса — по адресу https://yandex.ru/legal/confidential/.\r
\r
Условия использования Telegram размещены по адресу https://telegram.org/tos, политика конфиденциальности Telegram — по адресу https://telegram.org/privacy.\r
\r
Каждому сервису передаются только данные, необходимые для выполнения соответствующей функции.\r
\r
Платёжные сервисы, кредитные организации и другие получатели также могут обрабатывать данные, полученные непосредственно от Пользователя, в качестве самостоятельных операторов на условиях собственных документов.\r
\r
8. Локализация и хранение данных\r
8.1. При сборе через сайт персональных данных граждан Российской Федерации запись, систематизация, накопление, хранение, уточнение и извлечение осуществляются с использованием баз данных, находящихся на территории Российской Федерации, за исключением предусмотренных законодательством случаев.\r
\r
8.2. Для сайта используется российский профиль Tilda с хранением данных на территории Российской Федерации.\r
\r
8.3. При использовании внешних каналов связи Оператор ограничивает обработку данных целями записи, исполнения договора и решения организационных вопросов, не использует такие каналы для намеренного сбора медицинских документов, сведений о диагнозах и лечении или подробного описания психологического состояния и применяет предусмотренные настоящей Политикой сроки обработки.\r
\r
8.4. Срок хранения определяется целью обработки, условиями договора, сроками исковой давности и обязательными сроками хранения документов, установленными законодательством.\r
\r
8.5. По окончании установленного срока данные удаляются, уничтожаются или обезличиваются, если отсутствует законное основание для дальнейшей обработки.\r
\r
9. Защита персональных данных\r
9.1. Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных от неправомерного или случайного доступа, уничтожения, изменения, блокирования, копирования, предоставления, распространения и иных неправомерных действий.\r
\r
9.2. В частности, Оператор:\r
\r
ограничивает доступ к персональным данным;\r
использует пароли и доступные средства двухфакторной аутентификации;\r
контролирует состав обрабатываемых данных и сроки их хранения;\r
использует защищённые соединения и актуальное программное обеспечение;\r
принимает меры при выявлении неправомерного доступа;\r
контролирует настройки используемых сервисов и каналов связи.\r
9.3. В настройках Вебвизора отключена запись содержимого всех полей форм.\r
\r
10. Права Пользователя\r
Пользователь вправе:\r
\r
получить информацию об обработке своих персональных данных;\r
потребовать уточнения неполных, неточных или устаревших данных;\r
потребовать блокирования или удаления данных при наличии предусмотренных законом оснований;\r
отозвать согласие на обработку персональных данных;\r
потребовать прекращения обработки в случаях, предусмотренных законодательством;\r
принять или отклонить аналитические cookie;\r
изменить ранее сделанный выбор в отношении аналитических cookie;\r
обжаловать действия или бездействие Оператора в Роскомнадзор или в суд;\r
осуществлять иные права, предусмотренные законодательством Российской Федерации.\r
11. Обращения и отзыв согласия\r
11.1. Обращение по вопросам обработки персональных данных, требование о прекращении обработки или отзыв согласия можно направить на адрес электронной почты [[EMAIL НИНЫ]] с пометкой «Персональные данные».\r
\r
11.2. В обращении следует указать:\r
\r
имя;\r
контакт, использованный при взаимодействии с Оператором;\r
суть обращения или требования;\r
сведения, позволяющие определить, к каким данным относится обращение.\r
11.3. Для официального запроса о предоставлении сведений об обработке персональных данных дополнительно указываются сведения, предусмотренные статьёй 14 Федерального закона № 152-ФЗ.\r
\r
11.4. Оператор вправе запросить дополнительную информацию, если она необходима для подтверждения личности заявителя и защиты персональных данных других лиц.\r
\r
11.5. После получения отзыва Оператор прекращает обработку и уничтожает данные в срок, не превышающий 30 дней, если их дальнейшее хранение не требуется для исполнения договора, выполнения предусмотренной законом обязанности или при наличии иного законного основания.\r
\r
11.6. Требования и запросы рассматриваются в сроки, установленные законодательством Российской Федерации.\r
\r
11.7. Согласие на аналитические cookie изменяется или отзывается с помощью ссылки «Настройки cookie» в нижней части сайта.\r
\r
12. Изменение Политики\r
12.1. Оператор вправе обновлять Политику при изменении законодательства, состава используемых сервисов или порядка обработки персональных данных.\r
\r
12.2. Новая редакция действует с момента публикации по адресу [[АДРЕС САЙТА НИНЫ]]/policy, если в ней не указан иной срок.\r
\r
12.3. Пользователю рекомендуется периодически проверять актуальность Политики.\r
\r
13. Реквизиты Оператора\r
[[ФИО НИНЫ]]\r
ИНН [[ИНН НИНЫ]]\r
ОГРНИП [[ОГРНИП ИЛИ СТАТУС НИНЫ]]\r
Сайт: [[АДРЕС САЙТА НИНЫ]]\r
Адрес электронной почты: [[EMAIL НИНЫ]]\r
`,tr=`Редакция от 14 августа 2026 года

Оставляя отметку в отдельном поле согласия и отправляя форму на сайте [[АДРЕС САЙТА НИНЫ]], я свободно, своей волей и в своём интересе даю конкретное, предметное, информированное, сознательное и однозначное согласие на обработку моих персональных данных.

1. Оператор

Согласие предоставляется:

Индивидуальному предпринимателю Пасютиной Нине [[ОТЧЕСТВО НИНЫ]]
ИНН [[ИНН НИНЫ]]
ОГРНИП [[ОГРНИП ИЛИ СТАТУС НИНЫ]]
Сайт: [[АДРЕС САЙТА НИНЫ]]
Адрес электронной почты: pasutina.nina@yandex.ru

2. Персональные данные

В зависимости от заполненной формы я разрешаю обрабатывать:

- имя;
- номер телефона;
- адрес электронной почты;
- контактные данные, предусмотренные соответствующей формой сайта;
- содержание моего организационного сообщения;
- сведения о выбранной услуге, консультации, мероприятии или цифровом материале;
- сведения о времени и формате встречи или мероприятия;
- сведения о заказе, его составе, номере, стоимости и статусе;
- сведения о факте и статусе оплаты;
- сведения, необходимые для формирования и направления кассового чека.

Я понимаю, что состав обрабатываемых данных зависит от заполненной мной формы и совершаемого действия.

Формы сайта не предназначены для направления медицинских документов, сведений о диагнозах, лечении или подробного описания психологического состояния.

Полные реквизиты банковской карты не передаются Оператору и обрабатываются платёжным сервисом на его стороне.

3. Цели обработки

Я разрешаю обрабатывать персональные данные для следующих целей:

- рассмотрение моего обращения;
- предоставление ответа и обратной связи;
- информирование о наличии свободных мест и условиях оказания услуг;
- согласование времени, формата и организационных условий встречи;
- запись на консультацию или мероприятие;
- совершение действий, направленных на заключение договора;
- заключение и исполнение договора;
- оформление и учёт заказа;
- приём и учёт оплаты;
- формирование и направление кассового чека;
- предоставление доступа к приобретённому цифровому материалу;
- направление организационной информации и ссылок на оплату;
- рассмотрение вопросов, возвратов и претензий, связанных с заказом, оплатой или оказанием услуг;
- выполнение обязанностей, предусмотренных законодательством Российской Федерации.

4. Действия с персональными данными

Я разрешаю Оператору совершать с персональными данными следующие действия:

- сбор;
- запись;
- систематизацию;
- накопление;
- хранение;
- уточнение и обновление;
- извлечение;
- использование;
- передачу, предоставление или предоставление доступа лицам и сервисам, участвующим в обработке в пределах соответствующих функций;
- обезличивание;
- блокирование;
- удаление;
- уничтожение.

Обработка может осуществляться с использованием средств автоматизации, без использования средств автоматизации или смешанным способом, в том числе посредством информационно-телекоммуникационной сети Интернет.

5. Сервисы и получатели данных

Для достижения указанных целей Оператор может предоставлять необходимые данные или поручать их обработку следующим лицам и сервисам:

- АО «Тильда Паблишинг», платформа Tilda — для работы форм и корзины, хранения заявок и заказов;
- ООО «ВК», сервис Почта Mail — для получения Оператором уведомлений о заявках и заказах, обработки обращений, направленных на адрес электронной почты Оператора;
- АО «ТБанк» — для приёма безналичной оплаты;
- ООО «АТОЛ», сервис «АТОЛ Онлайн» — для предоставления облачной кассы и формирования кассовых документов;
- АО «Энергетические системы и коммуникации», Платформа ОФД — для обработки фискальных данных;
- ООО «Продамус», сервис Prodamus — для оформления и оплаты отдельных цифровых материалов и предоставления доступа к ним.

Конкретный состав получателей зависит от заполненной формы, выбранной услуги и способа оплаты. Каждому получателю передаются только данные, необходимые для выполнения соответствующей функции.

Платёжные сервисы, кредитные организации и другие получатели могут самостоятельно обрабатывать данные, полученные непосредственно от меня, на условиях собственных документов.

6. Срок действия согласия

6.1. Согласие действует с момента отправки формы:

- до достижения цели обработки;
- до истечения срока хранения, установленного договором или законодательством;
- до отзыва согласия — в отношении обработки, осуществляемой на его основании.

6.2. Если после обращения договор не был заключён, данные обращения могут храниться не более одного года с даты последнего взаимодействия.

6.3. Данные, связанные с исполнением договора, могут храниться в течение срока договорных отношений и до трёх лет после их завершения, если более длительный срок не установлен законодательством.

6.4. Платёжные, кассовые, налоговые и бухгалтерские документы хранятся в течение сроков, установленных законодательством, как правило не менее пяти лет.

7. Отзыв согласия

7.1. Я вправе в любое время отозвать согласие, направив обращение на адрес электронной почты pasutina.nina@yandex.ru с пометкой «Персональные данные».

7.2. В обращении необходимо указать имя, использованный при взаимодействии контакт, суть требования и сведения, позволяющие определить относящиеся ко мне данные.

7.3. После получения отзыва Оператор прекращает обработку и уничтожает данные в срок, не превышающий 30 дней, если их дальнейшая обработка не требуется для исполнения договора, выполнения предусмотренной законом обязанности или при наличии иного законного основания.

7.4. Отзыв согласия не влияет на законность обработки, осуществлённой до его получения Оператором.

8. Заключительные положения

8.1. Я подтверждаю, что предоставленные мной данные являются достоверными и относятся ко мне.

8.2. Формы сайта не предназначены для передачи персональных данных других лиц.

8.3. Я ознакомлен(а) с Политикой в отношении обработки персональных данных, размещённой по адресу [[АДРЕС САЙТА НИНЫ]]/policy.

8.4. Настоящее Согласие оформляется отдельно от оферт, правил оказания услуг и других документов, подтверждаемых Пользователем.

8.5. Настоящее Согласие не распространяется на аналитические cookie. Решение об их использовании принимается отдельно в баннере управления cookie и может быть изменено с помощью ссылки «Настройки cookie» в нижней части сайта.
\r
`,ar=`Редакция от 24 сентября 2026 года

Настоящий документ является предложением индивидуального предпринимателя Пасютиной Нины [[ОТЧЕСТВО НИНЫ]] заключить договор оказания услуг психологического консультирования на изложенных ниже условиях.

Оферта предназначена только для совершеннолетних клиентов, которые обращаются к Исполнителю напрямую. Она не регулирует отношения клиентов с агрегаторами, платежными платформами и иными сервисами, через которые клиент самостоятельно приобретает услуги третьих лиц.

## 1. Термины и стороны

Исполнитель — индивидуальный предприниматель Пасютина Нина [[ОТЧЕСТВО НИНЫ]], ИНН [[ИНН НИНЫ]], [[ОГРНИП ИЛИ СТАТУС НИНЫ]].

Клиент — совершеннолетнее дееспособное физическое лицо, которое обращается за психологическим консультированием для себя.

Сессия — индивидуальная психологическая консультация продолжительностью 60 минут, проводимая онлайн или очно.

Сайт — [[АДРЕС САЙТА НИНЫ]].

Договор — договор между Исполнителем и Клиентом, заключенный путем акцепта настоящей Оферты.

## 2. Предмет договора

2.1. Исполнитель оказывает Клиенту услуги индивидуального психологического консультирования, а Клиент принимает и оплачивает оказанные услуги.

2.2. Каждая согласованная Сессия является отдельной услугой. Регулярность встреч, закрепленное время и предполагаемая продолжительность работы обсуждаются сторонами дополнительно и не обязывают Клиента приобретать определенное количество Сессий.

2.3. Сессии проводятся:

* онлайн с использованием согласованного сторонами сервиса видеосвязи;
* очно по адресу, который Исполнитель сообщает Клиенту лично.

2.4. Психологическое консультирование не является медицинской помощью. Исполнитель не ставит медицинские диагнозы, не назначает лекарственные препараты и не заменяет врача. При необходимости Исполнитель вправе рекомендовать Клиенту обратиться к врачу или другому профильному специалисту.

2.5. Психологическая работа зависит от запроса, обстоятельств и участия Клиента. Исполнитель не гарантирует наступление конкретного результата, изменение состояния к определенной дате или достижение целей, зависящих от третьих лиц.

## 3. Обращение и заключение договора

3.1. Сообщение с вопросом о наличии мест или заявка на сайте сами по себе не являются акцептом Оферты и не обязывают стороны начинать работу.

3.2. До первой Сессии стороны согласовывают дату, время, формат и стоимость в переписке.

3.3. Клиент акцептует Оферту одним из следующих способов после получения ссылки на нее:

* направляет Исполнителю сообщение о согласии с Офертой;
* устанавливает обязательную галочку о принятии Оферты при оформлении оплаты;
* вносит согласованную предоплату.

3.4. Акцепт является полным и безоговорочным. Договор считается заключенным в редакции Оферты, действовавшей на момент акцепта.

3.5. Исполнитель вправе не начинать работу, если запрос выходит за пределы его компетенции, отсутствуют подходящие условия или свободное время либо формат психологического консультирования не подходит Клиенту. В таком случае договор не заключается, а полученная предоплата, если она была внесена, возвращается полностью.

## 4. Стоимость и порядок оплаты

4.1. Стоимость Сессии указывается на Сайте, на странице оплаты или согласовывается сторонами в переписке.

4.2. Первая Сессия оплачивается заранее, срок оплаты Исполнитель указывает в переписке. Если оплата не поступила в указанный срок, бронь снимается и время освобождается. Последующие Сессии оплачиваются до их начала, если стороны не договорились иначе.

4.3. Оплата производится способом, согласованным Сторонами.

4.4. При изменении стоимости Исполнитель предупреждает постоянного Клиента заранее. Новая стоимость применяется только к будущим Сессиям.

## 5. Проведение Сессии

5.1. Сессия начинается в согласованное время и длится 60 минут.

5.2. При опоздании Клиента время окончания Сессии не переносится. При опоздании Исполнителя встреча продлевается либо недостающее время компенсируется по согласованию сторон.

5.3. Для онлайн-встречи Клиент самостоятельно обеспечивает исправное устройство, устойчивое интернет-соединение и помещение, в котором возможно конфиденциальное общение.

5.4. Стороны не проводят Сессию в состоянии алкогольного или иного опьянения, мешающего полноценному участию в работе.

5.5. Telegram используется преимущественно для организационных вопросов: согласования времени, переносов, получения ссылки и оплаты. Содержательная психологическая работа проводится во время Сессии.

5.6. Сессия считается оказанной после завершения согласованного времени встречи. Акты оказанных услуг сторонами не подписываются. Отсутствие акта не ограничивает право Клиента сообщить о недостатках услуги и использовать предусмотренные законом способы защиты.

## 6. Перенос, отмена и пропуск

6.1. Если Клиенту нужно отменить или перенести Сессию, желательно сообщить об этом не менее чем за 24 часа до её начала.

6.2. Если оплаченная Сессия не состоялась, внесённая сумма по выбору Клиента возвращается либо засчитывается в счёт следующей Сессии. При возврате могут быть удержаны фактически понесённые Исполнителем расходы, непосредственно связанные с отменённой Сессией, если такие расходы возникли.

6.3. Если отмены, переносы или неявки повторяются, Исполнитель вправе освободить закреплённое за Клиентом время. После этого следующие Сессии согласовываются из имеющихся свободных окон.

## 7. Права и обязанности сторон

### 7.1. Исполнитель обязуется

* провести Сессию в согласованное время и в согласованном формате;
* действовать в пределах своей профессиональной компетенции;
* соблюдать конфиденциальность с учетом установленных законом исключений;
* сообщить Клиенту, если для его запроса требуется иной специалист или другой вид помощи;
* не записывать Сессии без отдельного предварительного согласования и надлежащего согласия Клиента.

### 7.2. Исполнитель вправе

* выбирать профессиональные методы работы с учетом запроса и состояния Клиента;
* задавать уточняющие вопросы и предлагать упражнения, от выполнения которых Клиент вправе отказаться;
* приостановить или завершить работу, если запрос выходит за пределы компетенции, формат становится небезопасным, Клиент систематически нарушает договоренности либо продолжение работы не представляется профессионально оправданным;
* рекомендовать обращение за медицинской, экстренной или иной специализированной помощью.

### 7.3. Клиент обязуется

* сообщать информацию, необходимую для согласования и проведения Сессии;
* своевременно предупреждать об отмене, переносе и опоздании;
* оплачивать Сессии в согласованном размере и в сроки, предусмотренные разделом 4 настоящей Оферты;
* не записывать и не распространять содержание Сессии без согласия Исполнителя;
* самостоятельно обращаться за экстренной помощью при непосредственной угрозе жизни или безопасности.

### 7.4. Клиент вправе

* задавать вопросы о формате и методах работы;
* не отвечать на отдельные вопросы и отказаться от предложенного упражнения;
* прекратить психологическую работу в любое время;
* получить услугу надлежащего качества и использовать все способы защиты, предусмотренные законодательством.

## 8. Конфиденциальность и персональные данные

8.1. Исполнитель не раскрывает содержание Сессий третьим лицам, кроме случаев, предусмотренных законодательством или необходимых для защиты жизни и безопасности.

8.2. Профессиональная супервизия проводится только с использованием обезличенного описания случая. Узнаваемые детали исключаются или изменяются.

8.3. Сессии не записываются и автоматически не расшифровываются.

8.4. Обработка обычных персональных данных регулируется отдельной Политикой по адресу [[АДРЕС САЙТА НИНЫ]]/policy и отдельным Согласием по адресу [[АДРЕС САЙТА НИНЫ]]/agreement.

8.5. Сведения о здоровье и иные специальные категории персональных данных обрабатываются на основании отдельного письменного согласия, когда это требуется законодательством. Акцепт настоящей Оферты не заменяет такого согласия.

## 9. Завершение работы и экстренные ситуации

9.1. Клиент может отказаться от дальнейшей работы в любое время. По желанию сторон завершению может быть посвящена отдельная Сессия.

9.2. Исполнитель может прекратить работу, предупредив Клиента и, когда это уместно, предложив обратиться к другому специалисту. Уже проведенные Сессии подлежат оплате.

9.3. Исполнитель не оказывает круглосуточную и экстренную помощь. При непосредственной угрозе жизни или безопасности Клиенту необходимо обратиться по номеру 112, в медицинскую организацию или иную доступную экстренную службу, не ожидая ответа Исполнителя.

## 10. Ответственность и разрешение споров

10.1. Стороны несут ответственность в соответствии с законодательством Российской Федерации.

10.2. Исполнитель отвечает за надлежащее оказание услуги, но не отвечает за решения Клиента, действия третьих лиц, перебои связи на стороне Клиента и результаты, зависящие от обстоятельств вне контроля Исполнителя.

10.3. Если онлайн-встреча не состоялась из-за технической неисправности на стороне Исполнителя или выбранного Исполнителем сервиса, стороны переносят Сессию либо Исполнитель возвращает полученную предоплату.

10.4. Претензию можно направить на адрес электронной почты [[EMAIL НИНЫ]] с пометкой «Претензия». В сообщении необходимо указать имя, дату Сессии, суть требования и сведения, позволяющие идентифицировать оплату. Исполнитель рассматривает обращение в срок, установленный законодательством.

10.5. Стороны стремятся урегулировать разногласия путем переговоров. Если договориться не удалось, спор рассматривается в порядке, предусмотренном законодательством. Настоящая Оферта не ограничивает право потребителя обратиться в суд по месту, выбранному в соответствии с законом.

## 11. Действие и изменение Оферты

11.1. Оферта действует с момента публикации на Сайте до ее отзыва или замены новой редакцией.

11.2. Изменения применяются только к Сессиям, согласованным после публикации новой редакции. Условия уже оплаченной или проведенной Сессии задним числом не изменяются.

11.3. Недействительность отдельного положения не влечет недействительности остальных положений Оферты.

## 12. Реквизиты Исполнителя

Индивидуальный предприниматель Пасютина Нина [[ОТЧЕСТВО НИНЫ]]
ИНН [[ИНН НИНЫ]]
[[ОГРНИП ИЛИ СТАТУС НИНЫ]]
Сайт: [[АДРЕС САЙТА НИНЫ]]
Адрес электронной почты: [[EMAIL НИНЫ]]
`,sr=`Публичная\r
оферта на приобретение цифровых материалов и участие в\r
онлайн-мероприятиях\r
Редакция от 27 октября 2026 года\r
 Настоящий документ является\r
предложением Пасютиной Нины [[ОТЧЕСТВО НИНЫ]]\r
заключить договор на приобретение цифровых материалов либо участие в\r
онлайн-мероприятии на изложенных ниже условиях.\r
 Оферта не регулирует индивидуальное психологическое\r
консультирование.\r
 1. Термины и стороны\r
 Продавец, Правообладатель, Исполнитель —\r
Пасютина Нина [[ОТЧЕСТВО НИНЫ]], [[ПРАВОВОЙ СТАТУС НИНЫ]], ИНН\r
[[ИНН НИНЫ]], ОГРНИП [[ОГРНИП ПРИ НАЛИЧИИ]].\r
 Покупатель — совершеннолетнее дееспособное\r
физическое лицо, приобретающее Продукт для личного использования.\r
 Продукт — указанный на странице продажи цифровой\r
материал или онлайн-мероприятие: электронный гайд, рабочая тетрадь,\r
чек-лист, запись вебинара, комплект материалов, живой вебинар, лекция\r
или иной информационный продукт.\r
 Цифровой материал — файл, запись, ссылка или доступ\r
к материалу в электронной форме.\r
 Онлайн-мероприятие — вебинар, лекция или иная\r
встреча, проводимая в указанную дату и время через Интернет.\r
 Страница продажи — страница с названием, описанием,\r
составом, форматом, стоимостью и иными условиями конкретного\r
Продукта.\r
 Сайт — [[АДРЕС САЙТА НИНЫ]].\r
 2. Предмет договора\r
 2.1. В зависимости от описания Продукта Продавец:\r
  * предоставляет Покупателю право личного использования Цифрового\r
материала на условиях простой неисключительной лицензии;\r
 * оказывает услугу по организации и проведению\r
Онлайн-мероприятия;\r
 * предоставляет комплект, включающий Онлайн-мероприятие и Цифровые\r
материалы.\r
  2.2. Название, содержание, формат, стоимость, срок предоставления,\r
продолжительность доступа и технические требования определяются на\r
Странице продажи и являются частью договора.\r
 2.3. Если на Странице продажи предусмотрены дополнительные условия\r
для конкретного Продукта, они применяются вместе с Офертой. При\r
противоречии преимущество имеют условия, специально указанные для этого\r
Продукта, если они не ограничивают права потребителя по сравнению с\r
законом. Универсальные условия продажи, размещённые платежным сервисом, \r
применяются в части, не противоречащей настоящей Оферте и условиям \r
конкретного Продукта.\r
 2.4. Продукты носят информационный и образовательный характер. Они не\r
являются медицинской помощью, индивидуальной психологической\r
консультацией или персональной рекомендацией и не заменяют обращение к\r
врачу или психологу.\r
 2.5. Продавец не гарантирует конкретного психологического,\r
финансового, профессионального или иного результата от изучения и\r
применения материалов.\r
 3. Заключение договора\r
 3.1. До оплаты Покупателю предоставляется возможность ознакомиться с \r
описанием Продукта, его стоимостью, составом, форматом, сроком предоставления \r
доступа, настоящей Офертой и Политикой обработки персональных данных.\r
 3.2. Покупатель акцептует настоящую Оферту путем оплаты выбранного \r
Продукта на платежной странице. Совершение оплаты является полным и \r
безоговорочным акцептом Оферты.\r
 3.3. Акцепт является полным и безоговорочным. Договор считается\r
заключенным с момента подтверждения оплаты в редакции Оферты,\r
действовавшей в этот момент.\r
 3.4. Оформляя заказ, Покупатель подтверждает, что:\r
  * ему исполнилось 18 лет;\r
 * он указал действующие номер телефона и адрес электронной почты;\r
 * устройство и программное обеспечение позволяют открыть заявленный\r
формат файла или ссылки;\r
 * Продукт приобретается для личного некоммерческого\r
использования.\r
  4. Стоимость и оплата\r
 4.1. Стоимость Продукта указывается на Странице продажи в рублях\r
Российской Федерации.\r
 4.2. Оплата производится безналично через платежный сервис Prodamus\r
или иной сервис, указанный на Странице продажи.\r
 4.3. Продавец не получает полные реквизиты банковской карты\r
Покупателя.\r
 4.4. После оплаты Покупателю направляется кассовый чек по указанным\r
им контактным данным.\r
 4.5. Для Цифрового материала вся стоимость Продукта является\r
вознаграждением за предоставление простой неисключительной лицензии,\r
если на Странице продажи прямо не указано иное.\r
 4.6. Для комплекта, включающего Онлайн-мероприятие и материалы,\r
распределение стоимости между составляющими может быть указано на\r
Странице продажи. Если оно не указано, стоимость относится к Продукту\r
как к единому комплекту.\r
 5. Предоставление\r
Цифрового материала\r
 5.1. Если на Странице продажи не указан иной срок, ссылка или файл\r
направляется автоматически после подтверждения оплаты на электронную\r
почту, которую Покупатель указал при оформлении заказа.\r
 5.2. Обязательство по предоставлению Цифрового материала считается\r
исполненным, когда письмо со ссылкой или файлом отправлено на указанный\r
Покупателем адрес либо доступ открыт в предусмотренном на Странице\r
продажи личном кабинете.\r
 5.3. Покупатель обязан проверить папки «Спам», «Рассылки» и\r
аналогичные разделы почтового сервиса.\r
 5.4. Если письмо не пришло, ссылка не открывается или файл поврежден,\r
Покупатель сообщает об этом Продавцу по адресу электронной почты \r
pasutina.nina@yandex.ru и указывает название Продукта, дату оплаты \r
и адрес электронной почты, использованный при покупке. Дополнительно можно \r
обратиться в Telegram по адресу https://t.me/NinaPasutina.\r
 5.5. Если Покупатель ошибся в адресе электронной почты, Продавец\r
после идентификации платежа повторно направляет материал по правильному\r
адресу. Ошибка Покупателя в контактных данных сама по себе не прекращает\r
договор.\r
 5.6. Для Продукта, продаваемого до даты выпуска, срок предоставления\r
указывается на Странице продажи. До предоставления материала Покупатель\r
вправе отказаться от заказа и получить возврат уплаченной суммы.\r
 6. Онлайн-мероприятия\r
 6.1. Дата, время, продолжительность, платформа проведения и наличие\r
записи указываются на Странице продажи или в организационном письме.\r
 6.2. Ссылка для участия направляется по электронной почте или другим\r
способом, указанным при оформлении заказа.\r
 6.3. Покупатель самостоятельно обеспечивает исправное устройство,\r
необходимое программное обеспечение и устойчивое\r
интернет-соединение.\r
 6.4. Если Покупатель не смог участвовать по причинам на своей\r
стороне, Продавец предоставляет запись только в том случае, если ее\r
создание было предусмотрено описанием Продукта.\r
 6.5. Если Онлайн-мероприятие отменено Продавцом, Покупателю\r
возвращается полная стоимость либо по его выбору предлагается участие в\r
новой дате.\r
 6.6. При переносе Онлайн-мероприятия Продавец сообщает новую дату.\r
Если она не подходит Покупателю, он вправе отказаться и получить возврат\r
стоимости непроведенного мероприятия.\r
 7. Лицензия и\r
интеллектуальные права\r
 7.1. Исключительные права на Цифровые материалы принадлежат Продавцу\r
либо используются им на законном основании.\r
 7.2. С момента предоставления Цифрового материала Покупателю\r
предоставляется простая неисключительная лицензия на личное\r
некоммерческое использование.\r
 7.3. Если на Странице продажи не указано иное, лицензия действует в\r
течение пяти лет на территории всего мира.\r
 7.4. Покупатель вправе:\r
  * хранить материал на принадлежащих ему устройствах;\r
 * просматривать и изучать материал неограниченное количество раз в\r
пределах срока лицензии;\r
 * распечатать материал для собственного использования;\r
 * выполнять предложенные задания лично.\r
  7.5. Без письменного согласия Правообладателя запрещается:\r
  * передавать файл, ссылку или доступ другим лицам;\r
 * размещать материал полностью или частично в открытом доступе;\r
 * продавать, сдавать в аренду, тиражировать или распространять\r
материал;\r
 * использовать материал для проведения платных занятий, консультаций,\r
курсов или обучения третьих лиц;\r
 * удалять сведения об авторстве и правообладателе;\r
 * перерабатывать материал и распространять созданный на его основе\r
продукт.\r
  7.6. Цитирование небольших фрагментов допускается в пределах,\r
разрешенных законом, с указанием имени автора и источника.\r
 7.7. Покупка Продукта не означает передачу исключительного права.\r
 8. Отказ и возврат\r
 8.1. До предоставления Цифрового материала Покупатель вправе\r
отказаться от заказа и получить уплаченную сумму полностью.\r
 8.2. После предоставления ссылки, файла или доступа обращение о\r
возврате рассматривается с учетом характера Цифрового материала,\r
фактического исполнения договора и требований законодательства.\r
Настоящая Оферта не содержит безусловного запрета на возврат и не\r
ограничивает законные права потребителя.\r
 8.3. Основаниями для возврата, повторного предоставления или\r
устранения недостатка, в частности, являются:\r
  * материал не был предоставлен в заявленный срок;\r
 * ссылка или файл технически не работает, а недостаток не устранен в\r
разумный срок после обращения;\r
 * содержание или комплектность существенно не соответствуют описанию\r
на Странице продажи;\r
 * один заказ был ошибочно оплачен несколько раз.\r
  8.4. Само по себе несовпадение содержания Продукта с субъективными\r
ожиданиями Покупателя не подтверждает недостаток, если описание, формат\r
и состав соответствуют Странице продажи.\r
 8.5. От участия в Онлайн-мероприятии Покупатель вправе отказаться до\r
его начала. Возврат производится за вычетом фактически понесенных\r
Продавцом расходов, непосредственно связанных с исполнением\r
договора.\r
 8.6. Если Покупатель приобрел комплект и часть обязательств уже\r
исполнена, размер возврата определяется с учетом стоимости\r
предоставленной части и фактически понесенных расходов. Расчет\r
сообщается Покупателю.\r
 8.7. Для возврата Покупатель направляет обращение на адрес электронной \r
почты pasutina.nina@yandex.ru с пометкой «Возврат» и указывает имя, \r
название Продукта, дату и сумму оплаты, электронную почту, использованную \r
при покупке, суть требования и, при наличии, причину обращения.\r
Дополнительно можно направить сообщение в Telegram по\r
адресу https://t.me/NinaPasutina. \r
 8.8. Возврат производится тем же способом, которым была совершена\r
оплата, если иной способ не согласован сторонами и не противоречит\r
правилам платежного сервиса и законодательству.\r
 9. Права и обязанности сторон\r
 9.1. Продавец обязуется\r
  * предоставить оплаченный Продукт в заявленном формате и срок;\r
 * предоставить достоверное описание Продукта;\r
 * устранить техническую проблему на своей стороне или предложить\r
доступный способ получения материала;\r
 * рассматривать обращения Покупателя в сроки, установленные\r
законодательством.\r
  9.2. Продавец вправе\r
  * изменять содержание и стоимость будущих Продуктов до момента их\r
оплаты;\r
 * использовать для приема оплаты, формирования чеков и доставки\r
материалов привлеченные сервисы;\r
 * ограничить доступ при выявлении передачи ссылки или файла другим\r
лицам, сохраняя права Покупателя в пределах закона;\r
 * защищать исключительные права предусмотренными законом\r
способами.\r
  9.3. Покупатель обязуется\r
  * указывать достоверные контактные данные;\r
 * соблюдать условия предоставленной лицензии;\r
 * не предоставлять доступ третьим лицам;\r
 * своевременно сообщать о технической проблеме, чтобы Продавец мог ее\r
устранить.\r
  10. Ответственность\r
 10.1. Стороны несут ответственность в соответствии с\r
законодательством Российской Федерации.\r
 10.2. Продавец не отвечает за невозможность получения Продукта из-за\r
неверно указанного адреса до момента, когда Покупатель сообщит\r
правильные данные, за ограничения почтового сервиса Покупателя и за\r
неисправности устройства или Интернета на стороне Покупателя.\r
 10.3. Продавец отвечает за исправность предоставляемой ссылки или\r
файла на своей стороне и устраняет подтвержденную техническую\r
неисправность в разумный срок.\r
 10.4. Продавец не отвечает за решения и действия Покупателя, принятые\r
на основании общих информационных материалов, а также за результаты,\r
зависящие от индивидуальных обстоятельств и действий третьих лиц.\r
 11. Персональные данные\r
 11.1. Персональные данные, необходимые для оформления заказа, заключения \r
и исполнения договора, учета оплаты, направления кассового чека и \r
предоставления доступа к Продукту, обрабатываются Продавцом на основаниях, \r
предусмотренных законодательством Российской Федерации. Условия обработки \r
персональных данных изложены в Политике \r
по адресу: [[АДРЕС САЙТА НИНЫ]]/policy.html. \r
В случаях, когда законодательство требует согласия Покупателя, такое согласие \r
оформляется отдельно.\r
 11.2. При оплате через Prodamus сведения обрабатываются также этим\r
сервисом в пределах его функций и на основании документов, размещенных\r
на его стороне.\r
 11.3. Акцепт настоящей Оферты не является согласием на рекламную\r
рассылку.\r
 12. Претензии и споры\r
 12.1. Обращение или претензию можно направить по адресу электронной \r
почты pasutina.nina@yandex.ru. Дополнительно можно обратиться в Telegram \r
по адресу https://t.me/NinaPasutina. Для\r
идентификации заказа следует указать имя, название Продукта, дату и\r
сумму оплаты и электронную почту, использованную при покупке.\r
 12.2. Стороны стремятся урегулировать разногласия путем переговоров.\r
Срок ответа определяется законодательством с учетом характера\r
требования.\r
 12.3. Если договориться не удалось, спор рассматривается в порядке,\r
предусмотренном законодательством. Оферта не ограничивает право\r
потребителя обратиться в суд по месту, выбранному в соответствии с\r
законом.\r
 13. Действие и изменение\r
Оферты\r
 13.1. Оферта действует с момента публикации на Сайте до ее отзыва или\r
замены новой редакцией.\r
 13.2. Для конкретного заказа применяется редакция, действовавшая в\r
момент оплаты. Последующие изменения не распространяются на уже\r
оплаченный Продукт.\r
 13.3. Недействительность отдельного положения не влечет\r
недействительности остальных положений Оферты.\r
 14. Реквизиты\r
 Пасютина Нина [[ОТЧЕСТВО НИНЫ]], [[ПРАВОВОЙ СТАТУС НИНЫ]]\r
\r
ИНН [[ИНН НИНЫ]]\r
\r
ОГРНИП [[ОГРНИП ПРИ НАЛИЧИИ]]\r
\r
Регистрирующий орган: [[РЕГИСТРИРУЮЩИЙ ОРГАН ПРИ НАЛИЧИИ]]\r
\r
Сайт: [[АДРЕС САЙТА НИНЫ]]\r
\r
Электронная почта: pasutina.nina@yandex.ru\r
\r
Telegram: https://t.me/NinaPasutina\r
`,lr={policy:{title:"Политика обработки данных",marker:"policy"},agreement:{title:"Согласие на обработку данных",marker:"agreement"},offer:{title:"Оферта на консультации",marker:"offer"},digital:{title:"Оферта цифровых продуктов",marker:"digital"},cookie:{title:"Настройки cookie",marker:"cookie"}};function H(a){if(a==="policy")return nr;if(a==="agreement")return tr;if(a==="offer")return ar;if(a==="digital")return sr;const t={policy:"## 1. Политика обработки персональных данных",agreement:"## 2. Согласие на обработку персональных данных",offer:"## 3. Оферта на консультации",digital:"## 4. Оферта цифровых продуктов и мероприятий",cookie:"## 5. Настройки cookie"},l=L.indexOf(t[a]);if(l<0)return L;const r=L.slice(l),i=r.slice(1).search(/\n## \d+\./);return i<0?r:r.slice(0,i+1)}function y(a){const t=a.match(/^(.+?)\s+—\s+(.*)$/);return t&&t[1].length<90?e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:t[1]})," — ",y(t[2])]}):a.split(/(https?:\/\/[^\s,;]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/g).map((r,i)=>/^https?:\/\//.test(r)?e.jsx("a",{href:r,target:"_blank",rel:"noopener noreferrer",children:r},`${r}-${i}`):/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(r)?e.jsx("a",{href:`mailto:${r}`,children:r},`${r}-${i}`):r)}function z(a,t=!1){const l=a.split(/\r?\n/),r=[];let i=[],c=t;const s=()=>{i.length&&(r.push(e.jsx("ul",{children:i.map(x=>e.jsx("li",{children:x},x))},`list-${r.length}`)),i=[])};return l.forEach((x,d)=>{const n=x.trim();if(!n){s();return}if(/^[•*-]\s+/.test(n)){i.push(n.replace(/^[•*-]\s+/,""));return}s(),/^РЕДАКЦИЯ/i.test(n)?r.push(e.jsx("p",{className:"legal-revision",children:n},d)):c?/^##\s+/.test(n)?r.push(e.jsx("h2",{children:n.replace(/^##\s+/,"")},d)):/^###\s+/.test(n)?r.push(e.jsx("h3",{children:n.replace(/^###\s+/,"")},d)):/^\d+\.\s/.test(n)?r.push(e.jsx("h2",{children:n},d)):/^\d+\.\d+\.?\s/.test(n)?r.push(e.jsx("p",{className:"legal-numbered",children:y(n)},d)):!t&&/^(Цели обработки|Обрабатываемые данные|Правовое основание|Срок обработки|Оператор персональных данных|Пользователь вправе):?$/.test(n)?r.push(e.jsx("h4",{children:n},d)):/^(Индивидуальному предпринимателю|ИНН |ОГРНИП |Сайт:|Адрес электронной почты:|https?:\/\/|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/.test(n)?r.push(e.jsx("p",{className:"legal-details",children:y(n)},d)):r.push(e.jsx("p",{children:y(n)},d)):(r.push(e.jsx("p",{className:"legal-lead",children:y(n)},d)),c=!0)}),s(),r}function ir({kind:a}){const t=lr[a];if(a==="cookie")return e.jsx("main",{className:"legal-document-page",children:e.jsxs("div",{className:"shell",children:[e.jsx("h1",{children:t.title}),e.jsxs("div",{className:"legal-document-copy",children:[e.jsx("p",{children:"Здесь можно изменить разрешение на аналитические cookie."}),e.jsx("button",{type:"button","data-cookie-settings":!0,"aria-haspopup":"dialog",className:"border border-terra px-5 py-3",children:"Изменить настройки"})]})]})});if(a==="agreement"||a==="offer"||a==="digital"){const[l,...r]=H(a).split(/\r?\n/);return e.jsxs("main",{className:"np-legal",children:[e.jsx("header",{className:"np-legal__hero",children:e.jsxs("div",{className:"np-legal__container np-legal__hero-inner",children:[e.jsx("div",{className:"policy-tools",children:e.jsx("a",{href:"./index.html",children:"← Вернуться на сайт"})}),e.jsx("h1",{children:a==="offer"?"Публичная оферта на оказание услуг психологического консультирования":a==="digital"?"Публичная оферта на приобретение цифровых материалов и участие в онлайн-мероприятиях":"Согласие на обработку персональных данных"}),e.jsx("p",{className:"np-legal__meta",children:l})]})}),e.jsx("div",{className:"np-legal__container np-legal__content",children:z(r.join(`
`),!0)})]})}return e.jsx("main",{className:"legal-document-page",children:e.jsxs("div",{className:"shell",children:[e.jsx("a",{href:"./",className:"legal-back",children:"← Вернуться на сайт"}),e.jsx("p",{className:"legal-eyebrow",children:"Юридическая информация"}),e.jsx("h1",{children:t.title}),e.jsx("div",{className:"legal-document-copy",children:z(H(t.marker))})]})})}function or(){const a=window.location.pathname.replace(/\/$/,"").replace(/\.html$/,""),t=a.endsWith("/policy")?"policy":a.endsWith("/agreement")?"agreement":a.endsWith("/offer")?"offer":a.endsWith("/digital-offer")?"digital":a.endsWith("/cookie")?"cookie":null;if(t)return e.jsxs(e.Fragment,{children:[e.jsx(F,{homeHref:"./"}),e.jsx(ir,{kind:t}),e.jsx(U,{homeHref:"./"})]});const[l,r]=m.useState("first"),[i,c]=m.useState(null),s=m.useCallback(()=>{const n=document.getElementById("contact");if(!n)return;const p=window.matchMedia("(prefers-reduced-motion: reduce)").matches;n.scrollIntoView({behavior:p?"auto":"smooth",block:"start"})},[]),x=m.useCallback(n=>{r(n),s()},[s]),d=m.useCallback(n=>{c(n),s()},[s]);return e.jsxs("div",{className:"relative min-h-screen bg-paper",children:[e.jsx("div",{"aria-hidden":!0,className:"pointer-events-none fixed inset-0 z-[60] opacity-[0.05] grain-layer mix-blend-multiply"}),e.jsx("a",{href:"#topics",className:"sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:border focus:border-terra-dark focus:bg-paper focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-ink",children:"К содержанию"}),e.jsx(F,{}),e.jsxs("main",{children:[e.jsx(We,{}),e.jsx(Ge,{}),e.jsx(rr,{onPickTopic:d}),e.jsx(Ze,{}),e.jsx(ve,{}),e.jsx(Oe,{}),e.jsx(Ve,{}),e.jsx(Xe,{selected:l,onSelect:x}),e.jsx(Je,{}),e.jsx(He,{}),e.jsx(Te,{formatId:l,topic:i,onFormatChange:r,onTopicChange:c})]}),e.jsx(U,{})]})}Ne.createRoot(document.getElementById("root")).render(e.jsx(m.StrictMode,{children:e.jsx(or,{})}));
