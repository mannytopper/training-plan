(()=>{const CID='2448782eb9a74f11831efbe0d9f20a2d',RED=location.origin+location.pathname.replace(/index\.html$/,''),SC='user-read-playback-state user-modify-playback-state user-read-currently-playing';
const $=id=>document.getElementById(id),LS=localStorage;
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function openSpotify(){try{window.open('spotify:','_blank')}catch(e){}}
async function login(){openSpotify();const v=b64(crypto.getRandomValues(new Uint8Array(48)));LS.setItem('sp_v',v);
const ch=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:CID,response_type:'code',redirect_uri:RED,scope:SC,code_challenge_method:'S256',code_challenge:ch})}
async function tok(body){const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:CID,...body})});
if(!r.ok)throw 0;const j=await r.json();LS.setItem('sp_at',j.access_token);LS.setItem('sp_exp',Date.now()+(j.expires_in-60)*1000);if(j.refresh_token)LS.setItem('sp_rt',j.refresh_token);}
async function access(){if(LS.sp_at&&Date.now()<+LS.sp_exp)return LS.sp_at;if(!LS.sp_rt)return null;
try{await tok({grant_type:'refresh_token',refresh_token:LS.sp_rt});return LS.sp_at}catch(e){['sp_at','sp_rt','sp_exp'].forEach(k=>LS.removeItem(k));return null}}
async function api(p,m='GET'){const t=await access();if(!t){ui(false);return null}
const r=await fetch('https://api.spotify.com/v1/me/player'+p,{method:m,headers:{Authorization:'Bearer '+t}});
if(r.status==401){LS.removeItem('sp_at');return null}if(r.status==204||r.status==202)return {};if(r.status==404)return {nodev:1};if(!r.ok)return {err:r.status};try{return await r.json()}catch(e){return {}}}
function ui(on){$('npOff').hidden=on;$('npOn').hidden=!on}
let playing=false;
async function refresh(){const s=await api('');if(!s)return;ui(true);
if(!s.item){$('npTitle').textContent='Nothing playing';$('npArtist').textContent='Open Spotify and start a song, then control it here';$('npArt').hidden=true;playing=false}
else{$('npTitle').textContent=s.item.name;$('npArtist').textContent=(s.item.artists||[]).map(a=>a.name).join(', ')||(s.item.show&&s.item.show.name)||'';
const im=(s.item.album||s.item).images;if(im&&im.length){$('npArt').src=im[im.length>1?1:0].url;$('npArt').hidden=false}playing=s.is_playing}
$('spPlay').textContent=playing?'⏸':'▶'}
async function act(p,m){const r=await api(p,m);if(r&&(r.nodev||r.err==404)){$('npTitle').textContent='Spotify is not open';$('npArtist').textContent='Tap Open Spotify, start a song, then come back';return}
setTimeout(refresh,600)}
$('spConnect').onclick=login;$('spOpen').onclick=openSpotify;$('spPlay').onclick=()=>act(playing?'/pause':'/play','PUT');$('spNext').onclick=()=>act('/next','POST');$('spPrev').onclick=()=>act('/previous','POST');
(async()=>{const q=new URLSearchParams(location.search);if(q.get('code')&&LS.sp_v){try{await tok({grant_type:'authorization_code',code:q.get('code'),redirect_uri:RED,code_verifier:LS.sp_v})}catch(e){}
LS.removeItem('sp_v');history.replaceState(null,'',RED)}else if(q.get('code')||q.get('error'))history.replaceState(null,'',RED);
if(await access()){ui(true);refresh()}else ui(false);
setInterval(()=>{if(!document.hidden&&LS.sp_rt)refresh()},5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&LS.sp_rt)refresh()})})();})();
