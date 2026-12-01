const areas = [
  {title:'Direito Cível',label:'Cível',description:'Orientação jurídica para as relações do dia a dia, com atenção aos direitos, deveres e interesses envolvidos em cada situação.',topics:['Contratos e obrigações','Responsabilidade civil','Questões patrimoniais']},
  {title:'Direito Imobiliário',label:'Imobiliário',description:'Atenção jurídica às relações que envolvem imóveis, da análise de documentos às questões de posse, propriedade e locação.',topics:['Contratos imobiliários','Locações e relações condominiais','Posse e propriedade']},
  {title:'Direito Trabalhista',label:'Trabalhista',description:'Orientação nas relações de trabalho, com análise dos direitos e obrigações de trabalhadores e empregadores.',topics:['Contratos e verbas trabalhistas','Rescisões de contrato','Demandas nas relações de trabalho']},
  {title:'Direito Previdenciário',label:'Previdenciário',description:'Análise das questões previdenciárias e orientação sobre os requisitos e documentos relacionados a benefícios.',topics:['Aposentadorias','Pensões e benefícios','Requerimentos e revisões']},
  {title:'Direito de Família',label:'Família',description:'Um olhar cuidadoso para as relações familiares e seus desdobramentos jurídicos, respeitando a particularidade de cada história.',topics:['Divórcio e união estável','Guarda e convivência','Pensão alimentícia']},
  {title:'Direito do Consumidor',label:'Consumidor',description:'Orientação em conflitos nas relações de consumo, com análise das responsabilidades de consumidores e fornecedores.',topics:['Contratos de consumo','Cobranças e prestação de serviços','Produtos e direitos do consumidor']},
  {title:'Direito Empresarial',label:'Empresarial',description:'Suporte jurídico às questões da atividade empresarial, considerando as relações e os desafios de cada negócio.',topics:['Assessoria jurídica empresarial','Contratos e relações comerciais','Orientação preventiva']},
  {title:'Direito Desportivo',label:'Desportivo',description:'Orientação jurídica para as relações do universo do esporte e os interesses de seus diferentes participantes.',topics:['Relações e contratos no esporte','Direitos e obrigações dos envolvidos','Análise de demandas desportivas']},
  {title:'Registro de Marca',label:'Registro de marca',description:'Orientação para quem busca proteger a identidade de seu negócio, com atenção às etapas do processo de registro de marca.',topics:['Análise da marca pretendida','Pedido de registro perante o INPI','Acompanhamento do procedimento']},
  {title:'Demandas Extrajudiciais',label:'Extrajudicial',description:'Análise de possibilidades de solução fora do processo judicial, conforme os requisitos e particularidades de cada caso.',topics:['Procedimentos em cartório','Acordos e notificações','Regularização de direitos']}
];
const whatsapp = text => 'https://wa.me/5513996362390?text=' + encodeURIComponent(text);
document.querySelectorAll('[data-whatsapp]').forEach(a => { a.href = whatsapp(a.dataset.whatsapp); a.target = '_blank'; a.rel = 'noopener noreferrer'; });
const tabs = document.querySelector('.area-tabs');
areas.forEach((area,i) => {
  const button = document.createElement('button');
  button.className = 'area-tab'; button.type = 'button'; button.id = `area-tab-${i}`;
  button.setAttribute('role','tab'); button.setAttribute('aria-controls','area-panel');
  button.setAttribute('aria-selected',String(i === 0)); button.tabIndex = i === 0 ? 0 : -1;
  button.innerHTML = `<span>${area.label}</span><svg aria-hidden="true"><use href="#arrow"/></svg>`;
  button.addEventListener('click',() => selectArea(i));
  button.addEventListener('keydown',e => {
    let next = i;
    if(e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i+1)%areas.length;
    else if(e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i-1+areas.length)%areas.length;
    else if(e.key === 'Home') next = 0;
    else if(e.key === 'End') next = areas.length-1;
    else return;
    e.preventDefault(); selectArea(next); tabs.children[next].focus();
  });
  tabs.appendChild(button);
  const option = document.createElement('option'); option.value = area.title; option.textContent = area.title;
  document.querySelector('#subject').appendChild(option);
});
function selectArea(i){
  const area = areas[i];
  [...tabs.children].forEach((button,j) => { button.setAttribute('aria-selected',String(j===i)); button.tabIndex = j===i ? 0 : -1; });
  document.querySelector('#area-title').textContent = area.title;
  document.querySelector('#area-description').textContent = area.description;
  document.querySelector('#area-topics').replaceChildren(...area.topics.map(text => { const li=document.createElement('li'); li.textContent=text; return li; }));
  document.querySelector('#area-contact').href = whatsapp(`Olá! Vim pelo site da GS Advocacia e gostaria de atendimento sobre ${area.title}.`);
  document.querySelector('#area-panel').setAttribute('aria-labelledby',`area-tab-${i}`);
  const content = document.querySelector('.panel-content'); content.classList.remove('panel-change');
  requestAnimationFrame(() => content.classList.add('panel-change'));
}
selectArea(0);
const toggle = document.querySelector('.menu-toggle'), menu = document.querySelector('#menu');
function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu');menu.classList.remove('open');document.body.classList.remove('menu-open');}
toggle.addEventListener('click',() => {const opened=toggle.getAttribute('aria-expanded') !== 'true';toggle.setAttribute('aria-expanded',String(opened));toggle.setAttribute('aria-label',opened?'Fechar menu':'Abrir menu');menu.classList.toggle('open',opened);document.body.classList.toggle('menu-open',opened);});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e => {if(e.key==='Escape' && menu.classList.contains('open')){closeMenu();toggle.focus();}});
matchMedia('(min-width: 801px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
document.querySelector('#contact-form').addEventListener('submit',e => {
  e.preventDefault(); const name=document.querySelector('#name').value.trim(); const subject=document.querySelector('#subject').value;
  const message=`Olá! ${name ? `Meu nome é ${name}. ` : ''}Vim pelo site da GS Advocacia e gostaria de atendimento sobre: ${subject}.`;
  window.open(whatsapp(message),'_blank','noopener,noreferrer');
});
document.querySelector('#year').textContent=new Date().getFullYear();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('js-motion');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:0.08,rootMargin:'0px 0px -15px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
