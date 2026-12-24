import {ico,I} from './art.js';import {DB} from './core.js';import {$,$$} from './ui.js';import {NAV,home} from './home.js';
DB.load();
$('#nav').innerHTML=NAV.map(([k,t,i])=>`<button data-go="${k}">${ico(i)}<span>${t}</span></button>`).join('');$('#prof').innerHTML=ico(I.user);
$('#m').innerHTML=home();$('#nav button').setAttribute('aria-current','page');
