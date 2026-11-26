/* =====================================================================
   AXIOM NEXUS — the cosmos behind every page
   The universe screen is deep space; every other page now lives in the
   same space instead of a fantasy landscape, so the app feels like one
   journey: Universe → star system → planet (subject) → lesson.
   · three star layers + a nebula tinted by the current star system,
     moving with the pointer and with scrolling (parallax)
   · the planet of the subject you're in, as a real rotating 3D sphere
     with its own surface (oceans, gas bands, lava, circuits…), light
     and shadow, atmosphere glow, rings and moons
   · the system's star (Axilotti's light) glowing in the distance,
     comets, drifting dust; hyperspace streaks when you change planet
   · calm and dim on lesson pages; respects "reduce motion" and the
     World setting (Alive · Calm · Still); light theme gets a dawn sky
   Settings → Background: Cosmos (new) or Quest world (classic).
   ===================================================================== */
var NXC=(function(){
  var cv=null,g=null,W=0,H=0,DPR=1,raf=0,last=0,T=0,mode="content",realm=null,dark=true,running=false;
  var L={stars:null,neb:null,nebPrev:null,nebA:1,planet:null,planetPrev:null,pA:1,pIn:1},ptr={x:0,y:0,tx:0,ty:0},scr=0,scrT=0,shoot=null,dust=[],warp=0,lastSphere=0,rot=0;
  var TEX={};
  /* ---------------- noise ---------------- */
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function mkNoise(seed){var p=new Uint8Array(512),r=rng(seed),i;for(i=0;i<256;i++)p[i]=i;for(i=255;i>0;i--){var j=Math.floor(r()*(i+1)),x=p[i];p[i]=p[j];p[j]=x}for(i=0;i<256;i++)p[i+256]=p[i];
    function f(t){return t*t*(3-2*t)}
    function v(x,y){var X=Math.floor(x),Y=Math.floor(y),xi=X&255,yi=Y&255,xf=x-X,yf=y-Y,a=p[p[xi]+yi],b=p[p[xi+1]+yi],c=p[p[xi]+yi+1],d=p[p[xi+1]+yi+1],u=f(xf),w=f(yf);return (a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w)/255}
    function fbm(x,y,o){var s=0,amp=.5,fr=1,n=0;for(var k=0;k<(o||4);k++){s+=amp*v(x*fr,y*fr);n+=amp;fr*=2;amp*=.5}return s/n}
    /* seamless around the planet: blend with the copy one period to the left */
    function tile(x,y,P,o){return ((P-x)*fbm(x,y,o)+x*fbm(x-P,y,o))/P}
    return {v:v,fbm:fbm,tile:tile}}
  function hx(c){c=String(c||"#888").replace("#","");if(c.length===3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];var n=parseInt(c,16);return [n>>16&255,n>>8&255,n&255]}
  function mix(a,b,t){t=t<0?0:t>1?1:t;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
  function rgba(c,a){return "rgba("+Math.round(c[0])+","+Math.round(c[1])+","+Math.round(c[2])+","+a+")"}
  function sm(e0,e1,x){var t=(x-e0)/(e1-e0);t=t<0?0:t>1?1:t;return t*t*(3-2*t)}

  /* ---------------- planet surfaces ---------------- */
  function meta(r){var m=(typeof QMETA!=="undefined"&&QMETA[r])||{c1:"#7f9cff",c2:"#c58bff",c3:"#1b2a5a"};var look=(typeof UPLOOK!=="undefined"&&UPLOOK[r])||"gas";
    var s=null;try{s=uSysOf(r)}catch(e){}return {c1:m.c1,c2:m.c2,c3:m.c3||"#1b2a5a",look:look,ring:typeof URING!=="undefined"&&!!URING[r],star:s?s.star:"#cfe0ff",s1:s?s.c1:m.c1,s2:s?s.c2:m.c2,s3:s?s.c3:"#0b1430"}}
  function texture(r){var M=meta(r),key=r+M.look;if(TEX[key])return TEX[key];
    var TW=480,TH=240,c=document.createElement("canvas");c.width=TW*2;c.height=TH;var x=c.getContext("2d"),img=x.createImageData(TW,TH),d=img.data,N=mkNoise(NX.hash(r)%9973+7),N2=mkNoise(NX.hash(r+"c")%9973+11);
    var A=hx(M.c1),B=hx(M.c2),C=hx(M.c3),P=6;
    for(var j=0;j<TH;j++){var lat=j/TH,ly=Math.abs(lat-.5)*2;for(var i=0;i<TW;i++){var u=i/TW*P,vv=j/TH*P*.5,n=N.tile(u,vv,P,5),cl=N2.tile(u*1.6,vv*1.6,P*1.6,4),col;
      switch(M.look){
        case "ocean":{var land=sm(.53,.57,n);col=mix(mix([18,74,170],[10,40,110],sm(.3,.5,n)),mix([70,170,100],[200,190,120],sm(.6,.75,n)),land);col=mix(col,[245,250,255],sm(.62,.8,cl)*.85);col=mix(col,[240,248,255],sm(.86,.95,ly));break}
        case "ice":{col=mix([220,242,255],mix(A,[150,200,240],.5),n);var cr=Math.abs(n-.5);col=mix(col,[70,120,180],(1-sm(0,.03,cr))*.55);col=mix(col,[255,255,255],sm(.7,.95,ly));break}
        case "desert":{var b=Math.sin(lat*Math.PI*7+n*5);col=mix([242,196,138],[196,120,60],b*.5+.5);col=mix(col,[150,80,40],sm(.62,.72,n)*.6);break}
        case "gold":{var b2=Math.sin(lat*Math.PI*9+n*4);col=mix([255,224,138],[190,128,30],b2*.5+.5);col=mix(col,[255,246,200],sm(.66,.8,cl)*.5);break}
        case "gas":{var b3=Math.sin(lat*Math.PI*12+n*3.5+Math.sin(u*2)*.4);col=mix(mix(A,B,b3*.5+.5),C,sm(.55,.75,n)*.55);var sx=(i/TW-.62),sy=(lat-.6)*2.2,sp=Math.sqrt(sx*sx*40+sy*sy*30);if(sp<1)col=mix(col,[214,110,80],(1-sp)*.8);break}
        case "toxic":{var b4=Math.sin(lat*Math.PI*8+n*7);col=mix([168,255,87],[29,107,58],b4*.5+.5);col=mix(col,[230,255,120],sm(.6,.75,cl)*.5);break}
        case "jungle":{col=mix([24,96,48],[140,220,110],sm(.35,.7,n));col=mix(col,[245,255,245],sm(.6,.78,cl)*.75);break}
        case "lava":{col=mix([42,14,10],[90,30,20],n);var crk=1-sm(0,.035,Math.abs(n-.5));col=mix(col,[255,140,40],crk);col=mix(col,[255,220,120],crk*sm(.55,.8,cl));break}
        case "nebula":{col=mix(A,B,sm(.3,.7,n));col=mix(col,C,sm(.55,.8,cl)*.6);col=mix(col,[255,255,255],sm(.8,.95,n)*.4);break}
        case "ringed":{var b5=Math.sin(lat*Math.PI*14+n*2);col=mix([243,227,195],[190,160,120],b5*.5+.5);break}
        case "tech":{col=mix([12,30,70],[22,58,120],n);var gu=Math.abs((i%24)-12)/12,gv=Math.abs((j%18)-9)/9;col=mix(col,A,Math.max(sm(.8,1,gu),sm(.8,1,gv))*.5);if(gu>.9&&gv>.85)col=mix(col,[220,240,255],.8);break}
        case "neural":{col=mix([50,14,72],mix(A,B,.5),sm(.4,.8,n)*.7);var fil=1-sm(0,.035,Math.abs(cl-.5));col=mix(col,[255,180,230],fil*.8);break}
        case "forest":{col=mix([20,70,46],[100,200,140],sm(.4,.7,n));col=mix(col,[230,250,240],sm(.62,.82,cl)*.55);break}
        default:{col=mix(A,C,n)}}
      var o=(j*TW+i)*4;d[o]=col[0];d[o+1]=col[1];d[o+2]=col[2];d[o+3]=255}}
    x.putImageData(img,0,0);x.drawImage(c,0,0,TW,TH,TW,0,TW,TH);
    return (TEX[key]={c:c,TW:TW,TH:TH,d:img.data})}
  /* orthographic projection, precomputed per radius: for every pixel of the disc, its longitude,
     latitude row and how much starlight falls on it (lit from the upper left, soft night side) */
  var LUTS={};
  function lut(R,TW,TH){var k=R+"|"+TW;if(LUTS[k])return LUTS[k];var D=R*2,n=D*D,U=new Float32Array(n),V=new Float32Array(n),Lt=new Uint8Array(n),A=new Uint8Array(n);
    var lx=-.52,ly=-.5,lz=.69,ll=Math.sqrt(lx*lx+ly*ly+lz*lz);lx/=ll;ly/=ll;lz/=ll;
    for(var y=0;y<D;y++){var yn=(y+.5-R)/R;if(yn<=-1||yn>=1)continue;var lat=Math.asin(yn),cl=Math.cos(lat),v=Math.min(TH-1.001,Math.max(0,(lat/Math.PI+.5)*TH-.5));
      for(var x=0;x<D;x++){var xn=(x+.5-R)/R,rr=xn*xn+yn*yn,i=y*D+x;if(rr>=1){var e=1-(Math.sqrt(rr)-1)*R;if(e>0){A[i]=e*255|0;U[i]=xn>0?.4999:0;V[i]=v;Lt[i]=20}continue}
        var z=Math.sqrt(1-rr),lon=Math.asin(Math.max(-1,Math.min(1,xn/Math.max(.0001,cl))));U[i]=(lon+Math.PI/2)/(2*Math.PI);V[i]=v;
        var dif=Math.max(0,xn*lx+yn*ly+z*lz),li=(.1+1.02*Math.pow(dif,.85))*(.72+.28*z);Lt[i]=Math.min(255,li*200)|0;A[i]=255}}
    var o={U:U,V:V,Lt:Lt,A:A,D:D};LUTS[k]=o;return o}
  /* the sphere, re-baked a few times a second (rotation is slow) */
  function bake(P,R){var t=texture(P.r),s=P.cv;R=Math.max(8,Math.round(R));if(!s){s=P.cv=document.createElement("canvas")}var D=R*2;if(s.width!==D){s.width=s.height=D;P.img=null}var x=s.getContext("2d");
    var Lu=lut(R,t.TW,t.TH),img=P.img||(P.img=x.createImageData(D,D)),od=img.data,td=t.d,TW=t.TW,TH=t.TH,rot=P.rot,U=Lu.U,V=Lu.V,Lt=Lu.Lt,A=Lu.A,n=D*D;
    for(var i=0;i<n;i++){var a=A[i],o=i*4;if(!a){od[o+3]=0;continue}
      /* bilinear sampling: smooth even when the sphere is drawn large */
      var uf=((U[i]+rot)%1)*TW,u0=uf|0,fu=uf-u0,u1=u0+1>=TW?0:u0+1,vf=V[i],v0=vf|0,fv=vf-v0,v1=v0+1>=TH?v0:v0+1,r0=v0*TW,r1=v1*TW,i00=(r0+u0)*4,i01=(r0+u1)*4,i10=(r1+u0)*4,i11=(r1+u1)*4,l=Lt[i]/200,w00=(1-fu)*(1-fv),w01=fu*(1-fv),w10=(1-fu)*fv,w11=fu*fv;
      od[o]=(td[i00]*w00+td[i01]*w01+td[i10]*w10+td[i11]*w11)*l;od[o+1]=(td[i00+1]*w00+td[i01+1]*w01+td[i10+1]*w10+td[i11+1]*w11)*l;od[o+2]=(td[i00+2]*w00+td[i01+2]*w01+td[i10+2]*w10+td[i11+2]*w11)*l+(l<.25?(.25-l)*40:0);od[o+3]=a}
    x.putImageData(img,0,0)}
  function newPlanet(r){var M=meta(r);return {r:r,M:M,rot:Math.random(),cv:null,moons:[{f:1.55,ph:Math.random()*6.3,w:.11,s:.075,c:"#d9def0"},{f:1.95,ph:Math.random()*6.3,w:.07,s:.05,c:M.c2}].slice(0,M.ring?1:2)}}

  /* ---------------- sky ---------------- */
  function mkStars(){var Ls=[],R=Math.random;for(var k=0;k<3;k++){var c=document.createElement("canvas"),w=Math.ceil(W+120),h=Math.ceil(H+160);c.width=w*DPR;c.height=h*DPR;var x=c.getContext("2d");x.scale(DPR,DPR);
      var n=Math.round(w*h/(k===0?2400:k===1?7000:20000)*(W<720?.7:1));for(var i=0;i<n;i++){var px=R()*w,py=R()*h,r=k===0?R()*.7+.25:k===1?R()*.9+.5:R()*1.3+.9;
        x.globalAlpha=(k===0?.3+R()*.45:.5+R()*.5)*(dark?1:.5);x.fillStyle=dark?(R()<.12?"#ffd9b0":R()<.2?"#b9d4ff":"#ffffff"):(R()<.5?"#5b6cb8":"#8b6cc8");x.beginPath();x.arc(px,py,r,0,6.2832);x.fill();
        if(k===2&&R()<.35&&dark){x.globalAlpha=.22;x.fillRect(px-r*3.2,py-.3,r*6.4,.6);x.fillRect(px-.3,py-r*3.2,.6,r*6.4)}}Ls.push(c)}return Ls}
  function mkNeb(r){var M=meta(r),c=document.createElement("canvas"),w=Math.max(160,Math.ceil(W/4)),h=Math.max(100,Math.ceil(H/4));c.width=w;c.height=h;var x=c.getContext("2d");
    if(dark){var bg=x.createLinearGradient(0,0,w*.4,h);bg.addColorStop(0,"#03050d");bg.addColorStop(1,"#070a18");x.fillStyle=bg;x.fillRect(0,0,w,h);
      [[.12,.08,.55,M.s1,.16],[.9,.25,.55,M.s2,.12],[.7,.95,.7,M.c1,.16],[.05,.9,.5,M.s3,.5],[.45,.4,.4,"#5b3cc4",.08],[.98,.85,.45,M.c2,.12]].forEach(function(b){var gr=x.createRadialGradient(b[0]*w,b[1]*h,0,b[0]*w,b[1]*h,b[2]*Math.max(w,h));var cc=hx(b[3]);gr.addColorStop(0,rgba(cc,b[4]));gr.addColorStop(1,rgba(cc,0));x.fillStyle=gr;x.fillRect(0,0,w,h)})}
    else{var bl=x.createLinearGradient(0,0,0,h);bl.addColorStop(0,"#eef1fb");bl.addColorStop(1,"#e7e9f6");x.fillStyle=bl;x.fillRect(0,0,w,h);
      [[.1,.1,.6,M.s1,.14],[.9,.3,.5,M.s2,.1],[.75,.95,.7,M.c1,.14]].forEach(function(b){var gr=x.createRadialGradient(b[0]*w,b[1]*h,0,b[0]*w,b[1]*h,b[2]*Math.max(w,h)),cc=hx(b[3]);gr.addColorStop(0,rgba(cc,b[4]));gr.addColorStop(1,rgba(cc,0));x.fillStyle=gr;x.fillRect(0,0,w,h)})}
    return c}
  var GL={};function glow(c){if(GL[c])return GL[c];var k=document.createElement("canvas");k.width=k.height=128;var x=k.getContext("2d"),gr=x.createRadialGradient(64,64,0,64,64,64),cc=hx(c);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.1,rgba(cc,.95));gr.addColorStop(.32,rgba(cc,.32));gr.addColorStop(1,rgba(cc,0));x.fillStyle=gr;x.fillRect(0,0,128,128);return (GL[c]=k)}

  /* ---------------- layout ---------------- */
  function geo(){var mob=W<760,f=mode==="focus";return {px:W*(mob?.86:f?.96:.9),py:H*(mob?1.02:f?1.04:.96),R:Math.min(W,H)*(mob?.5:f?.36:.44)*(mob?1:1),alpha:f?.5:1,starA:f?.65:1,sun:[W*(mob?.16:.1),H*(mob?.07:.1)]}}

  /* ---------------- frame ---------------- */
  function frame(now){raf=requestAnimationFrame(frame);if(!running||document.hidden)return;var dt=Math.min(.05,(now-(last||now))/1000),wdt=Math.min(.3,(now-(last||now))/1000);var still=NX.rm(),slow=mode==="focus"||S.qworld==="calm";
    if(dt<(slow?1/32:1/50)&&!warp&&last)return;last=now;if(!still)T+=dt;
    ptr.x+=(ptr.tx-ptr.x)*Math.min(1,dt*3);ptr.y+=(ptr.ty-ptr.y)*Math.min(1,dt*3);scr+=(scrT-scr)*Math.min(1,dt*6);
    var G=geo();g.setTransform(DPR,0,0,DPR,0,0);
    /* nebula */
    if(L.neb){var nx=-ptr.x*6,ny=-ptr.y*5-scr*.01;g.globalAlpha=1;g.drawImage(L.neb,nx-12,ny-12,W+24,H+24);if(L.nebPrev&&L.nebA<1){g.globalAlpha=1-L.nebA;g.drawImage(L.nebPrev,nx-12,ny-12,W+24,H+24);g.globalAlpha=1;L.nebA=Math.min(1,L.nebA+dt*.9)}}
    /* the system's star */
    var M=L.planet?L.planet.M:meta(realm||"math");var sr=Math.min(W,H)*(dark?.5:.42);g.globalCompositeOperation=dark?"lighter":"source-over";g.globalAlpha=(dark?.55:.35)*G.starA;g.drawImage(glow(M.star),G.sun[0]-sr/2-ptr.x*4,G.sun[1]-sr/2-ptr.y*3,sr,sr);g.globalAlpha=(dark?.9:.5)*G.starA;var sr2=sr*.16;g.drawImage(glow("#ffffff"),G.sun[0]-sr2/2-ptr.x*4,G.sun[1]-sr2/2-ptr.y*3,sr2,sr2);g.globalCompositeOperation="source-over";
    /* stars (parallax: pointer + scroll), with hyperspace streaks on a planet change */
    if(L.stars)L.stars.forEach(function(s,k){var f=(k+1)*(k+1)*3,ox=-60-ptr.x*f,oy=-80-ptr.y*f-scr*(.02+k*.05);oy=((oy%160)-160)%160;g.globalAlpha=G.starA*(k===2&&!still?.75+.25*Math.sin(T*1.3):1);g.drawImage(s,ox,oy,s.width/DPR,s.height/DPR)});
    if(warp>0){warp=Math.max(0,warp-wdt*1.6);var cx=W*.5,cy=H*.45,n=90,wr=rng(7);g.globalAlpha=Math.min(1,warp*1.4)*.6;g.strokeStyle=dark?"rgba(210,225,255,.85)":"rgba(80,100,200,.5)";g.lineWidth=1.3;g.beginPath();
      for(var i=0;i<n;i++){var a=wr()*6.283,d0=(wr()*.9+.1)*Math.max(W,H)*.6,len=(1-warp)*180+40;var x0=cx+Math.cos(a)*d0*(1-warp*.5),y0=cy+Math.sin(a)*d0*(1-warp*.5);g.moveTo(x0,y0);g.lineTo(x0+Math.cos(a)*len*warp,y0+Math.sin(a)*len*warp)}g.stroke();g.globalAlpha=1}
    /* comet */
    if(!still&&!shoot&&Math.random()<(mode==="focus"?.0008:.0022))shoot={x:Math.random()*.5+.45,y:Math.random()*.35,l:0,a:Math.random()*.4+.3};
    if(shoot){shoot.l+=dt*60;var hx2=shoot.x*W-shoot.l*9,hy2=shoot.y*H+shoot.l*9*shoot.a,gr2=g.createLinearGradient(hx2,hy2,hx2+110,hy2-110*shoot.a);gr2.addColorStop(0,dark?"rgba(255,255,255,.95)":"rgba(80,100,220,.6)");gr2.addColorStop(1,"rgba(255,255,255,0)");g.globalAlpha=Math.max(0,1-shoot.l/50)*G.starA;g.strokeStyle=gr2;g.lineWidth=1.8;g.beginPath();g.moveTo(hx2,hy2);g.lineTo(hx2+110,hy2-110*shoot.a);g.stroke();g.globalAlpha=1;if(shoot.l>50)shoot=null}
    /* the planet */
    drawPlanet(L.planetPrev,G,1-L.pA,dt,true);drawPlanet(L.planet,G,L.pA,dt,false);if(L.pA<1)L.pA=Math.min(1,L.pA+dt*.8);
    /* dust in front */
    if(!still&&dark){g.fillStyle="rgba(200,215,255,.5)";for(var q=0;q<dust.length;q++){var p=dust[q];p.y-=p.v*dt;p.x+=Math.sin(T*.3+p.p)*p.v*dt*.4;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}g.globalAlpha=p.a*G.starA;g.beginPath();g.arc(p.x-ptr.x*26,p.y-ptr.y*20-scr*.12,p.r,0,6.2832);g.fill()}g.globalAlpha=1}}
  function drawPlanet(P,G,a,dt,old){if(!P||a<=.01)return;var still=NX.rm(),R=G.R*(old?1:(.86+.14*easeOut(L.pIn))),px=G.px-ptr.x*26,py=G.py-ptr.y*18-scr*.12+(old?(1-a)*G.R*.8:(1-easeOut(L.pIn))*G.R*.9);if(!old&&L.pIn<1)L.pIn=Math.min(1,L.pIn+dt*.7);
    if(!still)P.rot=(P.rot+dt*(mode==="focus"?.004:.007))%1;var now=performance.now(),Rb=Math.round(Math.min(G.R,250));if(!P.cv||now-(P.t||0)>(still?99999:mode==="focus"?260:150)||Math.abs((P.cv.width/2)-Rb)>2){bake(P,Rb);P.t=now}
    var al=a*G.alpha;g.save();g.globalAlpha=al;var M=P.M,A=hx(M.c1);
    /* atmosphere glow */
    var at=g.createRadialGradient(px,py,R*.92,px,py,R*1.22);at.addColorStop(0,rgba(A,dark?.55:.35));at.addColorStop(.4,rgba(A,dark?.18:.12));at.addColorStop(1,rgba(A,0));g.fillStyle=at;g.beginPath();g.arc(px,py,R*1.22,0,6.2832);g.fill();
    /* rings (back half) */
    if(M.ring)ring(px,py,R,M,true);
    /* moons behind */
    P.moons.forEach(function(m){var th=m.ph+T*m.w,d=Math.sin(th);if(d<0)moon(px,py,R,m,th,d)});
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(P.cv,px-R,py-R,R*2,R*2);
    /* thin bright rim on the lit side */
    g.strokeStyle=rgba(mix(A,[255,255,255],.5),dark?.5:.35);g.lineWidth=Math.max(1,R*.012);g.beginPath();g.arc(px,py,R-1,3.5,5.4);g.stroke();
    if(M.ring)ring(px,py,R,M,false);
    P.moons.forEach(function(m){var th=m.ph+T*m.w,d=Math.sin(th);if(d>=0)moon(px,py,R,m,th,d)});
    g.restore()}
  function ring(px,py,R,M,back){var B=hx(M.c2);g.save();g.translate(px,py);g.rotate(-.32);g.beginPath();if(back)g.rect(-R*2.2,-R*1.2,R*4.4,R*1.2);else g.rect(-R*2.2,0,R*4.4,R*1.2);g.clip();
    for(var k=0;k<3;k++){g.strokeStyle=rgba(mix(B,[255,255,255],k*.18),(back?.32:.6)-k*.12);g.lineWidth=R*(.06-k*.012);g.beginPath();g.ellipse(0,0,R*(1.55+k*.16),R*(.36+k*.04),0,0,6.2832);g.stroke()}g.restore()}
  function moon(px,py,R,m,th,d){var x=px+Math.cos(th)*R*m.f,y=py+Math.sin(th)*R*m.f*.28-R*.08,r=R*m.s*(.8+.25*d),C=hx(m.c);var gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,rgba(mix(C,[255,255,255],.5),1));gr.addColorStop(.7,rgba(C,1));gr.addColorStop(1,rgba(mix(C,[0,0,0],.6),1));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()}
  function easeOut(t){return 1-Math.pow(1-t,3)}

  /* ---------------- lifecycle ---------------- */
  function size(){if(!cv)return;var mob=innerWidth<760;DPR=Math.min(window.devicePixelRatio||1,mob?1.25:1.5);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);cv.style.width=W+"px";cv.style.height=H+"px";
    LUTS={};L.stars=mkStars();L.neb=mkNeb(realm||"math");L.nebPrev=null;L.nebA=1;if(L.planet)L.planet.cv=null;if(L.planetPrev)L.planetPrev.cv=null;
    dust=[];for(var i=0;i<(mob?14:28);i++)dust.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.2+.4,v:Math.random()*8+3,a:Math.random()*.35+.1,p:Math.random()*6})}
  function enabled(){return S.nx.bg!=="classic"}
  function ensure(){if(cv||!enabled())return;cv=document.createElement("canvas");cv.id="nxCosmos";cv.setAttribute("aria-hidden","true");document.body.insertBefore(cv,document.body.firstChild);g=cv.getContext("2d");
    document.documentElement.classList.add("nx-cosmos");dark=document.documentElement.getAttribute("data-theme")!=="light";size();running=true;raf=requestAnimationFrame(frame);
    window.addEventListener("resize",function(){clearTimeout(ensure._t);ensure._t=setTimeout(size,200)});
    window.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;ptr.tx=(e.clientX/W-.5)*2;ptr.ty=(e.clientY/H-.5)*2},{passive:true});
    document.addEventListener("scroll",function(e){var t=e.target&&e.target.scrollTop!==undefined&&e.target!==document?e.target.scrollTop:(window.scrollY||0);scrT=Math.min(4000,t||0)},{passive:true,capture:true});
    new MutationObserver(function(){var d=document.documentElement.getAttribute("data-theme")!=="light";if(d!==dark){dark=d;size()}}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]})}
  function setRealm(r){if(!cv)return;if(r===realm&&L.planet)return;var first=!realm;realm=r;
    if(!first){L.nebPrev=L.neb;L.nebA=0;L.planetPrev=L.planet;L.pA=0;if(!NX.rm())warp=1;try{if(typeof qsfx==="function"&&!document.body.classList.contains("u-on"))qsfx("warp")}catch(e){}}
    L.neb=mkNeb(r);L.planet=newPlanet(r);L.pIn=first?1:0;if(first)L.pA=1}
  function setMode(m){mode=m;if(cv)cv.setAttribute("data-mode",m)}
  function off(){if(!cv)return;running=false;cancelAnimationFrame(raf);cv.remove();cv=null;document.documentElement.classList.remove("nx-cosmos")}
  return {ensure:ensure,realm:setRealm,mode:setMode,off:off,on:function(){ensure();if(cv){running=true;setRealm(NX.realm())}},warp:function(){warp=1},size:size,_L:L}})();

/* follow the app: which planet, which mode */
NX.on("route",function(p){if(S.nx.bg==="classic"){NXC.off();return}NXC.ensure();var hub=p[0]==="world";NXC.mode(hub?"hub":p[0]==="lesson"?"focus":"content");
  var r=NX.realm();if(hub){try{r=uPlanets(USYS[UV.sys])[0]||r}catch(e){}}NXC.realm(r)});
/* the cosmos sits under the universe's own sky, so pause it there */
(function(){var mo=new MutationObserver(function(){var c=el("nxCosmos");if(c)c.style.visibility=document.body.classList.contains("u-on")?"hidden":""});mo.observe(document.body,{attributes:true,attributeFilter:["class"]})})();
/* QW.mode keeps the old landscape informed; the cosmos listens too */
(function(){if(typeof QW==="undefined")return;var _m=QW.mode;QW.mode=function(m){var r=_m.apply(this,arguments);try{NXC.mode(m==="focus"?"focus":m==="hub"?"hub":"content")}catch(e){}return r}})();

/* depth: hero blocks lean toward the pointer (planet ring, Axilotti and text at different depths) */
(function(){var HOV=window.matchMedia&&matchMedia("(hover: hover) and (pointer: fine)").matches;if(!HOV)return;var cur=null;
  document.addEventListener("pointermove",function(e){if(NX.rm())return;var h=e.target.closest&&e.target.closest(".q-rh-hero,.ush-hero,.u-hero2,.us-hero,.nx-hero,.hero");if(cur&&cur!==h){cur.style.removeProperty("--nmx");cur.style.removeProperty("--nmy");cur.classList.remove("nx-depth-on")}cur=h;if(!h)return;
    var r=h.getBoundingClientRect();h.style.setProperty("--nmx",((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty("--nmy",((e.clientY-r.top)/r.height-.5).toFixed(3));h.classList.add("nx-depth-on")},{passive:true})})();

nxSetting(function(box){nxSeg(box,T3("Background","Фон","Fon"),T3("Deep space with your planet, or the classic quest landscape","Глубокий космос с твоей планетой или классический пейзаж квеста","Sayyorang bilan chuqur koinot yoki klassik kvest manzarasi"),[["cosmos",T3("Cosmos","Космос","Koinot")],["classic",T3("Classic","Классика","Klassik")]],S.nx.bg,function(v){S.nx.bg=v;saveS();if(v==="classic")NXC.off();else NXC.on()})});
