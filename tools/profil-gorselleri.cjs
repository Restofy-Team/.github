const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const asset=(name)=>fs.readFileSync(path.join(root,'assets',name));
const signature=asset('brand/imza.png').toString('base64');
const room=asset('brand/salon.jpg').toString('base64');
const marks=asset('technology/marks.svg').toString().match(/<defs>([\s\S]+)<\/defs>/)[1];
const ink='#101E27',paper='#F7F4ED',orange='#FF8126',muted='#ADC2C5',teal='#92CDBB',line='#385058';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
function rect(x,y,w,h,fill,r=0,stroke='none'){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;}
function textAt(x,y,s,size=16,color=ink,weight=450,extra=''){return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" ${extra}>${escape(s)}</text>`;}
function rule(d,color=line,width=1,extra=''){return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`;}
function group(x,y,body){return `<g transform="translate(${x} ${y})">${body}</g>`;}
const icons={
 qr:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h4v4h-7z',
 menu:'M3 5q5-2 9 1 5-3 9-1v14q-5-2-9 1-5-3-9-1z M12 6v14',
 order:'M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h6',
 kitchen:'M4 12h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z M2 12h20 M7 8q-2-2 0-4m5 4q-2-2 0-5m5 5q-2-2 0-4',
 waiter:'M2 16h20 M4 14a8 8 0 0 1 16 0z M12 6V4 M4 20h12l4-2',
 payment:'M3 5h18v14H3z M3 9h18 M6 15h5',
 admin:'M3 3v17h19 M7 16v-4m5 4V8m5 8V5',
 notify:'M4 16h16l-2-4V9a6 6 0 0 0-12 0v3z M9 19q3 4 6 0',
 rating:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 mail:'M2 5h20v14H2z M3 6l9 7 9-7',
 timer:'M9 2h6m-3 0v3 M19 5l2 2 M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0z M12 9v5l4 2',
 auth:'M12 2l8 4v6q0 6-8 10-8-4-8-10V6z M8.5 12l2.5 2.5 4.5-5',
 gateway:'M2 12h7m0 0 6-7h6M9 12h12m-12 0 6 7h6',
 connect:'M8 7l7 9 M6 10a4 4 0 1 1 0-8 4 4 0 1 1 0 8z M18 22a4 4 0 1 1 0-8 4 4 0 1 1 0 8z',
 check:'m4 12 5 5L20 6'};
function icon(key,x,y,size,color=ink){return group(x,y,`<g transform="scale(${size/24})">${rule(icons[key],color,1.65,'stroke-linecap="round" stroke-linejoin="round"')}</g>`);}
function bitmap(data,type,x,y,w,h,extra=''){return `<image x="${x}" y="${y}" width="${w}" height="${h}" href="data:image/${type};base64,${data}" ${extra}/>`;}
const style=`@media(prefers-reduced-motion:no-preference){
.brand{animation:brand 8s ease-in-out infinite}.scan{animation:scan 8s ease-in-out infinite}
.beat{animation:beat 8s ease-out infinite;animation-delay:var(--d)}
.packet{animation:packet 6s linear infinite;animation-delay:var(--d)}
.assemble{animation:assemble 7s ease-in-out infinite;animation-delay:var(--d)}
.trace{animation:trace 8s ease-in-out infinite}.stamp{animation:stamp 8s ease-in-out infinite}
.progress{animation:progress 8s ease-in-out infinite;animation-delay:var(--d);transform-box:fill-box;transform-origin:left center}
}
@keyframes brand{0%{opacity:.78}12%,100%{opacity:1}}
@keyframes scan{0%,7%{opacity:0;transform:translateY(0)}10%{opacity:1}22%{opacity:1;transform:translateY(24px)}25%,100%{opacity:0}}
@keyframes beat{0%,19%,100%{opacity:.12}5%,12%{opacity:1}}
@keyframes packet{0%,75%,100%{stroke-dashoffset:105;opacity:0}10%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}
@keyframes assemble{0%,100%{transform:translate(var(--dx),var(--dy));opacity:.65}25%,84%{transform:translate(0,0);opacity:1}}
@keyframes trace{0%,12%{stroke-dashoffset:100}79%,100%{stroke-dashoffset:0}}
@keyframes progress{0%{transform:scaleX(.12)}17%,82%{transform:scaleX(1)}100%{transform:scaleX(.12)}}
@keyframes stamp{0%,65%{opacity:.15}78%,96%{opacity:1}100%{opacity:.15}}`;
function save(name,w,h,title,content,animated=true){
const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title" font-family="Segoe UI, Arial, sans-serif">
<title id="title">${escape(title)}</title>
${animated?`<style>${style}</style>`:''}
${content}
</svg>\n`;
fs.writeFileSync(path.join(root,'assets',name),svg);
}
function hero(m){
const w=m?400:920,h=m?485:442, photoX=m?226:540, photoH=m?163:318;
let art=rect(0,0,w,h,ink)+bitmap(room,'jpeg',photoX,0,w-photoX,photoH,'preserveAspectRatio="xMidYMid slice"');
art+=`<g class="brand">${bitmap(signature,'png',m?20:34,m?51:29,m?185:235,m?55:70)}</g>`;
const top=m?211:157;
for(const [i,t] of ['Masadan mutfağa,','her şey tek','platformda.'].entries()){
art+=textAt(m?22:37,top+i*(m?39:58),t,m?39:56,i===2?orange:paper,480,'font-family="Georgia, serif"'+(i===2?' font-style="italic"':''));
}
const labels=['QR tara','Sipariş','Mutfak','Servis','Ödeme'];
const keys=['qr','order','kitchen','waiter','payment'];
const base=m?359:349, start=m?42:88,step=(w-2*start)/4;
art+=rule(`M0 ${base-31}H${w}`,line)+rule(`M${start} ${base+6}h${4*step}`,line,2)+rule(`M${start} ${base+6}h${4*step}`,orange,2,'class="trace" pathLength="100" stroke-dasharray="100"');
labels.forEach((t,i)=>{let x=start+i*step;art+=rect(x-22,base-16,44,44,ink,12,line)+`<rect class="beat" style="--d:${1+i*1.12}s" x="${x-22}" y="${base-16}" width="44" height="44" rx="12" fill="none" stroke="${orange}" stroke-width="3" opacity=".25"/>`+icon(keys[i],x-12,base-6,24,paper)+textAt(x,base+51,t,m?14:16,paper,580,'text-anchor="middle"');});
art+=rule(`M${start-14} ${base-7}h28`,orange,2,'class="scan" opacity="0"');
art+=textAt(m?21:34,h-12,'Türkiye’de geliştirilen restoran teknolojileri',m?13:14,muted)+`<g class="stamp">${icon('check',w-37,h-30,20,teal)}</g>`;
return [w,h,'Masadan mutfağa, her şey tek platformda.',art];
}
const services=[
 ['Masa ve sipariş',[['qr','QR Service','Masa ve oturum'],['menu','Menu Service','Menü ve ürünler'],['order','Order Service','Sepet ve sipariş']]],
 ['Mutfak ve salon',[['kitchen','Kitchen Service','Hazırlık sırası'],['waiter','Waiter Service','Masa ve servis'],['payment','Payment Service','Ödeme süreçleri']]],
 ['Yönetim ve iletişim',[['admin','Admin Service','Yönetim ve rapor'],['rating','Rating Service','Değerlendirme'],['notify','Notification Service','Bildirimler']]],
 ['Kimlik ve erişim',[['auth','Auth Service','Kimlik ve yetki'],['mail','Mail Service','E-posta'],['timer','Timer Service','Wi-Fi süresi · plan']]]];
function ecosystem(m){
const w=m?400:920,pad=m?12:25,gap=m?10:20,cw=(w-2*pad-gap)/2,ph=m?196:196,mid=ph+75,h=mid+ph+79;
let art=rect(0,0,w,h,ink,16);
const hubW=m?170:248;
services.forEach(([title,items],i)=>{const col=i%2, lower=i>=2,x=pad+col*(cw+gap),y=lower?mid+52:22;
const edge=x+cw/2,target=lower?y:y+ph;
const d=`M${w/2} ${mid}H${edge}V${target}`;art+=rule(d,line,2)+rule(d,orange,3,`class="packet" pathLength="100" stroke-dasharray="5 100" style="--d:${[0,1.45,3.7,4.6][i]}s"`);
art+=rect(x,y,cw,ph,'#192C35',10,line)+textAt(x+12,y+29,title,m?17:22,paper,660)+rule(`M${x+12} ${y+41}h${cw-24}`,line);
items.forEach(([key,name,desc],j)=>{const sy=y+55+j*47;art+=icon(key,x+12,sy+4,m?20:24,i===0||i===1?orange:teal)+textAt(x+(m?40:50),sy+12,name,m?14:18,paper,600)+textAt(x+(m?40:50),sy+29,desc,m?13:15,muted);if(['order','kitchen','waiter'].includes(key))art+=`<circle class="beat" style="--d:${{order:2,kitchen:3.4,waiter:4.6}[key]}s" cx="${x+cw-11}" cy="${sy+7}" r="3" fill="${orange}"/>`;});
});
art+=rect((w-hubW)/2,mid-33,hubW,66,orange,12)+icon('gateway',(w-hubW)/2+12,mid-12,24)+textAt((w-hubW)/2+44,mid-4,'Restofy',m?19:22,ink,750)+textAt((w-hubW)/2+44,mid+17,'API Gateway',16,ink,550);
return [w,h,'Restofy API Gateway ve sorumluluklarına göre gruplandırılmış on iki servis',art];
}
const families=[
 ['qr','QR & Menü','Masayı menüye bağlar.'],['order','Sipariş','Sepet ve ürün seçimi.'],['kitchen','Mutfak','Hazırlık, ürün ve fire.'],['waiter','Servis','Çağrı ve teslim takibi.'],['payment','Ödeme','Masa hesabı ve kapanış.'],['admin','Yönetim','Rapor ve değerlendirme.'],['connect','Connect','Kimlik, bildirim, e-posta.']];
function modules(m){
const w=m?400:920,cols=m?2:4,pad=m?12:21,gap=8,cw=(w-pad*2-(cols-1)*gap)/cols,rh=m?112:125;
let art='',rows=Math.ceil(8/cols);
families.forEach(([key,name,desc],i)=>{const x=pad+i%cols*(cw+gap),y=pad+Math.floor(i/cols)*(rh+gap);
art+=group(x,y,`<g class="assemble" style="--dx:${i%2?3:-3}px;--dy:${i<cols?-5:5}px;--d:${i*.11}s">${rect(0,0,cw,rh,i===0?'#FFB77B':'#FCFBF7',8,'#C8C7BC')}${icon(key,13,12,30)}${textAt(13,rh-32,name,22,ink,650)}${textAt(13,rh-11,desc,m?13:14,'#394E53')}</g>`);});
const x=pad+(7%cols)*(cw+gap),y=pad+Math.floor(7/cols)*(rh+gap);
art+=group(x,y,rect(0,0,cw,rh,ink,8)+bitmap(signature,'png',12,19,cw-24,44)+textAt(13,rh-15,'Modüler platform',16,paper,550));
const bottom=2*pad+rows*rh+(rows-1)*gap;
const h=bottom+(m?160:102);
function scenario(x,y,label,keys){
  let row=textAt(0,0,label,16,ink,650);
  keys.forEach((key,index)=>{
    const left=index*42;
    if(index)row+=rule(`M${left-14} 27h16`,'#768C88',2);
    row+=rect(left,11,31,31,'#FFFDF8',6,'#B9C6BD')+icon(key,left+5,16,21);
  });
  return group(x,y,row);
}
art+=rule(`M${pad} ${bottom}H${w-pad}`,'#B9C3B9');
art+=scenario(pad,bottom+25,'Menüsünü dijitalleştiren kafe',['qr']);
art+=scenario(m?pad:w/2,bottom+(m?102:25),'Masaya servis veren restoran',['qr','order','kitchen','waiter','payment']);
return [w,h,'Yedi ürün ailesi ve iki örnek restoran senaryosu',rect(0,0,w,h,'#E7E6DE',12)+art];
}
function experience(m){
const w=m?400:920,cols=m?2:4,cw=w/cols,rh=206;let art=rect(0,0,w,m?412:206,'#E8EFEB',12);
const names=['Masaya oturunca','Hazırlık sırasında','Servis ve hesap','Günün sonunda'];
const caps=['QR, menü ve sepet','Mutfak ekranı','Garson ekranı','Yönetim paneli'];
for(let i=0;i<4;i++){const x=i%cols*cw,y=Math.floor(i/cols)*rh;
let v=rule(`M0 0V${rh}`, '#BCCDC8')+textAt(14,30,names[i],m?17:19,ink,650);
const mx=cw/2;
if(i===0){v+=rule(`M12 129h${cw-24}`, '#8B9990',3)+group(18,91,rule('M0 31 9 0h24l6 31z',ink,2)+icon('qr',10,6,20));}
const sw=i%2===0?57:114,sh=i%2===0?85:70,sx=mx-sw/2,sy=48;
v+=rect(sx+3,sy+6,sw,sh,'#B7C8BE',9)+rect(sx,sy,sw,sh,ink,8)+rect(sx+4,sy+5,sw-8,sh-13,paper,5);
if(i===0)v+=rect(sx+10,sy+13,sw-20,18,'#FFD4AC',3)+icon('menu',mx-8,sy+15,16)+rule(`M${sx+12} ${sy+42}h29m-29 8h20`,'#576F6D',2)+`<g class="progress" style="--d:0s">${rect(sx+10,sy+59,sw-20,9,orange,3)}</g>`;
if(i===1){for(let j=0;j<3;j++)v+=rect(sx+10+j*32,sy+14,27,35,['#F7C99D','#D4E4DE','#EFE1BC'][j],3)+rule(`M${sx+14+j*32} ${sy+23}h17m-17 6h11`,ink,1.7);v+=rule(`M${mx} 119v9m-17 0h34`,ink,3);}
if(i===2)v+=icon('waiter',mx-12,sy+11,24)+rule(`M${sx+11} ${sy+42}h34`,line)+icon('payment',mx-12,sy+49,24);
if(i===3){for(let j=0;j<5;j++){const bh=[13,26,18,33,39][j];v+=rect(sx+12+j*18,sy+53-bh,10,bh,j===4?orange:'#587E78',2);}v+=rule(`M${mx} 119v9m-17 0h34`,ink,3);}
v+=rule(`M15 156H${cw-15}`,'#A6B8AE')+`<g class="progress" style="--d:${i*1.7}s">${rect(15,154,cw-30,4,'#BD5819',2)}</g>`+textAt(14,185,caps[i],15);
art+=group(x,y,v);}
return [w,m?412:206,'Masadan yönetim paneline dört temsili ürün ekranı',art];
}
const stack=[['Uygulama',[['java','Java'],['springboot','Spring Boot'],['springsecurity','Spring Security'],['spring','Spring Cloud Gateway']]],['Arayüz',[['nextjs','Next.js'],['react','React'],['typescript','TypeScript'],['tailwindcss','Tailwind CSS']]],['Veri',[['postgresql','PostgreSQL'],['flyway','Flyway']]],['Teslim ve kalite',[['docker','Docker'],['maven','Maven'],['githubactions','GitHub Actions'],['sonarqube','SonarQube']]]];
function technology(m){
const w=m?400:920,cols=m?2:4,cw=w/cols,rh=208,h=m?2*rh:rh;
let art=`<defs>${marks}</defs>`+rect(0,0,w,h,'#F7F6F1',12);
stack.forEach(([name,logos],i)=>{const x=i%cols*cw,y=Math.floor(i/cols)*rh;art+=textAt(x+14,y+27,name,19,ink,650)+rule(`M${x+14} ${y+38}h${cw-28}`,'#BCC6BF');
logos.forEach(([key,label],j)=>{const top=y+47+j*39;art+=rect(x+13,top,32,32,'white',7)+`<use href="#${key}" x="${x+18}" y="${top+5}" width="22" height="22" fill="${key==='flyway'?'#CC0200':key.startsWith('spring')?'#548732':'#000000'}"/>`+textAt(x+53,top+21,label,m?13.6:15,ink,550);});});
return [w,h,'Teknoloji ekosistemi',art,false];
}
for(const [id,draw] of Object.entries({karsilama:hero,servisler:ecosystem,aileler:modules,deneyim:experience,teknoloji:technology})){
for(const mobile of [false,true])save(`${id==='teknoloji'?'technology':'animations'}/${id}${mobile?'-mobil':''}.svg`,...draw(mobile));
}
