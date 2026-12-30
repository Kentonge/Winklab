const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webm':'video/webm'};
http.createServer((q,s)=>{
  let f=path.join(__dirname,q.url==='/'?'index.html':q.url.split('?')[0]);
  fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end('404')}
    s.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});s.end(d)});
}).listen(process.env.PORT||8080,'0.0.0.0');
