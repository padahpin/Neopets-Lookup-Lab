(()=>{
'use strict';
const K=memberKit(), $=id=>document.getElementById(id), set=(id,v)=>$(id).textContent=v;
const local=Object.fromEntries(Object.entries(ART).map(([k,v])=>[k,new URL(v,document.baseURI).href.replaceAll('(','%28').replaceAll(')','%29').replaceAll("'",'%27')]));
const tabs=['Aisha','Mirror','Journal','Coins','Chest','Icons/Pin'];
const destinations=['User Lookup · About Me','Pet Lookup · Pet Description','Petpage · Edit Neopet Homepage','Shop · Shop Description','Gallery · Gallery Description','Your existing lookup · About Me'];
const descriptions=[
 'Add your bio and goals. Neopets fills in your pets, profile, collections and trophies.',
 'Introduce your pet above the stats. The Petpage button takes visitors to their story.',
 'Choose three favorites and tell your pet’s story. The lookup button goes back to their stats.',
 'Add a welcome above the stock list. Set your shop name, keeper and greeting on Neopets.',
 'Give your collection a title and an introduction. Set your gallery keeper and categories on Neopets.',
 'Keep your current lookup and add the Starstray badge with one line of HTML.'];
const instructions=[
 'Preview your lookup and check the pet row, user details and trophies. Switch to Simple if the live sections do not line up.',
 'Choose the pet named above. Check their portrait, stats, Petpet and Send link.',
 'Back up the entire current homepage. Preview the portrait, buttons and all six writing areas.',
 'Keep your current keeper settings. Check search, item prices and Report shop in the preview.',
 'Check the main gallery and a category with items. Keep the gallery name and Report link visible.',
 'Insert just this one image tag where you want it, outside any style tags. Keep your existing code and check how much space you have left.'];
const imageName=k=>'0'+(1+K.images.indexOf(k))+'-'+ARTNAMES[k];
let data=K.defaults(),art={...HOSTED},idx=0,illustrated=true,actual=false,timer,sw=0,sh=0,rev=0;
const fresh=(tag,content)=>{const el=document.createElement(tag); if(content)el.textContent=content;return el};
const note=(s='')=>{$('notice').hidden=!s;set('notice',s)};
function save(name,href){
 const a=fresh('a');a.href=href;a.download=name;document.body.append(a);a.click();a.remove();
}
function saveText(name,s,type='text/plain'){
 const href=URL.createObjectURL(new Blob([s],{type:type+';charset=utf-8'}));save(name,href);setTimeout(()=>URL.revokeObjectURL(href),60000);
}
function pressed(b,yes){b.setAttribute('aria-pressed',String(yes))}
function zoom(){
 if(!sw||!sh)return;
 const scale=actual?1:Math.min(1,$('stage').clientWidth/sw);
 $('preview').style.transform='scale('+scale+')';
 $('dim').style.width=Math.floor(sw*scale)+'px';$('dim').style.height=Math.ceil(sh*scale)+'px';
 pressed($('fit'),!actual);pressed($('actual'),actual);
}
function navigate(i){idx=i;refresh();$('stage').scrollTo(0,0)}
function preview(d){
 const seq=++rev,fit=illustrated&&(idx===0||idx===2),badge=idx===5;
 const file=$('preview'), shell=$('stage');
 const intro=badge?'Badge only · '+$('badgeSize').value+' px':'Offline preview · '+(fit?'Fitted frame':illustrated?'Flexible banner':'Simple');
 set('mode',intro);
 set('info',badge?'The image is transparent. Only the badge goes on your page.':'Select a button in the preview to switch pages here. The copied links go to Neopets.');
 set('tip',badge?'Change the width to fit your lookup. The original PNG keeps its full resolution.':idx===2?'Your pet’s Neopets portrait or the optional image link replaces the sample portrait.':'Live content is labeled here. Check your own page in the Neopets preview before saving.');
 const spec={...d,portrait:'',user:d.user||'YOURUSERNAME',pet:d.pet||'YOURPET'};
 let html=K.code(idx,spec,local,illustrated,$('badgeSize').value);
 const width=badge?520:fit?(idx===0?996:930):[810,790,900,935,790][idx];
 if(badge)html='<style>body{margin:0;display:grid;place-items:center;height:272px;background:linear-gradient(145deg,#32133e,#54438b)}</style>'+html;
 else if(fit)html=framedPreview(idx,html);
 else{
   html=html.replace(/<img src="https:\/\/pets\.neopets\.com\/[^"]+"[^>]*>/,'<span class="portrait">Pet portrait<br>Added on Neopets</span>');
   const labels=['Neopets adds your pets, user info, collections and trophies here.','Neopets adds the portrait, stats and Petpet details here.','','Neopets adds search, items, prices and quantities here.','Neopets adds your categories and collection here.'];
   html='<style>body{margin:0;padding:26px;font:15px Arial}.example,.portrait{text-align:center;padding:34px 12px;color:#572777;background:#fffaff}.example{margin-top:15px;border:1px dashed #9e66ae}.portrait{display:block;background:#f2edff}</style>'+html+(labels[idx]?'<div class="example">'+labels[idx]+'</div>':'');
 }
 const paths=['userlookup.phtml','petlookup.phtml','~','browseshop.phtml','gallery/'];
 html=html.replace(/href="https:\/\/www\.neopets\.com\/([^"]+)"/g,(_,p)=>'href="#local" data-page="'+paths.findIndex(q=>p.startsWith(q))+'"');
 file.onload=()=>{
   if(seq!==rev)return;
   const doc=file.contentDocument;if(!doc)return;
   doc.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const n=Number(a.dataset.page);if(n>=0&&n<5)navigate(n)});
   doc.addEventListener('auxclick',e=>e.preventDefault());
   const top=shell.scrollTop;
   sw=width;file.width=width;file.height=1;sh=Math.max(165,doc.documentElement.scrollHeight);file.height=sh;zoom();shell.scrollTop=top;
 };
 file.srcdoc='<!doctype html><html lang="en"><meta charset="utf-8"><body>'+html+'</body></html>';
}
function update(fast=false,imagesOnly=false){
 if(!imagesOnly)clearTimeout(timer);
 const badge=idx===5, user=data.user.trim(),pet=data.pet.trim(), portrait=data.portrait.trim();
 const allowed=(s,bad)=>K.validName(s)&&s.toUpperCase()!==bad;
 const okUser=allowed(user,'YOURUSERNAME'),okPet=allowed(pet,'YOURPET');
 const d={...data,user:okUser?user:'',pet:okPet?pet:'',portrait:K.goodUrl(portrait)?portrait:''};
 const missing=K.needs(idx,illustrated).filter(k=>!K.goodUrl(art[k]));
 const warn=(id,flag)=>{if($(id))$(id).setAttribute('aria-invalid',String(flag))};
 warn('user',!!user&&!okUser);warn('pet',!!pet&&!okPet);warn('field-portrait',!!portrait&&!d.portrait);
 for(const k of K.needs(idx,illustrated))warn('link-'+k,!!art[k]&&missing.includes(k));
 const issues=[];
 if(!badge&&(!okUser||!okPet))issues.push(!user||!pet?'Enter your username and featured pet.':'Use the exact names, with letters, numbers or underscores.');
 if(idx===2&&portrait&&!d.portrait)issues.push('Use a direct HTTPS image address for the portrait or leave it blank.');
 if(missing.length)issues.push('Add '+missing.map(k=>K.imageLabels[K.images.indexOf(k)]).join(', ')+' under Image links & PNGs.');
 let snippet='';
 if(!issues.length){
  snippet=K.code(idx,d,art,illustrated,$('badgeSize').value);
  if(idx===0&&snippet.length>4440||idx===3&&snippet.length>3500)issues.push('Shorten your text or image links to leave room for Neopets formatting.');
 }
 $('snippet').value=issues.length?'':snippet;
 $('codeBox').hidden=!!issues.length;$('copy').disabled=$('txt').disabled=!!issues.length;
 set('count',snippet?snippet.length.toLocaleString('en-US')+' characters before Neopets formatting.':'');
 $('issue').className=issues.length?'warn':'';set('issue',issues.join(' ')||'Ready to copy.');
 if(!imagesOnly){if(fast)preview(d);else timer=setTimeout(()=>preview(d),180)}
}
function refresh(){
 const badge=idx===5,required=K.needs(idx,illustrated);
 [...$('tabs').children].forEach((el,i)=>pressed(el,i===idx));
 pressed($('art'),illustrated);pressed($('plain'),!illustrated);
 $('badgeOptions').hidden=!badge;for(const id of ['versions','who','contentBox'])$(id).hidden=badge;
 $('images').hidden=!required.length;$('images').open=required.some(k=>!K.goodUrl(art[k]));$('codeBox').open=false;
 set('title',K.pages[idx]);set('intro',descriptions[idx]);set('dest',destinations[idx]);set('where',instructions[idx]);
 set('eyebrow',badge?'REPRESENT THE NEST':('PAGE 0'+(idx+1)+'  /  05'));
 $('user').value=data.user;$('pet').value=data.pet;
 $('fields').replaceChildren();$('links').replaceChildren();
 for(const k of K.fields[idx]){
  const [title,,max]=K.text[k],label=fresh('label',title),input=fresh(max>100&&k!=='portrait'?'textarea':'input');
  input.maxLength=max;input.rows=max>430?5:3;input.value=data[k];input.id='field-'+k;
  if(k==='portrait'){input.placeholder='Leave blank for the Neopets image';input.spellcheck=false}
  input.oninput=()=>{data[k]=input.value;update()};label.append(input);$('fields').append(label);
 }
 for(const k of required){
  const row=fresh('div'),label=fresh('label',K.imageLabels[K.images.indexOf(k)]),input=fresh('input'),a=fresh('a','Save PNG');
  input.id='link-'+k;input.type='url';input.value=art[k]||'';input.spellcheck=false;input.placeholder='https://…/image.png';
  label.htmlFor=input.id;row.className='imagerow';a.download=imageName(k);a.href=local[k];
  input.oninput=()=>{art[k]=input.value.trim();update(false,true)};
  row.append(label,a);$('links').append(row,input);
 }
 $('defaults').hidden=!required.some(k=>HOSTED[k]);
 update(true);
}
$('logo').src=local['Icons/Pin'];
K.pages.forEach((name,i)=>{
 const b=fresh('button'),img=fresh('img');img.alt='';img.src=local[tabs[i]];b.append(img,name);b.onclick=()=>navigate(i);$('tabs').append(b);
});
for(const id of ['user','pet'])$(id).oninput=()=>{data[id]=$(id).value;update()};
$('art').onclick=()=>{illustrated=true;refresh()};$('plain').onclick=()=>{illustrated=false;refresh()};
$('defaults').onclick=()=>{for(const k of K.needs(idx,illustrated))if(HOSTED[k])art[k]=HOSTED[k];refresh()};
$('badgeSize').onchange=()=>update(true);
$('badgeFile').onclick=()=>save('Starstray-Badge.png',local.Badge);
$('fit').onclick=()=>{actual=false;zoom()};$('actual').onclick=()=>{actual=true;zoom()};
new ResizeObserver(zoom).observe($('stage'));
$('snippet').onclick=()=>$('snippet').select();
$('copy').onclick=async()=>{
 const s=$('snippet').value;if(!s)return;
 let copied=false;
 try{await navigator.clipboard.writeText(s);copied=true}catch{
  $('codeBox').open=true;$('snippet').focus();$('snippet').select();
  try{copied=document.execCommand('copy')}catch{}
 }
 if($('snippet').value===s)set('issue',copied?'Copied. Paste into '+destinations[idx]+'.':'Only the code is selected. Use your device’s Copy command.');
};
$('txt').onclick=()=>{if($('snippet').value)saveText('Starstray-'+K.keys[idx]+(idx!==5&&!illustrated?'-Simple':'')+'.txt',$('snippet').value)};
$('save').onclick=()=>saveText('Starstray-'+(K.validName(data.pet)?data.pet:'Draft')+'.json',JSON.stringify({version:2,data,art,idx,sel:illustrated?'art':'plain',width:$('badgeSize').value},null,2),'application/json');
$('open').onclick=()=>$('import').click();
$('import').onchange=async()=>{
 const input=$('import'),f=input.files[0];input.value='';if(!f)return;
 try{
  if(f.size>100000)throw Error();
  const v=JSON.parse(await f.text()),next=K.defaults(),links={...HOSTED};
  if(![1,2].includes(v.version)||!v.data||typeof v.data.user!=='string'||typeof v.data.pet!=='string'||!Number.isInteger(v.idx)||v.idx<0||v.idx>5||!['art','plain'].includes(v.sel))throw Error();
  for(const k of Object.keys(next)){
   const s=v.data[k];if(s==null)continue;
   if(typeof s!=='string'||s.length>(K.text[k]?.[2]||20))throw Error();next[k]=s;
  }
  for(const k of K.images){
   if(v.version===1&&(k==='User-Lookup'||k==='Petpage'))continue;
   const s=v.art?.[k];if(s==null||s==='')continue;
   if(typeof s!=='string'||s.length>400)throw Error();links[k]=s;
  }
  data=next;art=links;illustrated=v.sel==='art';$('badgeSize').value=['150','240','340'].includes(v.width)?v.width:'240';navigate(v.idx);
  note(v.version===1?'Older draft opened. I used the current User Lookup and Petpage frames. Check your image links.':'Draft opened. Your changes stay on this device.');
 }catch{note('Choose a Starstray Studio draft saved as JSON. Your current edits are still here.')}
};
navigate(0);
})();
