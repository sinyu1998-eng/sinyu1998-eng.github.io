
/* AI STEAM · 付费后使用：Ed25519 授权码本地验签（无需服务端，不可伪造） */
(function(){
  var root = document.documentElement;
  var item = document.body.getAttribute('data-item');
  var PUB = '/ai-steam/access/pubkey.json';
  var KEY = 'aisteam_access_v1';
  var b64u = function(s){ s=s.replace(/-/g,'+').replace(/_/g,'/'); while(s.length%4)s+='='; return s; };
  var dec = function(s){ var b=atob(b64u(s)); var a=new Uint8Array(b.length); for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i); return a; };
  function track(e,x){ try{ if(window.CPK) window.CPK.track(e, Object.assign({item:item},x||{})); }catch(err){} }
  function showUnlocked(){
    root.classList.add('unlocked');
    var st=document.getElementById('state'); if(st){st.textContent='已解锁 · 可直接使用';st.className='ok';}
    track('unlock_success');
  }
  function fail(msg){ var el=document.getElementById('msg'); if(el){el.textContent=msg;el.className='warn';} track('unlock_failed',{reason:msg}); }
  async function verify(code){
    var parts = code.trim().split('.');
    if(parts.length!==3 || parts[0]!=='STEAM1') return fail('格式不对：应为 STEAM1.xxx.xxx');
    var payloadRaw = dec(parts[1]);
    var payload;
    try{ payload = JSON.parse(new TextDecoder().decode(payloadRaw)); }catch(e){ return fail('授权码内容无法解析'); }
    if(payload.item !== item) return fail('这条授权码是给 '+payload.item+' 的，不是 '+item);
    if(payload.exp && new Date(payload.exp+'T23:59:59Z') < new Date()) return fail('授权码已过期（'+payload.exp+'）');
    var pub;
    try{ pub = await (await fetch(PUB)).json(); }catch(e){ return fail('公钥读取失败，请检查网络后重试'); }
    var key = await crypto.subtle.importKey('raw', dec(pub.x), {name:'Ed25519'}, false, ['verify']);
    var ok = await crypto.subtle.verify('Ed25519', key, dec(parts[2]), payloadRaw);
    if(!ok) return fail('验签失败：授权码不是签发方签发的');
    try{ var m=JSON.parse(localStorage.getItem(KEY)||'{}'); m[item]=code.trim(); localStorage.setItem(KEY,JSON.stringify(m)); }catch(e){}
    showUnlocked();
  }
  document.addEventListener('DOMContentLoaded', function(){
    track('item_view');
    try{ var m=JSON.parse(localStorage.getItem(KEY)||'{}'); if(m[item]) verify(m[item]); }catch(e){}
    var go=document.getElementById('go');
    if(go) go.addEventListener('click', function(){ var v=document.getElementById('code').value; if(!v.trim())return fail('请先粘贴授权码'); verify(v); });
    var req=document.getElementById('request');
    if(req) req.addEventListener('click', function(){
      track('pay_intent');
      try{ if(window.CPK && window.CPK.open) window.CPK.open('pay'); }catch(e){}
    });
  });
})();
