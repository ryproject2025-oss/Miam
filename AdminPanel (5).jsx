import { useState, useMemo } from "react";

// Miam logo — el yazısı SVG
function MiamLogo({ height = 36, color = "#fff" }) {
  return (
    <svg height={height} viewBox="0 0 220 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
      <path d={`
        M 18 58
        C 14 52, 12 44, 14 36
        C 16 28, 22 24, 26 26
        C 30 28, 30 36, 28 42
        C 26 50, 28 54, 32 52
        C 36 50, 38 42, 38 36
        C 38 28, 42 24, 46 26
        C 50 28, 50 36, 48 44
        C 46 52, 48 56, 52 54
        C 56 52, 58 44, 58 36
        C 58 28, 62 22, 66 24
        C 70 26, 70 36, 68 46
        C 66 56, 68 62, 72 60
      `} stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={`
        M 80 34
        C 80 30, 82 26, 86 25
        C 90 24, 94 28, 94 34
        L 94 52
        C 94 56, 92 60, 88 62
      `} stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="86" cy="16" r="3.5" fill={color}/>
      <path d={`
        M 104 28
        C 108 22, 114 20, 120 22
        C 126 24, 128 30, 126 38
        C 124 46, 118 54, 112 58
        C 106 62, 100 60, 100 52
        C 100 44, 108 36, 116 34
        C 122 32, 128 34, 130 40
        L 132 60
      `} stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d={`
        M 142 58
        C 138 52, 136 44, 138 36
        C 140 28, 146 24, 150 26
        C 154 28, 154 36, 152 42
        C 150 50, 152 54, 156 52
        C 160 50, 162 42, 162 36
        C 162 28, 166 24, 170 26
        C 174 28, 174 36, 172 44
        C 170 52, 172 56, 176 54
        C 180 52, 182 44, 182 36
        C 182 28, 186 22, 190 24
        C 194 26, 194 36, 192 46
        C 190 56, 192 62, 196 60
        L 200 56
      `} stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const BUGUN = new Date().toISOString().slice(0, 10);
function gun(n) { const d = new Date(BUGUN); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
function tarihYaz(t) { return new Date(t).toLocaleDateString("tr-TR", { day:"numeric", month:"long", year:"numeric" }); }

const DEMO_REZ = [
  { id:"r1",  kod:"RX4A9M", ad:"Ayşe Kaya",    tel:"+905551234567", tarih:BUGUN,   saat:"09:00", kisi:4, durum:"onaylı",   not:"Manzaralı masa",      kanal:"whatsapp", alan:"deniz", arama:null },
  { id:"r2",  kod:"BK7Y2P", ad:"Mehmet Demir", tel:"+905559876543", tarih:BUGUN,   saat:"09:30", kisi:2, durum:"onaylı",   not:"",                    kanal:"telefon",  alan:"bahce", arama:null },
  { id:"r3",  kod:"MZ3Q8R", ad:"James Miller", tel:"+905553334455", tarih:BUGUN,   saat:"12:30", kisi:6, durum:"bekliyor", not:"",                    kanal:"whatsapp", alan:"bahce", arama:null },
  { id:"r4",  kod:"TL9W1K", ad:"Sara Yılmaz",  tel:"+905557778899", tarih:BUGUN,   saat:"13:00", kisi:3, durum:"onaylı",   not:"Vejetaryen",          kanal:"web",      alan:"deniz", arama:"bugün 17:00" },
  { id:"r5",  kod:"NP2E5V", ad:"Ali Öztürk",   tel:"+905551112233", tarih:BUGUN,   saat:"19:30", kisi:8, durum:"onaylı",   not:"Yıldönümü kutlaması", kanal:"telefon",  alan:"deniz", arama:null },
  { id:"r6",  kod:"GH6D4J", ad:"Fatma Çelik",  tel:"+905554445566", tarih:BUGUN,   saat:"20:00", kisi:2, durum:"iptal",    not:"",                    kanal:"whatsapp", alan:"bahce", arama:null },
  { id:"r7",  kod:"XC8F0L", ad:"Can Arslan",   tel:"+905556667788", tarih:BUGUN,   saat:"20:30", kisi:4, durum:"onaylı",   not:"Dom Pérignon istedi", kanal:"web",      alan:"bahce", arama:null },
  { id:"r8",  kod:"PP1122", ad:"Lena Müller",  tel:"+905531234567", tarih:BUGUN,   saat:"21:00", kisi:3, durum:"bekliyor", not:"",                    kanal:"whatsapp", alan:null,    arama:null },
  { id:"r9",  kod:"AA1111", ad:"Kemal Aydın",  tel:"+905550000001", tarih:gun(-1), saat:"20:00", kisi:3, durum:"geldi",    not:"",                    kanal:"telefon",  alan:"deniz", arama:null },
  { id:"r10", kod:"BB2222", ad:"Ece Kara",     tel:"+905550000002", tarih:gun(-1), saat:"19:30", kisi:2, durum:"gelmedi",  not:"",                    kanal:"whatsapp", alan:"bahce", arama:null },
  { id:"r11", kod:"CC3333", ad:"Berk Doğan",   tel:"+905558881122", tarih:gun(1),  saat:"20:00", kisi:4, durum:"onaylı",   not:"",                    kanal:"whatsapp", alan:"bahce", arama:null },
  { id:"r12", kod:"DD4444", ad:"Selin Ay",     tel:"+905552223344", tarih:gun(2),  saat:"19:00", kisi:6, durum:"bekliyor", not:"Doğum günü pastası",  kanal:"whatsapp", alan:"deniz", arama:null },
];

const DEMO_ESKL = [
  { id:"e1", ad:"Hasan Kaya",   tel:"+905541112233", kanal:"whatsapp", sebep:"40 kişi mekan kiralama", mesajlar:[
    { taraf:"musteri", metin:"40 kişilik etkinlik için mekanınızı kiralamak istiyoruz.", saat:"21:34" },
    { taraf:"ai",      metin:"Büyük grup rezervasyonları için sizi ekibimizle görüşmeye yönlendiriyorum.", saat:"21:34" },
  ]},
  { id:"e2", ad:"Deniz Arslan", tel:"+905559998877", kanal:"telefon", sebep:"Hizmet şikayeti", mesajlar:[
    { taraf:"musteri", metin:"Geçen Cuma akşamı garson bizi görmezden geldi.", saat:"15:12" },
    { taraf:"ai",      metin:"Yaşadığınız deneyim için üzgünüm, bir yetkiliye bağlıyorum.", saat:"15:12" },
  ]},
];

const DEMO_KARA = [
  { id:"k1", ad:"Ece Kara",  tel:"+905550000002", sebep:"2 kez gelmedi", tarih:gun(-10) },
];

const ALANLAR = [
  { id:"deniz", ad:"Deniz Tarafı", ikon:"🌊", renk:"#0284c7", bg:"#f0f9ff", border:"#bae6fd" },
  { id:"bahce", ad:"Bahçe",        ikon:"🌿", renk:"#15803d", bg:"#f0fdf4", border:"#bbf7d0" },
  { id:"bar",   ad:"Bar",          ikon:"🍸", renk:"#7c3aed", bg:"#faf5ff", border:"#ddd6fe" },
  { id:null,    ad:"Yedek",        ikon:"📋", renk:"#64748b", bg:"#f8fafc", border:"#e2e8f0" },
];

const DURUM_CFG = {
  onaylı:   { bg:"#f0fdf4", yazi:"#15803d", nokta:"#22c55e" },
  bekliyor: { bg:"#fffbeb", yazi:"#b45309", nokta:"#f59e0b" },
  iptal:    { bg:"#f8fafc", yazi:"#94a3b8", nokta:"#cbd5e1" },
  geldi:    { bg:"#eff6ff", yazi:"#1d4ed8", nokta:"#3b82f6" },
  gelmedi:  { bg:"#fff1f2", yazi:"#be123c", nokta:"#f43f5e" },
};
const KR = { whatsapp:"#16a34a", telefon:"#2563eb", web:"#7c3aed" };
const KA = { whatsapp:"WA", telefon:"Tel", web:"Web" };

const bB = { fontSize:10, color:"#94a3b8", fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginBottom:10 };

function Etiket({ durum }) {
  const r = DURUM_CFG[durum] || DURUM_CFG.bekliyor;
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, padding:"3px 10px",
      borderRadius:20, fontSize:11, fontWeight:600, background:r.bg, color:r.yazi, letterSpacing:.2 }}>
      <span style={{ width:5, height:5, borderRadius:"50%", background:r.nokta }}/>
      {durum.charAt(0).toUpperCase()+durum.slice(1)}
    </span>
  );
}

function DuzenleModal({ rez, onKaydet, onKapat }) {
  const [tarih,setTarih]=useState(rez.tarih);
  const [saat,setSaat]=useState(rez.saat);
  const [kisi,setKisi]=useState(rez.kisi);
  const [not,setNot]=useState(rez.not);
  const [alan,setAlan]=useState(rez.alan);
  const SAATLER=["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","19:00","19:30","20:00","20:30","21:00","21:30","22:00","22:30"];
  const INP={padding:"10px 14px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",fontFamily:"inherit",width:"100%",boxSizing:"border-box",background:"#fff",color:"#1e293b"};
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onKapat}>
      <div style={{background:"#fff",borderRadius:16,width:400,padding:"28px",maxHeight:"90vh",overflowY:"auto",boxShadow:"0 25px 50px rgba(0,0,0,.15)"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:16,fontWeight:700,color:"#0f172a",marginBottom:4,letterSpacing:-.3}}>Rezervasyonu Düzenle</div>
        <div style={{fontSize:12,color:"#94a3b8",marginBottom:24,letterSpacing:.2}}>{rez.ad} · {rez.kod}</div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <div><label style={{fontSize:11,color:"#64748b",display:"block",marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>Tarih</label><input type="date" value={tarih} onChange={e=>setTarih(e.target.value)} style={INP}/></div>
          <div><label style={{fontSize:11,color:"#64748b",display:"block",marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>Saat</label><select value={saat} onChange={e=>setSaat(e.target.value)} style={{...INP,cursor:"pointer"}}>{SAATLER.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
          <div><label style={{fontSize:11,color:"#64748b",display:"block",marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>Kişi Sayısı</label><select value={kisi} onChange={e=>setKisi(Number(e.target.value))} style={{...INP,cursor:"pointer"}}>{[1,2,3,4,5,6,7,8,9,10,12,14,16,18,20].map(n=><option key={n} value={n}>{n} kişi</option>)}</select></div>
          <div>
            <label style={{fontSize:11,color:"#64748b",display:"block",marginBottom:8,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>Oturma Alanı</label>
            <div style={{display:"flex",gap:6}}>
              {[{v:"deniz",l:"🌊 Deniz"},{v:"bahce",l:"🌿 Bahçe"},{v:"bar",l:"🍸 Bar"},{v:null,l:"📋 Yedek"}].map(o=>(
                <button key={String(o.v)} onClick={()=>setAlan(o.v)} style={{flex:1,padding:"9px 4px",borderRadius:8,cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"inherit",border:"1px solid",borderColor:alan===o.v?"#0f172a":"#e2e8f0",background:alan===o.v?"#0f172a":"#f8fafc",color:alan===o.v?"#fff":"#64748b",transition:"all .15s"}}>{o.l}</button>
              ))}
            </div>
          </div>
          <div><label style={{fontSize:11,color:"#64748b",display:"block",marginBottom:6,fontWeight:700,letterSpacing:.5,textTransform:"uppercase"}}>Not</label><textarea value={not} onChange={e=>setNot(e.target.value)} rows={3} style={{...INP,resize:"none",lineHeight:1.6}}/></div>
        </div>
        <div style={{display:"flex",gap:10,marginTop:24}}>
          <button onClick={onKapat} style={{flex:1,padding:"11px",background:"#f8fafc",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Vazgeç</button>
          <button onClick={()=>onKaydet({tarih,saat,kisi,not,alan})} style={{flex:2,padding:"11px",background:"#0f172a",color:"#fff",border:"none",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit",letterSpacing:.2}}>Kaydet</button>
        </div>
      </div>
    </div>
  );
}

function AramaModal({ rez, onKaydet, onKapat }) {
  const [z,setZ]=useState("");
  const S=["30 dakika içinde","1 saat içinde","2 saat içinde","bugün akşam","yarın sabah","yarın öğlen"];
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onKapat}>
      <div style={{background:"#fff",borderRadius:16,width:320,padding:"28px",boxShadow:"0 25px 50px rgba(0,0,0,.15)"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:16,fontWeight:700,color:"#0f172a",marginBottom:4,letterSpacing:-.3}}>Arama Hatırlatıcı</div>
        <div style={{fontSize:12,color:"#94a3b8",marginBottom:6}}>{rez.ad}</div>
        <div style={{fontSize:13,color:"#475569",background:"#f8fafc",padding:"8px 12px",borderRadius:8,marginBottom:20,fontFamily:"monospace"}}>{rez.tel}</div>
        <div style={{fontSize:10,color:"#94a3b8",fontWeight:700,letterSpacing:1,textTransform:"uppercase",marginBottom:10}}>Ne Zaman?</div>
        <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:20}}>
          {S.map(s=>(
            <button key={s} onClick={()=>setZ(s)} style={{padding:"10px 14px",borderRadius:8,cursor:"pointer",textAlign:"left",fontSize:13,fontFamily:"inherit",border:"1px solid",borderColor:z===s?"#0f172a":"#e2e8f0",background:z===s?"#0f172a":"#f8fafc",color:z===s?"#fff":"#475569",fontWeight:z===s?600:400,transition:"all .1s"}}>{s}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={onKapat} style={{flex:1,padding:"10px",background:"#f8fafc",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Vazgeç</button>
          <button onClick={()=>{if(z)onKaydet(z);}} disabled={!z} style={{flex:2,padding:"10px",background:z?"#0f172a":"#e2e8f0",color:z?"#fff":"#94a3b8",border:"none",borderRadius:8,fontSize:13,fontWeight:600,cursor:z?"pointer":"default",fontFamily:"inherit"}}>Hatırlatıcı Kur</button>
        </div>
      </div>
    </div>
  );
}

function RezKart({ r, karada, alanRenk, onGuncelle, onKaraEkle, onKaraCikar }) {
  const [acik,setAcik]=useState(false);
  const [duzAcik,setDuzAcik]=useState(false);
  const [aramaAcik,setAramaAcik]=useState(false);
  const gecmis=r.tarih<BUGUN;
  const aktif=!gecmis&&!["iptal","geldi","gelmedi"].includes(r.durum);

  return (
    <>
      <div style={{background:"#fff",borderRadius:12,border:r.arama?"1px solid #93c5fd":"1px solid #f1f5f9",overflow:"hidden",opacity:gecmis?.8:1,transition:"box-shadow .15s"}}>
        {r.arama&&(
          <div style={{background:"#eff6ff",padding:"5px 16px",display:"flex",alignItems:"center",gap:8,borderBottom:"1px solid #dbeafe"}}>
            <span style={{fontSize:11,color:"#1d4ed8",fontWeight:600}}>📞 Arama: {r.arama}</span>
            <button onClick={()=>onGuncelle(r.id,"_arama",null)} style={{marginLeft:"auto",background:"none",border:"none",color:"#93c5fd",cursor:"pointer",fontSize:14,padding:0}}>✕</button>
          </div>
        )}
        <div onClick={()=>setAcik(a=>!a)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",cursor:"pointer"}}>
          <div style={{width:2,height:36,borderRadius:2,flexShrink:0,background:alanRenk||"#e2e8f0"}}/>
          <div style={{minWidth:44,textAlign:"center"}}>
            <div style={{fontSize:17,fontWeight:700,color:gecmis?"#94a3b8":"#0f172a",lineHeight:1,letterSpacing:-.5}}>{r.saat}</div>
            <div style={{fontSize:10,color:"#cbd5e1",marginTop:2,letterSpacing:.3}}>{r.kisi} kişi</div>
          </div>
          <div style={{width:1,height:30,background:"#f1f5f9",flexShrink:0}}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:2}}>
              <span style={{fontSize:13,fontWeight:600,color:gecmis?"#94a3b8":"#0f172a",letterSpacing:-.2}}>{r.ad}</span>
              {karada&&<span style={{fontSize:10,background:"#fff1f2",color:"#be123c",padding:"2px 7px",borderRadius:6,fontWeight:700}}>⛔</span>}
            </div>
            {r.not&&<div style={{fontSize:11,color:"#94a3b8",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",letterSpacing:.1}}>{r.not}</div>}
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4,flexShrink:0}}>
            <Etiket durum={r.durum}/>
            <span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:8,background:(KR[r.kanal]||"#94a3b8")+"18",color:KR[r.kanal]||"#94a3b8",letterSpacing:.3}}>{KA[r.kanal]||"?"}</span>
          </div>
          <span style={{color:"#cbd5e1",fontSize:11,marginLeft:4}}>{acik?"▲":"▼"}</span>
        </div>

        {acik&&(
          <div style={{borderTop:"1px solid #f8fafc",padding:"14px 16px",background:"#fafafa",display:"flex",flexDirection:"column",gap:14}}>
            <div>
              <div style={bB}>İletişim</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <a href={"tel:"+r.tel} style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",background:"#fff",border:"1px solid #e2e8f0",borderRadius:8,fontSize:12,fontWeight:600,color:"#0f172a",textDecoration:"none"}}>📞 {r.tel}</a>
                <a href={"https://wa.me/"+r.tel.replace(/\D/g,"")} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:8,fontSize:12,fontWeight:600,color:"#15803d",textDecoration:"none"}}>WhatsApp</a>
                <button onClick={()=>setAramaAcik(true)} style={{display:"flex",alignItems:"center",gap:5,padding:"8px 14px",background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:8,fontSize:12,fontWeight:600,color:"#1d4ed8",cursor:"pointer",fontFamily:"inherit"}}>{r.arama?"🔔 Düzenle":"🔔 Hatırlatıcı"}</button>
              </div>
            </div>

            <div style={{background:"#fff",borderRadius:10,border:"1px solid #f1f5f9",padding:"12px 14px"}}>
              <div style={bB}>Rezervasyon Bilgisi</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 20px"}}>
                {[["Tarih",tarihYaz(r.tarih)],["Saat",r.saat],["Kişi",r.kisi+" kişi"],["Kod",r.kod]].map(([k,v])=>(
                  <div key={k}><div style={{fontSize:10,color:"#94a3b8",letterSpacing:.3}}>{k}</div><div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginTop:2}}>{v}</div></div>
                ))}
              </div>
              {r.not&&<div style={{marginTop:10,paddingTop:10,borderTop:"1px solid #f8fafc",fontSize:12,color:"#475569"}}>📝 {r.not}</div>}
            </div>

            {aktif&&(
              <div>
                <div style={bB}>İşlem</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {r.durum==="bekliyor"&&<button onClick={()=>onGuncelle(r.id,"durum","onaylı")} style={isB("#f0fdf4","#15803d","#bbf7d0")}>✓ Onayla</button>}
                  {r.durum==="onaylı"&&<button onClick={()=>onGuncelle(r.id,"durum","geldi")} style={isB("#f0fdf4","#15803d","#bbf7d0")}>✓ Geldi</button>}
                  <button onClick={()=>onGuncelle(r.id,"durum","gelmedi")} style={isB("#fffbeb","#b45309","#fde68a")}>✗ Gelmedi</button>
                  <button onClick={()=>onGuncelle(r.id,"durum","iptal")} style={isB("#fff1f2","#be123c","#fecdd3")}>İptal</button>
                  <button onClick={()=>setDuzAcik(true)} style={isB("#f8fafc","#475569","#e2e8f0")}>✏️ Düzenle</button>
                </div>
              </div>
            )}

            <div>
              <div style={bB}>Müşteri</div>
              {!karada
                ?<button onClick={()=>onKaraEkle(r.tel,r.ad)} style={isB("#fff1f2","#be123c","#fecdd3",true)}>⛔ Kara Listeye Al</button>
                :<button onClick={()=>onKaraCikar(r.tel)} style={isB("#f8fafc","#64748b","#e2e8f0",true)}>Listeden Çıkar</button>
              }
            </div>
          </div>
        )}
      </div>
      {duzAcik&&<DuzenleModal rez={r} onKapat={()=>setDuzAcik(false)} onKaydet={y=>{onGuncelle(r.id,"duzenle",y);setDuzAcik(false);}}/>}
      {aramaAcik&&<AramaModal rez={r} onKapat={()=>setAramaAcik(false)} onKaydet={z=>{onGuncelle(r.id,"_arama",z);setAramaAcik(false);}}/>}
    </>
  );
}

const isB=(bg,c,b,kucuk=false)=>({background:bg,color:c,border:"1px solid "+b,padding:kucuk?"5px 12px":"8px 16px",borderRadius:8,fontSize:kucuk?11:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",letterSpacing:.2});

function Ozet({ rezler, gecmis }) {
  const s = gecmis
    ? [{ad:"Geldi",d:rezler.filter(r=>r.durum==="geldi").length,r:"#15803d"},{ad:"Gelmedi",d:rezler.filter(r=>r.durum==="gelmedi").length,r:"#be123c"},{ad:"İptal",d:rezler.filter(r=>r.durum==="iptal").length,r:"#cbd5e1"},{ad:"Misafir",d:rezler.filter(r=>r.durum==="geldi").reduce((t,r)=>t+r.kisi,0),r:"#1d4ed8"}]
    : [{ad:"Onaylı",d:rezler.filter(r=>r.durum==="onaylı").length,r:"#15803d"},{ad:"Bekliyor",d:rezler.filter(r=>r.durum==="bekliyor").length,r:"#b45309"},{ad:"Misafir",d:rezler.filter(r=>["onaylı","bekliyor"].includes(r.durum)).reduce((t,r)=>t+r.kisi,0),r:"#1d4ed8"},{ad:"İptal",d:rezler.filter(r=>r.durum==="iptal").length,r:"#cbd5e1"}];
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
      {s.map(x=>(
        <div key={x.ad} style={{background:"#fff",borderRadius:12,padding:"14px 16px",border:"1px solid #f1f5f9",textAlign:"center"}}>
          <div style={{fontSize:26,fontWeight:700,color:x.d>0?x.r:"#e2e8f0",letterSpacing:-1}}>{x.d}</div>
          <div style={{fontSize:10,color:"#94a3b8",marginTop:4,letterSpacing:.5,textTransform:"uppercase",fontWeight:600}}>{x.ad}</div>
        </div>
      ))}
    </div>
  );
}

function TarihNav({ secili, onChange, rezervasyonlar }) {
  const gs=useMemo(()=>new Set(rezervasyonlar.map(r=>r.tarih)),[rezervasyonlar]);
  const gl=useMemo(()=>Array.from({length:22},(_,i)=>{const d=new Date(BUGUN);d.setDate(d.getDate()+(i-7));return d.toISOString().slice(0,10);}),[]);
  return (
    <div style={{display:"flex",gap:4,overflowX:"auto",paddingBottom:4,scrollbarWidth:"none"}} ref={el=>{if(el&&!el._s){el.scrollLeft=el.scrollWidth*0.32;el._s=true;}}}>
      {gl.map(t=>{
        const g=t<BUGUN,b=t===BUGUN,s=t===secili,dot=gs.has(t);
        return (
          <button key={t} onClick={()=>onChange(t)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"8px 10px",borderRadius:10,cursor:"pointer",minWidth:48,flexShrink:0,fontFamily:"inherit",background:s?"#0f172a":b?"#f1f5f9":"transparent",border:s?"none":b?"1px solid #e2e8f0":"1px solid transparent",transition:"all .1s"}}>
            <span style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:.8,color:s?"rgba(255,255,255,.4)":g?"#cbd5e1":"#94a3b8"}}>{new Date(t).toLocaleDateString("tr-TR",{weekday:"short"})}</span>
            <span style={{fontSize:16,fontWeight:700,letterSpacing:-.5,color:s?"#fff":g?"#cbd5e1":b?"#0f172a":"#475569"}}>{new Date(t).getDate()}</span>
            <span style={{width:4,height:4,borderRadius:"50%",background:s?"rgba(255,255,255,.35)":dot?"#0ea5e9":"transparent"}}/>
          </button>
        );
      })}
    </div>
  );
}

function EskalasyonKutusu({ eskl, onKapat }) {
  const [acik,setAcik]=useState(null);
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,.6)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onKapat}>
      <div style={{background:"#fff",borderRadius:16,width:"100%",maxWidth:520,maxHeight:"85vh",display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 25px 50px rgba(0,0,0,.2)"}} onClick={e=>e.stopPropagation()}>
        <div style={{padding:"20px 24px",borderBottom:"1px solid #f1f5f9",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div style={{fontWeight:700,fontSize:16,color:"#0f172a",letterSpacing:-.3}}>Müdahale Bekleyen Konuşmalar</div><div style={{fontSize:12,color:"#94a3b8",marginTop:3}}>Personel müdahalesi gerekiyor</div></div>
          <button onClick={onKapat} style={{background:"none",border:"none",fontSize:20,color:"#94a3b8",cursor:"pointer",padding:0}}>✕</button>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:"16px 24px",display:"flex",flexDirection:"column",gap:10}}>
          {eskl.map(e=>(
            <div key={e.id} style={{border:"1px solid #f1f5f9",borderRadius:12,overflow:"hidden"}}>
              <div onClick={()=>setAcik(acik===e.id?null:e.id)} style={{padding:"14px 16px",cursor:"pointer",background:"#fafafa",display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontWeight:600,fontSize:14,color:"#0f172a"}}>{e.ad}</span>
                    <span style={{fontSize:10,background:(KR[e.kanal]||"#94a3b8")+"18",color:KR[e.kanal]||"#94a3b8",padding:"2px 8px",borderRadius:8,fontWeight:700,letterSpacing:.3}}>{KA[e.kanal]||e.kanal}</span>
                  </div>
                  <div style={{fontSize:12,color:"#64748b"}}>{e.sebep}</div>
                  <div style={{fontSize:11,color:"#94a3b8",fontFamily:"monospace",marginTop:3}}>{e.tel}</div>
                </div>
                <span style={{color:"#cbd5e1",fontSize:11}}>{acik===e.id?"▲":"▼"}</span>
              </div>
              {acik===e.id&&(
                <div style={{borderTop:"1px solid #f8fafc"}}>
                  <div style={{padding:"12px 16px",display:"flex",flexDirection:"column",gap:8,background:"#fff"}}>
                    {e.mesajlar.map((m,i)=>(
                      <div key={i} style={{display:"flex",justifyContent:m.taraf==="musteri"?"flex-end":"flex-start"}}>
                        <div style={{maxWidth:"80%",padding:"10px 14px",borderRadius:12,background:m.taraf==="musteri"?"#0f172a":"#f8fafc",color:m.taraf==="musteri"?"#fff":"#0f172a",fontSize:13,lineHeight:1.5,borderBottomRightRadius:m.taraf==="musteri"?2:12,borderBottomLeftRadius:m.taraf==="ai"?2:12}}>
                          <div style={{fontSize:9,marginBottom:4,color:m.taraf==="musteri"?"rgba(255,255,255,.4)":"#94a3b8",letterSpacing:.5,textTransform:"uppercase"}}>{m.taraf==="musteri"?"Müşteri":"AI"} · {m.saat}</div>
                          {m.metin}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{padding:"12px 16px",borderTop:"1px solid #f8fafc",background:"#fafafa",display:"flex",gap:8}}>
                    <a href={"tel:"+e.tel} style={{padding:"8px 14px",background:"#fff",border:"1px solid #e2e8f0",borderRadius:8,fontSize:12,fontWeight:600,color:"#0f172a",textDecoration:"none"}}>📞 Ara</a>
                    <a href={"https://wa.me/"+e.tel.replace(/\D/g,"")} target="_blank" rel="noreferrer" style={{padding:"8px 14px",background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:8,fontSize:12,fontWeight:600,color:"#15803d",textDecoration:"none"}}>WhatsApp</a>
                    <button style={{padding:"8px 14px",background:"#eff6ff",border:"1px solid #bfdbfe",borderRadius:8,fontSize:12,fontWeight:600,color:"#1d4ed8",cursor:"pointer",fontFamily:"inherit"}}>✓ Çözüldü</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── YENİ REZERVASYON MODALI ──────────────────────────────────────────────────
function YeniRezModal({ onKaydet, onKapat }) {
  const SAATLER = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30",
    "13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30",
    "19:00","19:30","20:00","20:30","21:00","21:30","22:00","22:30"];

  const [ad,    setAd]    = useState("");
  const [tel,   setTel]   = useState("");
  const [tarih, setTarih] = useState(BUGUN);
  const [saat,  setSaat]  = useState("19:00");
  const [kisi,  setKisi]  = useState(2);
  const [alan,  setAlan]  = useState("deniz");
  const [not_,  setNot]   = useState("");
  const [kanal, setKanal] = useState("telefon");

  const INP = {
    padding:"10px 14px", border:"1px solid #e2e8f0", borderRadius:8,
    fontSize:13, outline:"none", fontFamily:"inherit",
    width:"100%", boxSizing:"border-box", background:"#fff", color:"#0f172a",
  };

  const kaydet = () => {
    if (!ad || !tel) return;
    onKaydet({
      id: "r" + Date.now(),
      kod: Math.random().toString(36).slice(2,8).toUpperCase(),
      ad, tel, tarih, saat, kisi,
      alan: alan === "yedek" ? null : alan,
      not: not_,
      kanal,
      durum: "onaylı",
      arama: null,
    });
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,.6)", zIndex:200,
      display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}
      onClick={onKapat}>
      <div style={{ background:"#fff", borderRadius:16, width:420, padding:"28px",
        maxHeight:"92vh", overflowY:"auto", boxShadow:"0 25px 50px rgba(0,0,0,.2)" }}
        onClick={e=>e.stopPropagation()}>

        <div style={{ fontSize:17, fontWeight:700, color:"#0f172a", marginBottom:4, letterSpacing:-.3 }}>
          Yeni Rezervasyon
        </div>
        <div style={{ fontSize:12, color:"#94a3b8", marginBottom:24, letterSpacing:.2 }}>
          Manuel olarak rezervasyon ekle
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* Ad */}
          <div>
            <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Ad Soyad *</label>
            <input value={ad} onChange={e=>setAd(e.target.value)} placeholder="Müşteri adı" style={INP}/>
          </div>

          {/* Telefon */}
          <div>
            <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Telefon *</label>
            <input value={tel} onChange={e=>setTel(e.target.value)} placeholder="+905xxxxxxxxx" style={INP}/>
          </div>

          {/* Tarih + Saat yan yana */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Tarih</label>
              <input type="date" value={tarih} onChange={e=>setTarih(e.target.value)} style={INP}/>
            </div>
            <div>
              <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Saat</label>
              <select value={saat} onChange={e=>setSaat(e.target.value)} style={{...INP, cursor:"pointer"}}>
                {SAATLER.map(s=><option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Kişi + Kanal yan yana */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div>
              <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Kişi Sayısı</label>
              <select value={kisi} onChange={e=>setKisi(Number(e.target.value))} style={{...INP, cursor:"pointer"}}>
                {[1,2,3,4,5,6,7,8,9,10,12,14,16,18,20].map(n=><option key={n} value={n}>{n} kişi</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Kanal</label>
              <select value={kanal} onChange={e=>setKanal(e.target.value)} style={{...INP, cursor:"pointer"}}>
                <option value="telefon">📞 Telefon</option>
                <option value="whatsapp">💬 WhatsApp</option>
                <option value="web">🌐 Web</option>
                <option value="admin">👤 Manuel</option>
              </select>
            </div>
          </div>

          {/* Alan */}
          <div>
            <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:8, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Oturma Alanı</label>
            <div style={{ display:"flex", gap:6 }}>
              {[{v:"deniz",l:"🌊 Deniz"},{v:"bahce",l:"🌿 Bahçe"},{v:"bar",l:"🍸 Bar"},{v:"yedek",l:"📋 Yedek"}].map(o=>(
                <button key={o.v} onClick={()=>setAlan(o.v)} style={{
                  flex:1, padding:"9px 4px", borderRadius:8, cursor:"pointer",
                  fontSize:11, fontWeight:600, fontFamily:"inherit", border:"1px solid",
                  borderColor:alan===o.v?"#0f172a":"#e2e8f0",
                  background:alan===o.v?"#0f172a":"#f8fafc",
                  color:alan===o.v?"#fff":"#64748b" }}>
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          {/* Not */}
          <div>
            <label style={{ fontSize:11, color:"#64748b", display:"block", marginBottom:6, fontWeight:700, letterSpacing:.5, textTransform:"uppercase" }}>Not</label>
            <textarea value={not_} onChange={e=>setNot(e.target.value)}
              placeholder="Özel istek, not..." rows={2}
              style={{...INP, resize:"none", lineHeight:1.5}}/>
          </div>
        </div>

        <div style={{ display:"flex", gap:10, marginTop:24 }}>
          <button onClick={onKapat} style={{ flex:1, padding:"12px", background:"#f8fafc",
            color:"#64748b", border:"1px solid #e2e8f0", borderRadius:8,
            fontSize:13, cursor:"pointer", fontFamily:"inherit", fontWeight:600 }}>
            Vazgeç
          </button>
          <button onClick={kaydet} disabled={!ad||!tel}
            style={{ flex:2, padding:"12px",
              background: ad&&tel ? "#0f172a" : "#e2e8f0",
              color: ad&&tel ? "#fff" : "#94a3b8",
              border:"none", borderRadius:8, fontSize:13, fontWeight:700,
              cursor: ad&&tel ? "pointer" : "default", fontFamily:"inherit", letterSpacing:.2 }}>
            Rezervasyon Ekle
          </button>
        </div>
      </div>
    </div>
  );
}

function KaraListeSayfasi({ liste, onCikar, onEkle }) {
  const [yeni,setYeni]=useState(false);
  const [tel,setTel]=useState(""); const [ad,setAd]=useState(""); const [sebep,setSebep]=useState("");
  const INP={padding:"10px 14px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",fontFamily:"inherit",width:"100%",boxSizing:"border-box",color:"#0f172a"};
  return (
    <div>
      <div style={{marginBottom:24}}>
        <div style={{fontSize:18,fontWeight:700,color:"#0f172a",letterSpacing:-.5,marginBottom:4}}>⛔ Kara Liste</div>
        <div style={{fontSize:13,color:"#94a3b8",lineHeight:1.6}}>Bu müşteriler rezervasyon yapmak istediğinde AI otomatik reddeder ve sizi bilgilendirir.</div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:14}}>
        {liste.length===0
          ?<div style={{background:"#fff",borderRadius:12,padding:"48px",border:"1px solid #f1f5f9",textAlign:"center",color:"#94a3b8",fontSize:13}}>Kara listede kimse yok.</div>
          :liste.map(k=>(
            <div key={k.id} style={{background:"#fff",borderRadius:12,padding:"16px",border:"1px solid #f1f5f9",display:"flex",gap:14,alignItems:"flex-start"}}>
              <div style={{width:42,height:42,borderRadius:"50%",background:"#fff1f2",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>⛔</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:600,fontSize:14,color:"#0f172a",marginBottom:2}}>{k.ad}</div>
                <div style={{fontSize:12,color:"#94a3b8",fontFamily:"monospace",marginBottom:6}}>{k.tel}</div>
                {k.sebep&&<div style={{fontSize:12,color:"#475569",background:"#fafafa",padding:"5px 10px",borderRadius:6,display:"inline-block"}}>📝 {k.sebep}</div>}
                <div style={{fontSize:10,color:"#cbd5e1",marginTop:8,letterSpacing:.3}}>Eklenme: {k.tarih}</div>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                <a href={"tel:"+k.tel} style={{padding:"7px 12px",background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:8,fontSize:12,color:"#0f172a",textDecoration:"none",fontWeight:600,textAlign:"center"}}>📞 Ara</a>
                <button onClick={()=>onCikar(k.id)} style={{padding:"7px 12px",background:"transparent",border:"1px solid #e2e8f0",borderRadius:8,fontSize:12,color:"#94a3b8",cursor:"pointer",fontFamily:"inherit"}}>Çıkar</button>
              </div>
            </div>
          ))
        }
      </div>
      {!yeni
        ?<button onClick={()=>setYeni(true)} style={{width:"100%",padding:"12px",background:"#fff",border:"1px dashed #e2e8f0",borderRadius:10,fontSize:13,color:"#94a3b8",cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>+ Manuel Ekle</button>
        :<div style={{background:"#fff",borderRadius:12,padding:"16px",border:"1px solid #e2e8f0",display:"flex",flexDirection:"column",gap:10}}>
          <input value={tel} onChange={e=>setTel(e.target.value)} placeholder="Telefon (+905...)" style={INP}/>
          <input value={ad}  onChange={e=>setAd(e.target.value)}  placeholder="Ad Soyad" style={INP}/>
          <input value={sebep} onChange={e=>setSebep(e.target.value)} placeholder="Sebep" style={INP}/>
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>{setYeni(false);setTel("");setAd("");setSebep("");}} style={{flex:1,padding:"10px",background:"#f8fafc",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Vazgeç</button>
            <button onClick={()=>{if(!tel||!ad)return;onEkle({tel,ad,sebep});setYeni(false);setTel("");setAd("");setSebep("");}} style={{flex:2,padding:"10px",background:"#be123c",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Kara Listeye Ekle</button>
          </div>
        </div>
      }
    </div>
  );
}

function KaraModal({ ad, tel, onOnayla, onKapat }) {
  const [sebep,setSebep]=useState("");
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onKapat}>
      <div style={{background:"#fff",borderRadius:16,width:360,padding:"28px",boxShadow:"0 25px 50px rgba(0,0,0,.15)"}} onClick={e=>e.stopPropagation()}>
        <div style={{fontSize:16,fontWeight:700,color:"#0f172a",marginBottom:4,letterSpacing:-.3}}>Kara Listeye Al</div>
        <div style={{fontSize:12,color:"#94a3b8",marginBottom:20}}>{ad} · {tel}</div>
        <div style={{background:"#fff1f2",borderRadius:10,padding:"12px 14px",fontSize:12,color:"#be123c",marginBottom:20,lineHeight:1.6,border:"1px solid #fecdd3"}}>Bu müşteri bir daha rezervasyon yapmak istediğinde AI otomatik reddeder ve sizi uyarır.</div>
        <input value={sebep} onChange={e=>setSebep(e.target.value)} placeholder="Sebep (örn: 2 kez gelmedi)"
          style={{padding:"10px 14px",border:"1px solid #e2e8f0",borderRadius:8,fontSize:13,outline:"none",fontFamily:"inherit",width:"100%",boxSizing:"border-box",marginBottom:20,color:"#0f172a"}}/>
        <div style={{display:"flex",gap:8}}>
          <button onClick={onKapat} style={{flex:1,padding:"11px",background:"#f8fafc",color:"#64748b",border:"1px solid #e2e8f0",borderRadius:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Vazgeç</button>
          <button onClick={()=>onOnayla(sebep)} style={{flex:2,padding:"11px",background:"#be123c",color:"#fff",border:"none",borderRadius:8,fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Kara Listeye Al</button>
        </div>
      </div>
    </div>
  );
}

function Giris({ onGiris }) {
  const [kul,setKul]=useState(""); const [sif,setSif]=useState(""); const [hata,setHata]=useState("");
  const giris=()=>kul==="miam_admin"&&sif==="Miam2026!"?onGiris():setHata("Kullanıcı adı veya şifre hatalı.");
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0f172a",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"}}>
      <div style={{width:360,padding:"0 24px"}}>
        <div style={{textAlign:"center",marginBottom:40}}>
          <MiamLogo height={52} color="rgba(255,255,255,0.92)"/>
          <div style={{fontSize:11,color:"rgba(255,255,255,.3)",letterSpacing:2,textTransform:"uppercase"}}>Yönetim Paneli</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <input value={kul} onChange={e=>setKul(e.target.value)} placeholder="Kullanıcı adı"
            style={{padding:"13px 16px",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,fontSize:14,outline:"none",fontFamily:"inherit",color:"#fff"}}/>
          <input type="password" value={sif} onChange={e=>setSif(e.target.value)} onKeyDown={e=>e.key==="Enter"&&giris()} placeholder="Şifre"
            style={{padding:"13px 16px",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.1)",borderRadius:10,fontSize:14,outline:"none",fontFamily:"inherit",color:"#fff"}}/>
          {hata&&<div style={{fontSize:12,color:"#f87171",textAlign:"center"}}>{hata}</div>}
          <button onClick={giris} style={{padding:"13px",background:"#fff",color:"#0f172a",border:"none",borderRadius:10,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginTop:4,letterSpacing:.2}}>Giriş Yap</button>
        </div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.2)",textAlign:"center",marginTop:24}}>Demo: miam_admin / Miam2026!</div>
      </div>
    </div>
  );
}

function AlanSayfasi({ alan, rezler, gecmis, karaPhones, onGuncelle, onKaraEkle, onKaraCikar }) {
  const liste = rezler.filter(r=>r.alan===alan.id).sort((a,b)=>a.saat.localeCompare(b.saat));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:14}}>
      <div style={{background:"#fff",borderRadius:12,border:"1px solid "+alan.border,padding:"16px 20px"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
          <span style={{fontSize:18}}>{alan.ikon}</span>
          <span style={{fontSize:14,fontWeight:700,color:alan.renk,letterSpacing:-.2}}>{alan.ad}</span>
          <span style={{fontSize:11,background:alan.bg,color:alan.renk,padding:"3px 10px",borderRadius:20,fontWeight:700,border:"1px solid "+alan.border,letterSpacing:.2}}>
            {liste.filter(r=>!["iptal","gelmedi"].includes(r.durum)).length} aktif
          </span>
        </div>
        <Ozet rezler={liste} gecmis={gecmis}/>
      </div>
      {liste.length===0
        ?<div style={{background:"#fff",borderRadius:12,border:"1px solid #f1f5f9",padding:"60px",textAlign:"center",color:"#94a3b8"}}>
          <div style={{fontSize:28,marginBottom:10}}>{alan.ikon}</div>
          <div style={{fontSize:13}}>Bu gün için rezervasyon yok.</div>
        </div>
        :liste.map(r=>(
          <RezKart key={r.id} r={r} karada={karaPhones.has(r.tel)} alanRenk={alan.renk}
            onGuncelle={onGuncelle} onKaraEkle={onKaraEkle} onKaraCikar={onKaraCikar}/>
        ))
      }
    </div>
  );
}

export default function App() {
  const [giris,   setGiris]   = useState(false);
  const [sayfa,   setSayfa]   = useState("deniz");
  const [tarih,   setTarih]   = useState(BUGUN);
  const [rezler,  setRezler]  = useState(DEMO_REZ);
  const [eskl]                 = useState(DEMO_ESKL);
  const [kara,    setKara]    = useState(DEMO_KARA);
  const [modal,   setModal]   = useState(null);
  const [eskAcik, setEskAcik] = useState(false);
  const [yeniRez, setYeniRez] = useState(false);

  const karaPhones=useMemo(()=>new Set(kara.map(k=>k.tel)),[kara]);
  const gunRez=rezler.filter(r=>r.tarih===tarih);
  const gecmis=tarih<BUGUN;

  const guncelle=(id,alan,deger)=>setRezler(prev=>prev.map(r=>{
    if(r.id!==id)return r;
    if(alan==="durum")  return{...r,durum:deger};
    if(alan==="_arama") return{...r,arama:deger};
    if(alan==="duzenle")return{...r,...deger};
    return r;
  }));

  const karaEkleModal=(tel,ad)=>setModal({tel,ad});
  const karaOnayla=sebep=>{const{tel,ad}=modal;setKara(prev=>[...prev.filter(k=>k.tel!==tel),{id:"k"+Date.now(),ad,tel,sebep,tarih:BUGUN}]);setModal(null);};

  if(!giris) return <Giris onGiris={()=>setGiris(true)}/>;

  const NAV=[
    ...ALANLAR.map(a=>({id:a.id===null?"yedek":a.id,ad:a.ikon+" "+a.ad,alanId:a.id,sayi:gunRez.filter(r=>r.alan===a.id&&!["iptal","gelmedi"].includes(r.durum)).length})),
    {id:"kara-liste",ad:"⛔ Kara Liste",alanId:"kara-liste",sayi:kara.length},
  ];
  const aktifAlan=ALANLAR.find(a=>(a.id===null?"yedek":a.id)===sayfa);

  return (
    <div style={{minHeight:"100vh",background:"#f8fafc",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif"}}>

      {/* Header */}
      <div style={{background:"#0f172a",borderBottom:"1px solid rgba(255,255,255,.06)"}}>
        <div style={{maxWidth:720,margin:"0 auto",padding:"0 20px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:14,paddingBottom:0}}>
            <MiamLogo height={30} color="rgba(255,255,255,0.85)"/>
            <div style={{display:"flex",alignItems:"center",gap:10,paddingBottom:14}}>
              {eskl.length>0&&(
                <button onClick={()=>setEskAcik(true)} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",background:"rgba(251,191,36,.15)",color:"#fbbf24",border:"1px solid rgba(251,191,36,.3)",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",letterSpacing:.2}}>
                  ⚠️ {eskl.length} konuşma
                </button>
              )}
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"#22c55e",display:"inline-block"}}/>
                <span style={{color:"rgba(255,255,255,.3)",fontSize:11,letterSpacing:.5}}>DEMO</span>
              </div>
              <button onClick={()=>setYeniRez(true)} style={{
                background:"#fff", color:"#0f172a", border:"none",
                padding:"7px 16px", borderRadius:8, cursor:"pointer",
                fontSize:12, fontFamily:"inherit", fontWeight:700, letterSpacing:.2 }}>
                + Rezervasyon Ekle
              </button>
              <button onClick={()=>setGiris(false)} style={{background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",color:"rgba(255,255,255,.4)",padding:"6px 12px",borderRadius:8,cursor:"pointer",fontSize:11,fontFamily:"inherit",letterSpacing:.3}}>Çıkış</button>
            </div>
          </div>

          {/* Sekmeler */}
          <div style={{display:"flex",gap:1,overflowX:"auto",scrollbarWidth:"none",marginTop:8}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setSayfa(n.id)} style={{
                padding:"10px 16px",border:"none",cursor:"pointer",fontFamily:"inherit",
                background:sayfa===n.id?"#f8fafc":"transparent",
                color:sayfa===n.id?"#0f172a":"rgba(255,255,255,.45)",
                fontSize:12,fontWeight:sayfa===n.id?700:500,
                borderRadius:"8px 8px 0 0",whiteSpace:"nowrap",
                display:"flex",alignItems:"center",gap:7,
                letterSpacing:.1,transition:"all .15s"}}>
                {n.ad}
                {n.sayi>0&&(
                  <span style={{fontSize:10,fontWeight:700,padding:"1px 7px",borderRadius:10,
                    background:sayfa===n.id?"#0f172a":"rgba(255,255,255,.15)",
                    color:sayfa===n.id?"#fff":"rgba(255,255,255,.6)"}}>
                    {n.sayi}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{maxWidth:720,margin:"0 auto",padding:"20px 20px",display:"flex",flexDirection:"column",gap:16}}>

        {sayfa!=="kara-liste"&&(
          <div style={{background:"#fff",borderRadius:12,border:"1px solid #f1f5f9",padding:"16px 20px"}}>
            <div style={bB}>Tarih Seç</div>
            <TarihNav secili={tarih} onChange={t=>setTarih(t)} rezervasyonlar={rezler}/>
            <div style={{display:"flex",alignItems:"center",gap:10,marginTop:10}}>
              <div style={{fontSize:14,fontWeight:600,color:"#0f172a",letterSpacing:-.3}}>
                {new Date(tarih).toLocaleDateString("tr-TR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
              </div>
              {gecmis&&<span style={{fontSize:10,background:"#f8fafc",color:"#94a3b8",padding:"3px 10px",borderRadius:10,fontWeight:700,border:"1px solid #e2e8f0",letterSpacing:.3}}>GEÇMİŞ</span>}
              {tarih===BUGUN&&<span style={{fontSize:10,background:"#eff6ff",color:"#1d4ed8",padding:"3px 10px",borderRadius:10,fontWeight:700,border:"1px solid #bfdbfe",letterSpacing:.3}}>BUGÜN</span>}
            </div>
          </div>
        )}

        {sayfa==="kara-liste"
          ?<KaraListeSayfasi liste={kara} onCikar={id=>setKara(p=>p.filter(k=>k.id!==id))} onEkle={({tel,ad,sebep})=>setKara(prev=>[...prev.filter(k=>k.tel!==tel),{id:"k"+Date.now(),ad,tel,sebep,tarih:BUGUN}])}/>
          :aktifAlan?<AlanSayfasi alan={aktifAlan} rezler={gunRez} gecmis={gecmis} karaPhones={karaPhones} onGuncelle={guncelle} onKaraEkle={karaEkleModal} onKaraCikar={tel=>setKara(prev=>prev.filter(k=>k.tel!==tel))}/>:null
        }
      </div>

      {yeniRez && (
        <YeniRezModal
          onKapat={() => setYeniRez(false)}
          onKaydet={r => { setRezler(prev => [...prev, r]); setYeniRez(false); }}
        />
      )}
      {eskAcik&&<EskalasyonKutusu eskl={eskl} onKapat={()=>setEskAcik(false)}/>}
      {modal&&<KaraModal ad={modal.ad} tel={modal.tel} onOnayla={karaOnayla} onKapat={()=>setModal(null)}/>}
    </div>
  );
}
