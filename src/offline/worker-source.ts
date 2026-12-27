/** Generated plain JavaScript shared by the real worker and its runtime tests. */
export function offlineWorkerSource(
  assets: Record<string, string>,
  version: string,
): string {
  return `
const VERSION=${JSON.stringify(version)};
const PREFIX='islamic-companion:'+encodeURIComponent(new URL(self.registration.scope).pathname)+':';
const CACHE=PREFIX+VERSION;
const ASSETS=${JSON.stringify(assets)};
const ENTRIES=Object.entries(ASSETS).map(([path,hash])=>[new URL(path,self.registration.scope).href,hash]);
const URLS=ENTRIES.map(([url])=>url);
let progress=null;
const progressPorts=new Set();
function publishProgress(phase,completed){
 progress={type:'OFFLINE_PROGRESS',version:1,release:VERSION,phase,completed,total:ENTRIES.length};
 for(const port of progressPorts){try{port.postMessage(progress);}catch{progressPorts.delete(port);port.close();}}
 if(phase==='ready'||phase==='failed'){for(const port of progressPorts)port.close();progressPorts.clear();}
}
self.addEventListener('message',event=>{
 if(event.data?.type==='APPLY_UPDATE'){self.skipWaiting();return;}
 if(event.data?.type!=='OFFLINE_PROGRESS'||!event.ports[0])return;
 const port=event.ports[0];
 event.waitUntil((async()=>{
  if(!progress&&event.data.preparing===true)publishProgress('checking',0);
  if(!progress||progress.phase==='ready'){
   // A worker may have been stopped since installation. Check the whole stored
   // release without opening a missing cache or downloading it again.
   let complete=false;
   if(await caches.has(CACHE)){const cache=await caches.open(CACHE);complete=(await Promise.all(URLS.map(url=>cache.match(url)))).every(Boolean);}
   if(!progress||progress.phase==='ready')publishProgress(complete?'ready':'failed',complete?ENTRIES.length:0);
  }
  try{port.postMessage(progress);}catch{port.close();return;}
  if(progress.phase==='ready'||progress.phase==='failed')port.close();
  else if(progressPorts.size<32)progressPorts.add(port);else port.close();
 })().catch(()=>port.close()));
});
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const controller=new AbortController();
 const deadline=setTimeout(()=>controller.abort(new Error('Offline setup timed out')),120000);
 let writing=false;
 publishProgress('checking',0);
 try{
  // Validate every response before opening or writing the release cache.
  const digest=async response=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('');
  // Files that did not change come from the release already on this device, so
  // an update is small. The page itself always comes from the new release.
  const earlier=await Promise.all((await caches.keys()).filter(name=>name.startsWith(PREFIX)&&name!==CACHE).reverse().map(name=>caches.open(name)));
  const page=new URL('index.html',self.registration.scope).href;
  const kept=async(url,expected)=>{
   if(url===page||url===self.registration.scope)return null;
   for(const store of earlier){const hit=await store.match(url);if(hit&&await digest(hit)===expected)return hit;}
   return null;
  };
  const verified=await Promise.all(ENTRIES.map(async([url,expected])=>{
   const own=await kept(url,expected).catch(()=>null);
   if(own){controller.signal.throwIfAborted();publishProgress('checking',progress.completed+1);return [url,own];}
   const response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',signal:controller.signal}));
   if(!response.ok||response.redirected)throw new Error('Offline asset unavailable');
   const hash=await digest(response);
   controller.signal.throwIfAborted();
   if(hash!==expected)throw new Error('Offline release content mismatch');
   publishProgress('checking',progress.completed+1);
   return [url,response];
  }));
  controller.signal.throwIfAborted();
  const cache=await caches.open(CACHE);writing=true;
  publishProgress('saving',0);
  // Sequential writes avoid a late sibling write racing with failure cleanup.
  for(const [url,response] of verified){controller.signal.throwIfAborted();await cache.put(url,response);controller.signal.throwIfAborted();publishProgress('saving',progress.completed+1);}
  publishProgress('ready',ENTRIES.length);
 }catch(error){
  controller.abort(error);
  if(writing)await caches.delete(CACHE);
  publishProgress('failed',0);
  throw error;
 }finally{clearTimeout(deadline);}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const previous=(await caches.keys()).filter(name=>name.startsWith(PREFIX)&&name!==CACHE);
 // Keep one verified predecessor for lazy imports in still-open older tabs.
 for(const name of previous.slice(0,-1))await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const audioPath=new URL('offline-audio/',scope).pathname;
 if(url.pathname.startsWith(audioPath)){
   event.respondWith((async()=>{
     if(!/^alafasy\\/\\d{3}\\.mp3$/.test(url.pathname.slice(audioPath.length)))
       return new Response('Unknown audio file',{status:404});
     const store=await caches.open('islamic-companion:personal-audio:'+encodeURIComponent(scope.pathname));
     const hit=await store.match(url.href);
     if(!hit)return new Response('Download this recording while online first',{status:404});
     const body=await hit.blob(),size=body.size;
     const range=request.headers.get('range');
     const headers={'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Cache-Control':'private, max-age=0'};
     if(!range)return new Response(body,{status:200,headers:{...headers,'Content-Length':String(size)}});
     const match=/^bytes=(\\d*)-(\\d*)$/.exec(range);
     if(!match)return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
     const start=match[1]?Number(match[1]):match[2]?Math.max(0,size-Number(match[2])):NaN;
     const end=match[1]?(match[2]?Math.min(size-1,Number(match[2])):size-1):size-1;
     if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)
       return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
     return new Response(body.slice(start,end+1),{status:206,headers:{...headers,'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)}});
   })());return;
 }
 /* A text notice or picture opened by itself is that file, not the app. */
 if(request.mode==='navigate'&&!/\\.(txt|png|svg|json|ics|apk)$/.test(url.pathname)){event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(new URL('index.html',scope).href))||fetch(request)));return;}
 if(URLS.some(value=>new URL(value).pathname===url.pathname)){event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request,{ignoreSearch:true}))||fetch(request)));return;}
 if(!url.pathname.startsWith(new URL('assets/',scope).pathname))return;
 event.respondWith((async()=>{for(const name of (await caches.keys()).filter(name=>name.startsWith(PREFIX)&&name!==CACHE).reverse()){const hit=await (await caches.open(name)).match(request,{ignoreSearch:true});if(hit)return hit;}return fetch(request);})());
});
`;
}
