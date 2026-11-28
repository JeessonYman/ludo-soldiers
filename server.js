// LUDO SOLDIERS - servidor de salas. Sirve index.html y retransmite mensajes por WebSocket.
const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,rooms=new Map();
const srv=http.createServer((req,res)=>{
  fs.readFile(path.join(__dirname,'public','index.html'),(e,d)=>{res.writeHead(e?500:200,{'Content-Type':'text/html; charset=utf-8'});res.end(e?'Falta index.html':d)});
});
const wss=new WebSocketServer({server:srv});
const code=()=>{let c;do c=Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random()*24|0]).join('');while(rooms.has(c));return c};
const tx=(w,m)=>w&&w.readyState===1&&w.send(JSON.stringify(m));
wss.on('connection',ws=>{
  ws.on('message',raw=>{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(m.t==='create'){
      const n=Math.min(4,Math.max(2,+m.n||2)),c=code();
      rooms.set(c,{n,players:[ws],started:false});ws.room=c;ws.i=0;tx(ws,{t:'created',code:c,i:0});
    }else if(m.t==='join'){
      const r=rooms.get(String(m.code||'').toUpperCase());
      if(!r)return tx(ws,{t:'err',m:'No existe esa sala.'});
      if(r.started||r.players.length>=r.n)return tx(ws,{t:'err',m:'La sala está llena o ya empezó.'});
      const i=r.players.length;r.players.push(ws);ws.room=String(m.code).toUpperCase();ws.i=i;
      if(r.players.length===r.n)r.started=true;
      tx(ws,{t:'joined',i,code:ws.room});tx(r.players[0],{t:'peer',i,name:String(m.name||'Soldado').slice(0,18)});
    }else{
      const r=rooms.get(ws.room);if(!r)return;
      if(m.t==='act'&&ws.i>0)tx(r.players[0],{t:'act',i:ws.i,a:m.a});
      else if(m.t==='s'&&ws.i===0)r.players.forEach((p,k)=>k&&tx(p,{t:'s',S:m.S}));
    }
  });
  ws.on('close',()=>{
    const r=rooms.get(ws.room);if(!r)return;
    if(ws.i===0){r.players.forEach((p,k)=>k&&tx(p,{t:'err',m:'El anfitrión salió. La partida terminó.'}));rooms.delete(ws.room)}
    else{r.players[ws.i]=null;tx(r.players[0],{t:'left',i:ws.i})}
  });
});
srv.listen(PORT,()=>console.log('LUDO SOLDIERS en http://localhost:'+PORT));
