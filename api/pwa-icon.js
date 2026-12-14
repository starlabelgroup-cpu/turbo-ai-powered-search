// PWA icon: generates branded PNG (192/512) at runtime — no binary assets in repo.
const zlib=require('zlib');
const BG='#0a0f1e',ACC='#e5161a',TXT='TA';
function hex(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];}
const FONT={'A':[14,17,17,31,17,17,17],'S':[15,16,16,14,1,1,30],'L':[16,16,16,16,16,16,31],'F':[31,16,16,30,16,16,16],'+':[0,4,4,31,4,4,0],'E':[31,16,16,30,16,16,31],'T':[31,4,4,4,4,4,4],'B':[30,17,17,30,17,17,30],'C':[14,17,16,16,16,17,14],'D':[30,17,17,17,17,17,30],'H':[17,17,17,31,17,17,17],'I':[14,4,4,4,4,4,14],'K':[17,18,20,24,20,18,17],'M':[17,27,21,21,17,17,17],'N':[17,25,21,19,17,17,17],'O':[14,17,17,17,17,17,14],'P':[30,17,17,30,16,16,16],'R':[30,17,17,30,20,18,17],'U':[17,17,17,17,17,17,14],'V':[17,17,17,17,17,10,4],'W':[17,17,17,21,21,27,17],'Y':[17,17,10,4,4,4,4],'2':[14,17,1,6,8,16,31],'3':[31,2,4,2,1,17,14],'6':[6,8,16,30,17,17,14],'0':[14,17,19,21,25,17,14]};
function crc32(buf){let t=crc32.t;if(!t){t=crc32.t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}}let c=0xFFFFFFFF;for(const b of buf)c=t[(c^b)&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0;}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(td));return Buffer.concat([len,td,crc]);}
function png(size){const bg=hex(BG),acc=hex(ACC);const raw=Buffer.alloc(size*(size*4+1));
 const chars=TXT.split('');const cw=5,ch=7,gap=1,units=chars.length*cw+(chars.length-1)*gap;
 const scale=Math.floor(size*0.62/Math.max(units,ch));const tw=units*scale,th=ch*scale;
 const ox=Math.floor((size-tw)/2),oy=Math.floor((size-th)/2);const ring=Math.max(6,Math.floor(size*0.035)),inset=Math.floor(size*0.07);
 for(let y=0;y<size;y++){const row=y*(size*4+1);raw[row]=0;
  for(let x=0;x<size;x++){let c=bg;
   if((x>=inset&&x<size-inset&&(y>=inset&&y<inset+ring||y>=size-inset-ring&&y<size-inset))||(y>=inset&&y<size-inset&&(x>=inset&&x<inset+ring||x>=size-inset-ring&&x<size-inset)))c=acc;
   const gx=Math.floor((x-ox)/scale),gy=Math.floor((y-oy)/scale);
   if(x>=ox&&y>=oy&&gy>=0&&gy<ch){const ci=Math.floor(gx/(cw+gap)),lx=gx%(cw+gap);
     if(ci<chars.length&&lx<cw&&FONT[chars[ci]]&&(FONT[chars[ci]][gy]>>(cw-1-lx)&1))c=[255,255,255];}
   const o=row+1+x*4;raw[o]=c[0];raw[o+1]=c[1];raw[o+2]=c[2];raw[o+3]=255;}}
 const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
const cache={};
function handler(req,res){const u=new URL(req.url,'http://x');let size=parseInt(u.searchParams.get('size')||'512',10);
 if(![192,512].includes(size))size=512;
 if(!cache[size])cache[size]=png(size);
 res.setHeader('Content-Type','image/png');res.setHeader('Cache-Control','public,max-age=86400');
 res.statusCode=200;res.end(cache[size]);}
module.exports=handler;
