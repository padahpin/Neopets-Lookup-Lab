function memberKit(){
 const pages=['User Lookup','Pet Lookup','Petpage','Shop','Gallery','Badge'];
 const keys=['User-Lookup','Pet-Lookup','Petpage','Shop','Gallery','Badge'];
 const images=['User-Lookup','Pet-Lookup','Petpage','Shop','Gallery','Opal-Sky','Icons/Pin','Badge'];
 const imageLabels=['User Lookup frame','Pet Lookup banner','Petpage frame','Shop banner','Gallery banner','Opal Sky wallpaper','Star pin','Starstray badge'];
 const markers=['USERLOOKUP_URL','PETLOOKUP_URL','PETPAGE_URL','SHOP_URL','GALLERY_URL','OPALSKY_URL','ICONSPIN_URL','BADGE_URL'];
 const fields=[
  ['headline','bio','goal','pets'],['short'],['hello','place','food','game','story','trip','portrait'],['store','welcome'],['exhibit','note'],[]
 ];
 const text={
  headline:['Profile heading','About me',60],bio:['About me','Welcome to my lookup! I’m a Starstray of The CMDnest.',320],
  goal:['Current goal','Finish a page in my stamp album.',120],pets:['My Neopets','Use the Pet Lookup button to meet my featured pet.',160],
  short:['Pet introduction','You can find my favorites and my story on my Petpage.',400],
  hello:['About me','Welcome to my Petpage!',340],place:['Favorite place','Neopia Central',65],food:['Favorite snack','Cheese Omelette',65],game:['Favorite game','Meerca Chase II',65],
  story:['My story','My story starts in Neopia Central.',650],trip:['Little quirks','I always stop at the Money Tree on my way home.',500],portrait:['Optional square portrait URL','',400],
  store:['Shop heading','Welcome to my shop!',70],welcome:['Welcome note','Thanks for stopping by. You can search my current stock below.',390],
  exhibit:['Gallery heading','My collection',75],note:['Curator’s note','Welcome to my gallery. These are the items I’ve collected so far.',440]
 };
 const defaults=()=>({user:'',pet:'',...Object.fromEntries(Object.entries(text).map(([k,v])=>[k,v[1]]))});
 const needs=(i,art)=>i===5?['Badge']:art?[keys[i],'Opal-Sky',...(i===0||i===2?[]:['Icons/Pin'])]:[];
 const code=(i,d,a,art,width=240)=>{
  if(i===5)return '<img src="'+a.Badge+'" width="'+width+'" alt="Starstray of The CMDnest">';
  return art&&(i===0||i===2)?framed(i,d,a):flexible(i,d,a,art);
 };
 const goodUrl=s=>{
  if(typeof s!=='string'||s.length>400||!/^https:\/\/[^\s"'<>\\(){}?#&]+\/[^?#]*\.(?:png|gif|jpe?g|bmp)$/i.test(s)||/[\s"'<>\\(){}?#&]|\/(?:undefined|null|IMAGE_URL|YOURIMAGE)\./i.test(s))return false;
  try{const u=new URL(s);return !u.username&&!u.password&&u.hostname.includes('.')&&!u.port&&u.hostname!=='imgur.com'&&u.hostname!=='www.imgur.com'&&!u.hostname.endsWith('.invalid')}catch{return false}
 };
 const validName=s=>typeof s==='string'&&/^[a-z0-9_]{1,20}$/i.test(s);
 return {pages,keys,images,imageLabels,markers,fields,text,defaults,needs,code,goodUrl,validName};
}

