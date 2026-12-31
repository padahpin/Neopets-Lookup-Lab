function framedPreview(i,snippet) {
  // The mock lives only in the local editor. It never supplies account data to an export.
  const base='<style>body{margin:0;text-align:center;font-family:Arial,sans-serif}#main{margin:auto}</style>';
  if(i===2){
    const holder='<div id="sspic" style="display:flex;align-items:center;justify-content:center;line-height:1.45;color:#683388;background:#f2e9ff;text-align:center;font-size:16px"><b>Pet portrait<br><small>Added on Neopets</small></b></div>';
    return base+snippet.replace(/<img id="sspic" src="https?:[^"]+"[^>]*>/,()=>holder);
  }
  if(i!==0)throw Error('Use framedPreview with User Lookup or Petpage.');
  const label='<style>.ssdemo{display:flex;align-items:center;justify-content:center;flex-direction:column;height:100%;width:100%;text-align:center;font:14px/1.55 Arial;color:#554266}.ssdemo strong{font-size:16px;color:#661e83}.ssdemo small{font-size:12px;color:#7b6687}.ssdemo i{font-style:normal;color:#993870}.sstop{font:bold 13px/38px Verdana;color:#29133a}#usercollections .ssdemo,#usershop .ssdemo,#ncmall .ssdemo,#userneohome .ssdemo{font-size:13px}#ncmall .ssdemo strong,#userneohome .ssdemo strong{font-size:13px}</style>';
  const module=(id,title,detail)=>'<div id="'+id+'"><div class="ssdemo"><strong>'+title+'</strong>'+detail+'</div></div>';
  return base+label+'<div id="main"><div id="content"><div class="sstop">User Lookup &nbsp; · &nbsp; Preview with sample labels</div><div class="content">'+snippet
    +module('userneopets','Your Neopets','Portraits, names and levels<small>This window scrolls as you add pets.</small>')
    +module('userinfo','Your profile','Shield, account details and links<small>Filled in by Neopets</small>')
    +module('usercollections','Your collections','Avatars, stamps and cards')
    +module('ncmall','NC albums','Wishlist')
    +module('usershop','Shop and gallery','Names, sizes and links')
    +module('userneohome','Neohome','If available')
    +module('usertrophies','Games played and awards','Trophy images and names<small>New rows scroll within this window.</small>')
    +'</div></div></div>';
}

