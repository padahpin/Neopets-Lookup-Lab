function flexible(i,d,a,illustrated) {
  const keys=['User-Lookup','Pet-Lookup','Petpage','Shop','Gallery'];
  if (!keys[i]) throw new RangeError('Choose a layout.');
  const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const field=k=>esc(String(d[k]??'').trim()).replace(/\r\n?|\n/g,'<br>');
  const id=(v,token)=>/^[a-zA-Z0-9_]+$/.test(String(v||'').trim())?v.trim():token;
  const user=id(d.user,'YOURUSERNAME'),pet=id(d.pet,'YOURPET');
  const pic=k=>a[k]||k.replace(/[^a-z]/gi,'').toUpperCase()+'_URL';
  const url=s=>{
    if (/["'<>\\()\u0000-\u001f]/.test(s)||/^(?!(?:https:\/\/|data:image\/(?:png|gif|webp|jpeg);base64,|file:\/\/))[a-z]+:/i.test(s)) throw new TypeError('Check the image address.');
    return s.replaceAll(' ','%20');
  };
  const paths=['userlookup.phtml?user='+user,'petlookup.phtml?pet='+pet,'~'+pet,'browseshop.phtml?owner='+user,'gallery/index.phtml?gu='+user].map(s=>'https://www.neopets.com/'+s);
  const labels=[i===1||i===2?'Owner':'My Profile',i===2?'My Lookup':'Pet Lookup','My PetPage','Shop','Gallery'];
  const colors=['#ff7ccb','#69f5ef','#ffe68b','#baffdf','#d2baff'];
  const title=['Starstray','My Neopet','Petpage','My Shop','My Gallery'][i];
  const header=i===1||i===2?pet:user;
  let css='body{background:#eadffd'+(illustrated?' url("'+url(pic('Opal-Sky'))+'") center top repeat':'')+'}\n';
  if(i===0||i===1)css+='#main{background-color:#f9f5ff}\n.content .contentModuleTable{border:3px solid #150f29;border-spacing:0;background:#ff7ccb}\n.content .contentModuleHeader,.content .contentModuleHeaderAlt{background:#69f5ef;color:#211339;text-align:center;font-weight:bold;font-size:14px;line-height:25px;border-bottom:2px solid #150f29}\n.content .contentModuleHeaderAlt{background:#ffe68b}\n.content .contentModuleContent{background:#fffafd;color:#301748}\n.content .contentModuleContent a,.content .contentModuleHeader a,.content .contentModuleHeaderAlt a{color:#60208c}\n';
  if(i===3)css+='#container__2020{background:none}\n.bsp-page{background:#faf6ff;color:#211239}\n.bsp-hero{background:#f2eaff}\n.bsp-search__field,.bsp-item{border:1px solid #b994df;background:#fff}\n.bsp-item:hover{background:#d8fffa}\n.bsp-item__price{color:#60208c}\n';
  if(i===4)css+='#main{background-color:#faf5ff}\n.content .itemimg{background:white;border:2px solid #bb91e8;padding:4px}\n.content .itemimg:hover{border-color:#16938f}\n.content td.tablestyle{background:#f5ecff;color:#311653}\n';
  css+='#ss{background:#32113f;color:#fff6dd;text-align:center;border:3px solid #100622;padding:9px 1%;font-family:Verdana,Arial,sans-serif;font-size:14px;line-height:21px}\n';
  if(!illustrated)css+='#ss .st{color:'+colors[i]+';font-size:24px;line-height:34px;font-weight:bold}\n';
  css+='#ss table{width:100%;table-layout:fixed;border-spacing:4px}\n#ss td{vertical-align:middle;background:#fffafd;border:2px solid #110822;border-top:4px solid '+colors[i]+';padding:12px 2%;color:#301748;font-size:14px;line-height:21px;text-align:center;font-family:Arial,sans-serif}\n#ss b{color:#652479;font-size:17px}\n#ss .snav td{border-top:2px solid #fff6f8;border-bottom:4px solid #140822;padding:6px 0;line-height:17px}\n#ss .snav a{font-weight:bold;font-size:13px;color:#200b2d!important;text-decoration:none}\n#ss .snav a:hover{text-decoration:underline}\n';
  const nav=labels.map((name,j)=>{
    if(i===j)return '';
    css+='#ss .snav .s'+j+'{background:'+colors[j]+'}\n';
    return '<td class="s'+j+'"><a href="'+paths[j]+'">'+name+'</a></td>';
  }).join('');
  const table=(row,cls='')=>'<table'+(cls?' class="'+cls+'"':'')+'><tr>'+row+'</tr></table>';
  const cell=(label,body)=>'<td>'+(label?'<b>'+label+'</b>'+(body?'<br>':''):'')+body+'</td>';
  const image=(src,w,alt)=>'<img src="'+esc(url(src))+'" width="'+w+'" border="0" alt="'+alt+'">';
  const sign=illustrated?image(pic(keys[i]),'100%',title+' · Starstray of The CMDnest'):'<div class="st">&#9733; '+title+' &#9733;</div>';
  const intro=(h,t)=>table((illustrated?'<td width="16%">'+image(pic('Icons/Pin'),'78%','')+'</td>':'')+cell(h,t));
  let content='';
  if (i===0) {
    content=intro(field('headline')||'About me',field('bio'))+table(cell('Current goal',field('goal'))+cell('My Neopets',field('pets')));
  } else if (i===1) {
    content=intro(pet,field('short'));
  } else if (i===2) {
    const photo=String(d.portrait||'').trim()||'https://pets.neopets.com/cpn/'+pet+'/1/5.png';
    const portrait='<td width="29%"><a href="'+paths[1]+'">'+image(photo,'100%',pet)+'</a></td>';
    content=table(portrait+cell('About '+pet,field('hello')))
      +table(cell('Favorite place',field('place'))+cell('Favorite snack',field('food'))+cell('Favorite game',field('game')))
      +table(cell('My story',field('story')))+intro('Little quirks',field('trip'));
  } else if (i===3) {
    content=intro(field('store')||'Welcome',field('welcome'));
  } else {
    content=intro(field('exhibit')||'My collection',field('note'));
  }
  return '<style>\n'+css+'</style>\n<div id="ss">'+sign+table(nav,'snav')+content+'<div>'+header+' &nbsp;&#9733;&nbsp; '+(i===1||i===2?'My owner, '+user+', is a Starstray of The CMDnest.':'Starstray of The CMDnest')+'</div></div>';
}

