(function(){
function init(){var d=document,$=function(i){return d.getElementById(i)};
var q1=$('q1');if(q1){var ids=['q1','q2','q3','q4','q5'];
var run=function(){var t=0,l=0,r=[];
var a=$('q1').value;if(a==='s'){l+=1;r.push('One or two people in the home use less hot water at once, which suits a tankless unit.')}else if(a==='l'){t+=1;r.push('A large household can stress a single tankless unit when showers overlap, and a big tank stores a lot of hot water.')}
var b=$('q2').value;if(b==='sp'){l+=1;r.push('Hot water use spread through the day favors on-demand heating.')}else if(b==='rs'){t+=1;r.push('A morning rush favors stored hot water, unless the tankless unit is sized for the peak.')}
var c=$('q3').value;if(c==='ti'){l+=2;r.push('Tight space favors a wall-mounted tankless unit.')}
var g=$('q4').value;if(g==='ok'){l+=1;r.push('A gas line that already looks large enough keeps the tankless install simple.')}else if(g==='up'){t+=2;r.push('A gas line upgrade adds cost to a tankless install, so a tank may come out ahead.')}
var p=$('q5').value;if(p==='up'){t+=2;r.push('Lowest upfront cost usually points to a tank water heater.')}else if(p==='run'){l+=1;r.push('Lower running cost is a common reason to look at tankless or heat pump models.')}else if(p==='never'){l+=1;r.push('Never running out of hot water is a common reason to choose tankless, if it is sized for your peak.')}
var df=l-t,h=df>=2?'Leans tankless':df<=-2?'Leans tank':'Could go either way';
$('lt').textContent=h;$('lw').innerHTML=r.length?r.map(function(x){return '<li>'+x+'</li>'}).join(''):'<li>Nothing here pushes strongly either way.</li>'};
ids.forEach(function(i){$(i).addEventListener('change',run)});run()}
var ti=$('ti');if(ti){var F=['ti','te','tm','tl','ui','ue','um','ul','hz'];
var fm=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
var calc=function(){var v=F.map(function(i){return parseFloat($(i).value)});
if(v.some(function(x){return isNaN(x)||x<0})||v[3]<=0||v[7]<=0||v[8]<=0){$('big').textContent='Check the numbers';return}
var yt=v[0]/v[3]+v[1]+v[2],yu=v[4]/v[7]+v[5]+v[6],df=Math.abs(yt-yu),tot=df*v[8];
$('yt').textContent=fm(yt)+' per year';$('yu').textContent=fm(yu)+' per year';
if(df<1){$('big').textContent='About even';$('dh').textContent='-'}else{$('big').textContent=(yt<yu?'Tank':'Tankless')+' costs '+fm(df)+' less per year';$('dh').textContent=fm(tot)+' over '+v[8]+' years'}
$('vd').textContent='This spreads each purchase price over its expected life and adds the yearly energy and upkeep you entered. It does not include financing, rebates, tax credits or price changes, so treat it as a rough comparison.'};
F.forEach(function(i){$(i).addEventListener('input',calc)});
d.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var v=b.dataset.p.split(',');F.forEach(function(id,j){$(id).value=v[j]});d.querySelectorAll('[data-p]').forEach(function(x){x.classList.remove('on')});b.classList.add('on');calc()}});calc()}
var cf=$('cf');if(cf){var m=$('msg'),ct=$('cnt');m.addEventListener('input',function(){ct.textContent=m.value.length+' / 800'});
var tp='Question about an article';d.querySelectorAll('.chips.tp button').forEach(function(b){b.onclick=function(){d.querySelectorAll('.chips.tp button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');tp=b.textContent}});
cf.addEventListener('submit',function(ev){ev.preventDefault();var ok=true,nm=$('nm').value.trim(),em=$('em').value.trim(),ms=m.value.trim();
var s=function(i,t){$(i).textContent=t;if(t)ok=false};
s('e1',nm.length<2?'Please enter your name.':'');s('e2',/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em)?'':'Please enter a valid email address.');s('e3',ms.length<10?'Please write at least 10 characters.':'');
if(ok){$('who').textContent=nm;$('tpc').textContent=tp;$('sent').classList.add('show');cf.reset();ct.textContent='0 / 800'}})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
