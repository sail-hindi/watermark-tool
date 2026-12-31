// Writes a long video to the phone's own storage, for browsers (older Safari) that allow it only from a worker.
let h;
onmessage=async e=>{const m=e.data;try{
  if(m.name){const d=await navigator.storage.getDirectory();h=await(await d.getFileHandle(m.name)).createSyncAccessHandle()}
  else if(m.end){await h.flush();await h.close()}
  else if(h.write(m.b,{at:m.p})<m.b.byteLength)throw{name:'QuotaExceededError'};
  postMessage(0)}catch(x){postMessage(x.name||'Error')}};
