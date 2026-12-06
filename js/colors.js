import {getState,patch,subscribe,palettes} from './state.js';
const $=id=>document.getElementById(id);
const descriptions={forest:'Тихая, глубокая, природная. Для спокойных прогулок и ботанических заметок.',bloom:'Тёплая и открытая. Для сезонных фестивалей, цветов и семейных афиш.',dusk:'Выразительная и загадочная. Для вечерних событий и редких коллекций.'};
let angle=0;let rotating=false;const flower=$('flower');
function choose(id,spin=true){if(spin){if(rotating)return;rotating=true;angle+=360;const rotor=$('flower-rotor');rotor.style.transform=`rotate(${angle}deg)`;flower.disabled=true;setTimeout(()=>{rotating=false;flower.disabled=false},900)}patch({paletteId:id})}
flower.addEventListener('click',()=>{const ids=Object.keys(palettes);const now=ids.indexOf(getState().paletteId);choose(ids[(now+1)%ids.length])});
document.querySelectorAll('[data-palette]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.palette)));
const seasons={
  spring:{
    title:'Весна в ботаническом саду',
    text:'Клумбы просыпаются, появляются первые яркие цветники, а прогулка превращается в обещание нового сезона.',
    tag:'ВРЕМЯ ПРОБУЖДЕНИЯ',
    count:'01',
    image:'https://images.pexels.com/photos/36968176/pexels-photo-36968176/free-photo-of-colorful-flowerbeds-in-paris-botanical-garden.jpeg?auto=compress&w=1600',
    label:'Весна / Jardin des Plantes',
    credit:'Фото: Léa Claisse / Pexels',
    alt:'Весенний ботанический сад с цветущими клумбами'
  },
  summer:{
    title:'Лето в ботаническом саду',
    text:'Прогулки по зелёным аллеям, сочная листва и ощущение, что город отступил на второй план.',
    tag:'ВРЕМЯ ОТКРЫТИЙ',
    count:'02',
    image:'https://images.pexels.com/photos/6514451/pexels-photo-6514451.jpeg?auto=compress&w=1600',
    label:'Лето / тропическая оранжерея',
    credit:'Фото: Julia Zolotova / Pexels',
    alt:'Зелёные растения и цветы внутри ботанической оранжереи'
  },
  autumn:{
    title:'Осень в ботаническом саду',
    text:'Тёплая охра, золотые деревья и архитектура сада, которая особенно выразительно смотрится в прохладном свете.',
    tag:'ВРЕМЯ НАБЛЮДАТЬ',
    count:'03',
    image:'https://images.pexels.com/photos/13995428/pexels-photo-13995428.jpeg?auto=compress&w=1600',
    label:'Осень / оранжерея в Глазго',
    credit:'Фото: Nur Yilmaz / Pexels',
    alt:'Осенняя аллея к исторической оранжерее'
  },
  winter:{
    title:'Зимняя прогулка по саду',
    text:'Снег укрывает дорожки, деревья и кустарники. Зимой сад становится пространством тишины, света и выразительных силуэтов.',
    tag:'ВРЕМЯ ЗАМЕДЛИТЬСЯ',
    count:'04',
    image:'https://images.pexels.com/photos/29759904/pexels-photo-29759904.jpeg?auto=compress&w=1600',
    label:'Зима / сад под снегом',
    credit:'Фото: Rufina Rusakova / Pexels',
    alt:'Заснеженная дорожка среди деревьев зимнего сада'
  }
};
function showSeason(id){
  const s=seasons[id]||seasons.summer;
  $('season-stage').dataset.season=id;
  $('season-title').textContent=s.title;
  $('season-text').textContent=s.text;
  $('season-tag').textContent=s.tag;
  $('season-count').textContent=s.count;
  $('season-photo').src=s.image;
  $('season-photo').alt=s.alt;
  $('season-photo-label').textContent=s.label;
  $('season-photo-credit').textContent=s.credit;
  document.querySelectorAll('[data-season]').forEach(b=>b.classList.toggle('active',b.dataset.season===id))
}
document.querySelectorAll('[data-season]').forEach(b=>b.addEventListener('click',()=>patch({season:b.dataset.season})));

subscribe(s=>{const p=palettes[s.paletteId];$('palette-name').textContent=p.name+' палитра';$('palette-description').textContent=descriptions[s.paletteId];document.querySelectorAll('[data-palette]').forEach(b=>b.classList.toggle('active',b.dataset.palette===s.paletteId));$('swatch-grid').replaceChildren(...[['bg','ФОН','Пространство, воздух'],['ink','ТЕКСТ','Заголовки и содержание'],['accent','АКЦЕНТ','Кнопки и метки'],['secondary','ДОПОЛНЕНИЕ','Подложки и мягкие детали']].map(([k,label,usage])=>{const box=document.createElement('div');box.className='swatch';box.innerHTML=`<div class="swatch-block"></div><span></span><strong></strong><small></small>`;box.querySelector('.swatch-block').style.background=p[k];box.querySelector('span').textContent=label;box.querySelector('strong').textContent=p[k];box.querySelector('small').textContent=usage;return box}));document.querySelectorAll('[data-brand-name]').forEach(el=>el.textContent=s.name);document.querySelectorAll('[data-brand-slogan]').forEach(el=>el.textContent=s.slogan);showSeason(s.season)});
