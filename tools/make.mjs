import C from 'clipper-lib'; import S from 'svg-path-commander'; import fs from 'node:fs';
const P=S.default??S;
const icons={sun:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 3v1.5M12 19.500v1.500M3 12h1.500M19.500 12h1.500M5.600 5.600l1.100 1.100M17.300 17.300l1.100 1.100M5.600 18.400l1.100-1.100M17.300 6.700l1.100-1.100",
pen:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",stack:"M6 4h12v16H6zM9 8.500h6M9 12h6M9 15.500h3",folder:"M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
plus_folder:"M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10.500v5M9.500 13h5",out:"M12 15V4M8 8l4-4 4 4M5 14v5h14v-5",dials:"M4 8h9M17 8h3M15 6v4M4 16h3M11 16h9M9 14v4",
ribbon:"M7 4h10v16l-5-4-5 4z",cross:"M7 7l10 10M17 7L7 17",right:"M9 6l6 6-6 6",left:"M15 6l-6 6 6 6",down:"M6 9l6 6 6-6",hide:"M11 6l-6 6 6 6M18 6l-6 6 6 6",
seek:"M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15.500 15.500L20 20",plus:"M12 6v12M6 12h12",focus:"M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4M9 12h6",dots:"M6 12h.01M12 12h.01M18 12h.01",again:"M20 11a8 8 0 1 0-2 6M20 5v6h-6",ribbon_full:"M7 4h10v16l-5-4-5 4z",menu:"M13 6l6 6-6 6M6 6l6 6-6 6",swap:"M8 5L4 9l4 4M4 9h13M16 11l4 4-4 4M20 15H7",least:"M7 12h10",most:"M7.500 7.500h9v9h-9z",before:"M10 7h7v7M7 10h7v7H7z",past:"M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500M12 8v4.500l3 1.800",bars:"M4 7h16M4 12h16M4 17h16"};
const K=1000,out={};
for(const [name,d] of Object.entries(icons)){
  const segs=P.normalizePath?P.pathToCurve(d):new P(d).toCurve().segments; const lines=[]; let cur=null,x=0,y=0,sx=0,sy=0;
  for(const s of segs){ if(s[0]=='M'){x=sx=s[1];y=sy=s[2];cur=[[x,y]];lines.push(cur);} else if(s[0]=='C'){const[,a,b,c,e,f,g]=s;const straight=Math.abs((a-x)*(g-y)-(b-y)*(f-x))+Math.abs((c-x)*(g-y)-(e-y)*(f-x))<1e-4;const n=straight?1:16;for(let i=1;i<=n;i++){const t=i/n,u=1-t;cur.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*f,u*u*u*y+3*u*u*t*b+3*u*t*t*e+t*t*t*g]);}x=f;y=g;} else if(s[0]=='Z'){cur.closed=true;} else throw s[0]; }
  const co=new C.ClipperOffset(2,2),half=name=='dots'?1.5:.9;
  for(const l of lines){const pts=l.map(p=>({X:Math.round(p[0]*K),Y:Math.round(p[1]*K)}));co.AddPath(pts,C.JoinType.jtRound,l.closed?C.EndType.etClosedLine:C.EndType.etOpenRound);}
  let sol=new C.Paths();co.Execute(sol,half*K);
  if(name=='ribbon_full'){const c=new C.Clipper();c.AddPaths(sol,C.PolyType.ptSubject,true);c.AddPath(lines[0].map(p=>({X:p[0]*K,Y:p[1]*K})),C.PolyType.ptClip,true);const r=new C.Paths();c.Execute(C.ClipType.ctUnion,r,C.PolyFillType.pftNonZero,C.PolyFillType.pftNonZero);sol=r;}
  sol=C.Clipper.CleanPolygons(sol,4);
  out[name]=sol.map(p=>p.map(q=>[Math.round(q.X*2400/24000),Math.round(2000-q.Y*2400/24000)]));
}
fs.writeFileSync('icons.json',JSON.stringify(out)); console.log(Object.entries(out).map(([k,v])=>k+':'+v.length+'/'+v.flat().length).join(' '));
