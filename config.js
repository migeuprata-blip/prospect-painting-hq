/* Prospect Painting HQ: everything company-specific. Engine = app.js (shared with Prospect Cleaning HQ).
   Schedules per Maple's display spec 2026-12-16. All times America/New_York.
   No schedule sync yet (Google Calendar planned): job panels show "not connected" until Maple publishes a feed. */
window.HQ=function(h){
  const {nextDaily,nextEvery,inWin,everyActive,dow,everyOther}=h;
  const minD=(a,b)=>a&&b?(a<b?a:b):a||b;
  const swatch=["#f6d6c8","#d8e8d0","#d6e4f2","#f5e6b8","#e6d8f0","#f2d0d8","#d0ece6","#f0dcc2"];
  return {
    brand:"Prospect Painting HQ",
    store:"ppt",
    closed:["2026-12-25","2027-01-01"],closedText:"Closed today · lead alerts only",
    bossChip:"Manager",bossText:"Manages jobs + approvals",
    showReviews:true,
    google:{reviews:10,stars:5,goal:30},  /* Muse notes Dec 24; Muse's feed overrides once published */
    theme:{"--hi":"#2f7d6d","--warn":"#d9542f"},
    avaJob:"Press 2 · painting calls",
    avaText:"Answering painting calls 24/7",
    words:{one:"job",plural:"jobs",now:"Painting now",out:"Out painting",noneToday:"No painting jobs today.",noneDay:"No jobs",synced:"Schedule synced",nosync:"Schedule not connected yet"},
    numsEmpty:"Job numbers show here once the painting schedule is connected.",
    alertKind:{p1:"lead",p8:"lead",p2:"post",p6:"review"},
    runs:[
      {bot:"p1",name:"Lead Alert",job:"projects@ + Ava calls",closedOk:true,next:n=>nextEvery(n,15,8,21),act:n=>everyActive(n,15,8,21,2),doing:"Checking new leads…"},
      {bot:"p8",name:"Info Bot",job:"info@ inbox",closedOk:true,next:n=>nextEvery(n,15,8,21),act:n=>everyActive(n,15,8,21,2),doing:"Checking info@…"},
      {bot:"p9",name:"Forecaster",job:"Job days only",next:n=>nextDaily(n,6,30),act:n=>inWin(n,6,30,10),doing:"Writing the weather text…"},
      {bot:"p4",name:"Quote Follow-Ups",job:"Chases estimates",next:n=>nextDaily(n,9,30),act:n=>inWin(n,9,30,10),doing:"Checking open estimates…"},
      {bot:"p6",name:"Google Page Tracker",job:"Posts + review watch",next:n=>minD(nextDaily(n,10,0,dow([1,4])),nextEvery(n,60,8,21,50)),
        act:n=>inWin(n,10,0,15,dow([1,4]))||everyActive(n,60,8,21,2,50),doing:n=>inWin(n,10,0,15,dow([1,4]))?"Drafting Google post…":"Watching for new reviews…"},
      {bot:"p5",name:"Review Seeker",job:"Asks for reviews",next:n=>nextDaily(n,10,30,dow([3,6])),act:n=>inWin(n,10,30,15,dow([3,6])),doing:"Drafting review asks…"},
      {bot:"p3",name:"Partner Outreach",job:"Cold emails",paused:"Paused · back mid-Jan",pausedShort:"mid-Jan",next:n=>nextDaily(n,8,30,dow([1,2,3,4,5])),act:n=>false,doing:""},
      {bot:"p7",name:"Invoice Manager",job:"Wix invoices",next:n=>nextDaily(n,17,0),act:n=>inWin(n,17,0,10),doing:"Checking invoices…"},
      {bot:"p2",name:"Designer",job:"Post Tue/Thu/Sat",next:n=>minD(nextDaily(n,6,30,dow([2,4,6])),nextDaily(n,21,30,dow([1,3,5]))),
        act:n=>inWin(n,6,30,20,dow([2,4,6]))||inWin(n,21,30,20,dow([1,3,5])),doing:n=>inWin(n,21,30,20,dow([1,3,5]))?"Researching tomorrow's post…":"Designing today's post…"},
      {bot:"maple",name:"Recap",job:"Week's numbers",next:n=>nextDaily(n,15,45,dow([5])),act:n=>inWin(n,15,45,15,dow([5])),doing:"Writing weekly recap…"}
    ],
    cast:[
      {id:"miguel",name:"Miguel",kind:"human",col:"#2f7d6d",dark:"#1c5045",acc:"#ffd257",skin:"#c98d5f",hair:"#22160e"},
      {id:"maple",name:"Maple",kind:"bot",col:"#d9472b",dark:"#8f2814",acc:"#ffb347"},
      {id:"claude",name:"Claude",kind:"bot",col:"#d97757",dark:"#94452b",acc:"#ffe0c2"},
      {id:"ava",name:"Ava",kind:"bot",col:"#ff6fa8",dark:"#b8306d",acc:"#ffe3ee"},
      {id:"p1",name:"Lead Alert",short:"Leads",kind:"bot",style:"b1",col:"#f5a524",dark:"#a8690a",acc:"#fff1c9"},
      {id:"p8",name:"Info Bot",short:"Info",kind:"bot",style:"info",col:"#56b4e9",dark:"#2a7aa8",acc:"#e0f2fc"},
      {id:"p2",name:"Designer",kind:"bot",style:"b2",col:"#ff6b57",dark:"#b33a28",acc:"#ffe1db"},
      {id:"p3",name:"Partner Outreach",short:"Outreach",kind:"bot",style:"b3",col:"#e8c13f",dark:"#9c7e12",acc:"#fff6d6"},
      {id:"p4",name:"Quote Follow-Ups",short:"Follow-Ups",kind:"bot",style:"b4",col:"#3fc6b0",dark:"#1d7c6d",acc:"#d9f5ef"},
      {id:"p5",name:"Review Seeker",short:"Reviews",kind:"bot",style:"b5",col:"#a77bff",dark:"#6440c4",acc:"#ece3ff"},
      {id:"p6",name:"Google Page Tracker",short:"Google",kind:"bot",style:"b6",col:"#4285f4",dark:"#1f56b3",acc:"#dbe7fd"},
      {id:"p7",name:"Invoice Manager",short:"Invoices",kind:"bot",style:"inv",col:"#5fb86a",dark:"#2f7a3a",acc:"#e2f6e4"},
      {id:"p9",name:"Forecaster",kind:"bot",style:"fc",col:"#7fa7d9",dark:"#3f6699",acc:"#e6eefa"},
      {id:"est",name:"Estimator",kind:"bot",style:"est",col:"#c9a27a",dark:"#7d5a38",acc:"#f4e6d4",status:"Cost guide live",statusChip:"live"}
    ],
    rooms:[
      {id:"corner",x0:0,x1:5,y0:0,y1:4.2,who:"miguel",label:"Miguel · Manager"},{id:"hq",x0:5,x1:9.5,y0:0,y1:4.2,who:"maple",label:"HQ · Maple"},
      {id:"workshop",x0:9.5,x1:13.5,y0:0,y1:4.2,who:"claude",label:"Workshop"},{id:"call",x0:13.5,x1:17.5,y0:0,y1:4.2,who:"ava",label:"Call center"},
      {id:"studio",x0:17.5,x1:21.5,y0:0,y1:4.2,who:"p2",label:"Design studio"},{id:"estroom",x0:21.5,x1:25.5,y0:0,y1:4.2,who:"est",label:"Estimator",wall:"#e8e2d4"},
      {id:"break",x0:25.5,x1:30,y0:0,y1:4.2,label:"Break room",floor:["#e8e2d4","#c9c0ad"]},
      {id:"q1",x0:0,x1:3.75,y0:5.4,y1:10,who:"p1",label:"Leads",wall:swatch[0]},{id:"q8",x0:3.75,x1:7.5,y0:5.4,y1:10,who:"p8",label:"Info",wall:swatch[1]},
      {id:"q3",x0:7.5,x1:11.25,y0:5.4,y1:10,who:"p3",label:"Outreach",wall:swatch[2]},{id:"q4",x0:11.25,x1:15,y0:5.4,y1:10,who:"p4",label:"Follow-Ups",wall:swatch[3]},
      {id:"q5",x0:15,x1:18.75,y0:5.4,y1:10,who:"p5",label:"Reviews",wall:swatch[4]},{id:"q6",x0:18.75,x1:22.5,y0:5.4,y1:10,who:"p6",label:"Google",wall:swatch[5]},
      {id:"q7",x0:22.5,x1:26.25,y0:5.4,y1:10,who:"p7",label:"Invoices",wall:swatch[6]},{id:"q9",x0:26.25,x1:30,y0:5.4,y1:10,who:"p9",label:"Forecast",wall:swatch[7]}
    ],
    spots:{coffee:{x:26.4,y:2.6},printer:{x:28.4,y:2.6},sofa:{x:28.6,y:1.6},plant:{x:13.2,y:4.8},water:{x:9.2,y:4.5},mdoor:{x:4,y:4.5},paint:{x:21.2,y:4.6}},
    plants:[[.6,1.5],[9.1,1.5],[13.1,1.5],[13.2,4.5],[29.5,4]],
    /* painter touches: paint cans + roller tray in every bot room, splatter on floors, ladder + swatch board for the Estimator, break room */
    drawExtra:function(c,k){const {R,rr,X,Y,T,RM,PR}=k;
      const cols=["#e2573b","#2f7d6d","#4f8fc0","#f5c04a","#9a65b0","#ff8fa3","#5fb86a","#f08a3c"];
      const can=(x,y,col)=>{R(c,X(x),Y(y),T*.34,T*.36,"#c9ced3");R(c,X(x),Y(y),T*.34,T*.08,col);R(c,X(x),Y(y+.14),T*.34,T*.12,col);R(c,X(x+.02),Y(y+.36),T*.3,T*.04,"#8a9096")};
      PR.filter(r=>r.y0>0).forEach((r,i)=>{can(r.x0+.25,9.05,cols[i%8]);can(r.x0+.66,9.1,cols[(i+3)%8]);
        c.fillStyle=cols[(i+5)%8];c.globalAlpha=.45;[[1.4,8.6,.09],[1.65,8.75,.06],[2.6,9.2,.08]].forEach(q=>{c.beginPath();c.arc(X(r.x0+q[0]),Y(q[1]),T*q[2],0,7);c.fill()});c.globalAlpha=1});
      if(RM.estroom){const r=RM.estroom,x=r.x0+.35;c.strokeStyle="#9a7a50";c.lineWidth=T*.08;[0,.55].forEach(d=>{c.beginPath();c.moveTo(X(x+d),Y(1.2));c.lineTo(X(x+d-.15),Y(3.5));c.stroke()});
        for(let i=0;i<5;i++){c.beginPath();c.moveTo(X(x-.02-i*.03),Y(1.5+i*.42));c.lineTo(X(x+.53-i*.03),Y(1.5+i*.42));c.stroke()}
        for(let i=0;i<6;i++)R(c,X(r.x1-1.5+(i%3)*.4),Y(1.15+Math.floor(i/3)*.4),T*.34,T*.32,cols[i])}
      if(RM.studio){const r=RM.studio;R(c,X(r.x0+.35),Y(1.2),T*.9,T*.7,"#fffaf0");R(c,X(r.x0+.42),Y(1.27),T*.76,T*.56,"#bfe0f2");R(c,X(r.x0+.42),Y(1.6),T*.76,T*.23,"#7fbf6a");c.fillStyle="#f5c04a";c.beginPath();c.arc(X(r.x0+.95),Y(1.42),T*.08,0,7);c.fill();R(c,X(r.x0+.75),Y(1.9),T*.06,T*1.2,"#7a5130")}
      if(RM.break){const r=RM.break,b=r.x0;R(c,X(b+.4),Y(2.75),T*3.6,T*.5,"#8a5a32");R(c,X(b+.4),Y(2.75),T*3.6,T*.1,"#a87448");R(c,X(b+.7),Y(2.4),T*.45,T*.5,"#2b2f35");R(c,X(b+.8),Y(2.5),T*.25,T*.15,"#ff5a4a");R(c,X(b+2.7),Y(2.45),T*.75,T*.45,"#d8dde2");R(c,X(b+2.8),Y(2.52),T*.55,T*.1,"#555");
        R(c,X(b+2),Y(1.1),T*2.2,T*.4,"#2f7d6d");R(c,X(b+2),Y(1.5),T*2.2,T*.6,"#3f9a87");R(c,X(b+1.85),Y(1.2),T*.2,T*.95,"#24604f");R(c,X(b+4.15),Y(1.2),T*.2,T*.95,"#24604f")}
    }
  };
};
