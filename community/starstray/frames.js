function framed(i,d,a) {
  if(i!==0&&i!==2) throw Error('Only the User Lookup and Petpage have fitted exports.');
  const isPet=i===2;
  const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const line=k=>esc(String(d[k]??'').trim()).replace(/\r\n?|\n/g,'<br>');
  const has=k=>String(d[k]??'').trim().length;
  const item=(title,key)=>has(key)?'<p><b>'+title+'</b><br>'+line(key)+'</p>':'';
  const img=s=>{
    if(!s||/[\s<>\\(){}"']/.test(s)||(/^[a-z][a-z0-9+.-]*:/i.test(s)&&!/^(https:|file:|blob:|data:image\/(?:png|gif|jpe?g|webp);base64,)/i.test(s)))throw Error('Check the image address.');
    return esc(s);
  };
  const dest='https://www.neopets.com/',who=encodeURIComponent(d.user||'YOURUSERNAME'),pet=encodeURIComponent(d.pet||'YOURPET');
  const paths=['userlookup.phtml?user='+who,'petlookup.phtml?pet='+pet,'~'+pet,'browseshop.phtml?owner='+who,'gallery/index.phtml?gu='+who];
  const names=['Owner',isPet?'My Lookup':'Pet Lookup','My PetPage','Shop','Gallery'];
  const nav='<div id="ssn">'+paths.map((s,j)=>i===j?'':'<a href="'+dest+s+'" title="'+names[j]+'">&nbsp;</a>').join('')+'</div>';
  const frame='<img id="ssf" src="'+img(a[isPet?'Petpage':'User-Lookup'])+'" width="930" height="'+(isPet?1416:1519)+'" alt="'+(isPet?'Petpage':'Starstray')+' of The CMDnest">';
  const base='body{background:#eee3ff url('+img(a['Opal-Sky'])+') center top repeat}#ssf{position:absolute;width:930px;border:0;'+(isPet?'left:0;top:0':'left:33px;top:46px')+'}#ssn{position:absolute;z-index:3;white-space:nowrap;'+(isPet?'left:27px;top:269px':'left:60px;top:315px')+'}#ssn a{display:inline-block;width:219px;height:42px;text-decoration:none}';
  if(isPet){
    const portrait=img(String(d.portrait||'').trim()||'https://pets.neopets.com/cpn/'+pet+'/1/5.png');
    const css='#ss{position:relative;width:930px;height:1416px;margin:auto;text-align:left;color:#2c1548;font-size:17px;line-height:23px;font-family:Arial,sans-serif}#ss b{color:#751589;font-size:20px}#ss .sw{position:absolute;overflow:auto;word-wrap:break-word}#ss .sv{top:767px;width:232px;height:89px;text-align:center;font-weight:bold;color:#541667}#ss #sspic{position:absolute;left:64px;top:405px;width:238px;height:238px;border:0}#ssone{top:405px;left:375px;width:501px;height:238px}#sstwo,#ssthree{left:54px;width:822px}#sstwo{top:980px;height:112px}#ssthree{top:1216px;height:104px}#sspl{left:54px}#sssn{left:349px}#ssgm{left:644px}';
    const win=(id,value,small=false)=>'<div class="sw'+(small?' sv':'')+'" id="ss'+id+'">'+value+'</div>';
    return '<style>\n'+base+'\n'+css+'\n</style>\n<div id="ss">'+frame+nav+'<img id="sspic" src="'+portrait+'" alt="'+esc(d.pet||'YOURPET')+'">'+win('one','<b>'+esc(d.pet||'YOURPET')+'</b><br>'+line('hello'))+win('pl',line('place'),true)+win('sn',line('food'),true)+win('gm',line('game'),true)+win('two',line('story'))+win('three',line('trip'))+'</div>';
  }
  const css='#main,#content{width:996px;background:none}#content{position:relative;height:1575px}#content table,#content td{padding:0;border:0;background:none}#content .contentModuleHeader,#content .contentModuleHeaderAlt,.bx-controls,#bxlist .bx-clone,#bxlist br,#ncmall br{display:none}#content .contentModule img{height:auto}\n'
    +'#ssa,#userneopets,#content #userinfo,#usercollections,#ncmall,#usershop,#userneohome,#usertrophies{position:absolute;overflow:auto;z-index:2;color:#2c1548}#ssa{left:87px;top:745px;width:420px;height:213px;font-family:Arial;font-size:15px;line-height:20px;text-align:left;word-wrap:break-word}#ssa b{color:#751589}#ssa p{margin:6px 0}\n'
    +'#userneopets,#usertrophies{left:87px;width:822px}#userneopets{top:451px;height:170px!important}.bx-viewport{width:822px!important;height:auto!important;overflow:visible!important}#bxwrap .bx-wrapper{border:0;margin:0}.content ul{padding:0;margin:0}#bxlist{left:0!important;transform:none!important;white-space:nowrap;text-align:center;display:table;width:822px!important}#bxlist li,#usercollections li,.trophy_cell{display:inline-block;vertical-align:top;text-align:center}#bxlist li{float:none!important;width:195px!important;margin:0!important;white-space:normal}#bxlist a{display:block;height:100px;overflow:hidden}#bxlist img{width:140px;margin:-20px auto 0}#bxlist center br,#ncmall a br{display:inline}#bxlist center,#content .contentModule td{font-size:11px;line-height:13px}\n'
    +'#content #userinfo{top:745px;left:571px;width:338px;height:213px!important}#userinfo img{width:64px}#userinfo a img{width:25px}#usercollections,#ncmall,#usershop,#userneohome{top:1082px;height:121px!important}#usercollections{left:87px;width:260px}#usercollections ul{display:block}#usercollections li{width:111px}#usercollections img{height:27px!important;width:auto}#ncmall{left:351px;width:115px!important}#ncmall a{display:block}#ncmall img{width:18px}#usershop{left:530px;width:235px}#usershop img{width:44px}#userneohome{left:770px;width:139px!important}#userneohome img{width:72px}\n'
    +'#usertrophies{top:1327px;height:142px!important}#usertrophies table,#usertrophies td{height:auto!important;text-align:center}#usertrophies img{width:45px}.trophy_cell{width:112px}';
  const text=(has('headline')?'<b>'+line('headline')+'</b><br>':'')+line('bio')+item('Current goal','goal')+item('My Neopets','pets');
  return '<style>\n'+base+'\n'+css+'\n</style>\n'+frame+nav+'<div id="ssa">'+text+'</div>';
}

