// The page stores at most 1.5 MB per film. Serve those bytes to the native
// player and stream the requested remainder directly from GitHub Pages.
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.destination!=='video')return;
  const url=new URL(request.url);
  if(url.origin!==location.origin||url.search!=='?preview'||
     !/^\/assets\/tour\/(todo|shot)-(mobile|wide)\.mp4$/.test(url.pathname))return;
  url.search='';
  const range=request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/);
  if(!range)return;
  event.respondWith(fromStart(url.href,range).catch(async()=>{
    // Keep the response type consistent when a seek jumps beyond the prefix.
    const response=await fetch(request);
    return new Response(response.body,{status:response.status,headers:response.headers});
  }));
});

async function fromStart(src,range){
  const cache=await caches.open('fancy-film-starts-v1');
  const saved=await cache.match(src);
  if(!saved||Date.now()-Number(saved.headers.get('X-Saved'))>600000)throw new Error('Uncached');
  const total=Number(saved.headers.get('X-Total'));
  const start=Number(range[1]),end=range[2]?Math.min(+range[2],total-1):total-1;
  if(start>=Number(saved.headers.get('X-Length'))||end<start)throw new Error('Outside prefix');
  const prefix=await saved.blob();
  const first=prefix.slice(start,end+1);
  // Safari probes the first two bytes. Satisfy any such short range locally.
  const body=end<prefix.size?first:join(first,src,prefix.size,end,total,saved.headers.get('ETag'));
  return new Response(body,{status:206,headers:{
    'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
    'Content-Range':`bytes ${start}-${end}/${total}`
  }});
}

function join(first,src,offset,end,total,tag){
  const abort=new AbortController();
  let reader;
  return new ReadableStream({
    async start(controller){
      controller.enqueue(new Uint8Array(await first.arrayBuffer()));
      const headers={Range:`bytes=${offset}-${end}`};
      if(tag&&!tag.startsWith('W/'))headers['If-Range']=tag;
      const tail=await fetch(src,{headers,signal:abort.signal});
      if(tail.status!==206||tail.headers.get('Content-Range')!==`bytes ${offset}-${end}/${total}`||
         (tag&&tail.headers.get('ETag')!==tag)){
        await tail.body?.cancel();
        throw new Error('Video changed during playback');
      }
      reader=tail.body.getReader();
    },
    async pull(controller){
      const {done,value}=await reader.read();
      if(done)controller.close();
      else controller.enqueue(value);
    },
    cancel(){abort.abort()}
  });
}
