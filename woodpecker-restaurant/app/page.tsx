"use client";

import { useEffect, useState } from "react";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --midnight:#1a2018;--forest:#243320;--sage:#3d5c38;
      --oak:#c8a97e;--oak-l:#e8d5b4;--cream:#f5ede0;
      --amber:#d4843e;--amber-s:#e8a85a;
    }
    html{scroll-behavior:smooth}
    body{background:var(--midnight);color:var(--cream);font-family:'Inter',sans-serif;overflow-x:hidden}
    .serif{font-family:'Playfair Display',serif}
    @keyframes kb{0%{transform:scale(1) translate(0,0)}50%{transform:scale(1.07) translate(-1%,1%)}100%{transform:scale(1) translate(0,0)}}
    .kb{animation:kb 20s ease-in-out infinite}
    @keyframes fu{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
    .fu{animation:fu 1.2s cubic-bezier(.22,1,.36,1) both}
    .d1{animation-delay:.25s}.d2{animation-delay:.5s}.d3{animation-delay:.75s}.d4{animation-delay:1s}
    .rev{opacity:0;transform:translateY(36px);transition:opacity .85s ease,transform .85s ease}
    .rev.in{opacity:1;transform:translateY(0)}
    ::-webkit-scrollbar{width:4px}
    ::-webkit-scrollbar-track{background:var(--midnight)}
    ::-webkit-scrollbar-thumb{background:var(--sage);border-radius:2px}
    .img-zoom{transition:transform .7s ease}
    .img-zoom:hover{transform:scale(1.04)}
    .nav-a{font-size:.68rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(245,237,224,.6);text-decoration:none;transition:color .3s}
    .nav-a:hover{color:var(--oak)}
    .tab-btn{padding:9px 22px;border:none;cursor:pointer;font-size:.68rem;letter-spacing:.12em;text-transform:uppercase;font-family:'Inter',sans-serif;transition:all .3s}
    .phone-a{font-size:clamp(2.4rem,7vw,5.8rem);font-weight:400;display:block;letter-spacing:.03em;line-height:1.08;color:var(--oak);text-decoration:none;transition:color .3s;font-family:'Playfair Display',serif}
    .phone-a:hover{color:var(--amber-s)}
    @media(max-width:900px){.menu-grid{grid-template-columns:repeat(2,1fr)!important}}
    @media(max-width:600px){.menu-grid{grid-template-columns:1fr!important}.lawn-grid{grid-template-columns:1fr!important}.gallery-grid{grid-template-columns:1fr!important}.hero-title{font-size:2.4rem!important}}
  `}</style>
);

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".rev");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─── HERO ─────────────────────────────────────────────── */
const heroImgs = [
  "/unnamed.jpg",
  "/unnamed (1).jpg",
];

function Hero() {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCur((c) => (c + 1) % heroImgs.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <section style={{ position:"relative", height:"100svh", minHeight:580, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center" }}>
      {heroImgs.map((src, i) => (
        <div key={i} style={{ position:"absolute", inset:0, opacity:i===cur?1:0, transition:"opacity 2s ease", zIndex:0 }}>
          <img src={src} alt="" className={i===cur?"kb":""} style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center" }} />
        </div>
      ))}
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(26,32,24,.45) 0%,rgba(26,32,24,.7) 55%,rgba(26,32,24,.97) 100%)", zIndex:1 }} />
      <div style={{ position:"relative", zIndex:2, textAlign:"center", padding:"0 24px", maxWidth:820, width:"100%" }}>
        <p className="fu serif" style={{ fontSize:".65rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--oak)", marginBottom:"1.6rem", display:"flex", alignItems:"center", justifyContent:"center", gap:12 }}>
          <span style={{ display:"inline-block", width:48, height:1, background:"var(--oak)", opacity:.5 }} />
          Dehradun's Forest Dining Retreat
          <span style={{ display:"inline-block", width:48, height:1, background:"var(--oak)", opacity:.5 }} />
        </p>
        <h1 className="fu d1 serif hero-title" style={{ fontSize:"clamp(2.6rem,5.5vw,5.2rem)", fontWeight:500, lineHeight:1.1, color:"var(--cream)", letterSpacing:"-.01em", marginBottom:"1.4rem" }}>
          Woodpecker:<br /><em style={{ color:"var(--oak-l)", fontStyle:"italic" }}>Nature's Finest Table.</em>
        </h1>
        <p className="fu d2" style={{
          fontSize:"clamp(.78rem,1.6vw,.9rem)",
          color:"rgba(245,237,224,.5)",
          letterSpacing:".07em",
          marginBottom:"2.8rem",    // was 2.2rem
          borderBottom:"1px solid rgba(212,132,62,.3)",
          display:"inline-block",
          paddingBottom:3
        }}>
          Sahastradhara Road, Kewal Vihar, Dehradun
        </p>
        <div className="fu d3" style={{ display:"inline-flex", alignItems:"center", gap:10, background:"rgba(36,51,32,.72)", backdropFilter:"blur(8px)", border:"1px solid rgba(200,169,126,.22)", borderRadius:40, padding:"10px 22px" }}>
          <span style={{ color:"var(--amber-s)", fontSize:"1.1rem", letterSpacing:2 }}>★★★★★</span>
          <span style={{ fontSize:".75rem", color:"var(--oak-l)", letterSpacing:".06em" }}>4.4 · Google Reviews</span>
        </div>
      </div>
      <div className="fu d4" style={{ position:"absolute", bottom:28, right:28, zIndex:2, display:"flex", gap:8 }}>
        {heroImgs.map((_,i) => (
          <button key={i} onClick={()=>setCur(i)} style={{ height:7, width:i===cur?26:7, borderRadius:4, border:"none", cursor:"pointer", transition:"all .4s", background:i===cur?"var(--oak)":"rgba(200,169,126,.3)", padding:0 }} />
        ))}
      </div>
      <div className="fu d4" style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", zIndex:2, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
        <span style={{ fontSize:".58rem", letterSpacing:".2em", textTransform:"uppercase", color:"rgba(200,169,126,.4)" }}>Discover</span>
        <div style={{ width:1, height:44, background:"linear-gradient(to bottom,rgba(200,169,126,.4),transparent)" }} />
      </div>
    </section>
  );
}

/* ─── SENSORY ───────────────────────────────────────────── */
const pillars = [
  { num:"4.4", label:"Star Atmosphere", sub:"Consistently praised by guests for ambience and warmth." },
  { num:"∞",  label:"Green Serenity",   sub:"Lush foliage — a rare, breathable escape in Dehradun." },
  { num:"♡",  label:"Warm Hospitality", sub:"Staff celebrated for gracious, unhurried care." },
  { num:"♜",  label:"Curated Cuisine",  sub:"Four culinary traditions, one thoughtful menu." },
];

function Sensory() {
  return (
    <section style={{ background:"var(--forest)", padding:"110px 0", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", left:"50%", top:0, width:1, height:"100%", background:"linear-gradient(to bottom,transparent,rgba(200,169,126,.12),transparent)", pointerEvents:"none" }} />
      <div style={{ maxWidth:1180, margin:"0 auto", padding:"0 clamp(20px,4vw,48px)" }}>
        <div className="rev" style={{ textAlign:"center", marginBottom:64 }}>
          <p style={{ fontSize:".64rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--amber)", marginBottom:14 }}>The Woodpecker Experience</p>
          <h2 className="serif" style={{ fontSize:"clamp(1.9rem,3.8vw,3.4rem)", fontWeight:500, color:"var(--cream)", lineHeight:1.18 }}>
            Where Every Sense <em style={{ color:"var(--oak)", fontStyle:"italic" }}>Finds Its Rest.</em>
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:2 }}>
          {pillars.map((p,i) => (
            <div key={i} className="rev" style={{ transitionDelay:`${i*.1}s`, padding:"44px 32px", borderTop:"1px solid rgba(200,169,126,.1)", borderBottom:"1px solid rgba(200,169,126,.1)", background:i%2===0?"rgba(26,32,24,.5)":"rgba(36,51,32,.35)" }}>
              <div className="serif" style={{ fontSize:"2.6rem", color:"var(--oak)", marginBottom:10, fontWeight:400 }}>{p.num}</div>
              <div style={{ fontSize:".72rem", letterSpacing:".14em", textTransform:"uppercase", color:"var(--cream)", marginBottom:10 }}>{p.label}</div>
              <div style={{ fontSize:".84rem", color:"rgba(245,237,224,.48)", lineHeight:1.75 }}>{p.sub}</div>
            </div>
          ))}
        </div>
        <div className="rev" style={{ marginTop:72, paddingTop:28, borderTop:"1px solid rgba(200,169,126,.1)", textAlign:"center", maxWidth:600, marginLeft:"auto", marginRight:"auto" }}>
          <p className="serif" style={{ fontSize:"clamp(1.1rem,2vw,1.5rem)", fontStyle:"italic", color:"var(--oak-l)", lineHeight:1.65, opacity:.9 }}>
            "An oasis of calm on Sahastradhara Road — the kind of place you discover and keep to yourself."
          </p>
          <cite style={{ display:"block", marginTop:14, fontSize:".65rem", letterSpacing:".16em", textTransform:"uppercase", color:"var(--sage)", fontStyle:"normal" }}>— A Guest, Google Reviews</cite>
        </div>
      </div>
    </section>
  );
}

/* ─── MENU ──────────────────────────────────────────────── */
type MenuCat = { cat:string; icon:string; col:string; veg:string[]; nonveg:string[] };

const menuData: MenuCat[] = [
  { cat:"Starters & Snacks", icon:"🔥", col:"#c8843e",
    veg:["Spring Roll","Honey Chilli Potato","Veg Manchurian Dry","Crispy Corn","Golden Fried Baby Corn","Chilli Mushroom","Crispy Veg in Hot Garlic Sauce","Stuffed Mushroom in Hot Garlic Sauce","Chilli Paneer Dry","Singapuri Paneer Dry","Crispy Paneer in Tangy Sauce","Harabhara Kebab","Paneer Tikka","Paneer Achari Tikka","Paneer Pudina Tikka","Paneer Malai Tikka","Panneer Hari Mirch Tikka","Stuffed Mushroom","Veg Cutlet","Cheese Garlic Bread","Bruschetta Tomato"],
    nonveg:["Chilli Chicken","Honey Chilli Chicken","Chicken Wings (Hot Garlic/BBQ)","Drums of Heaven","Chicken Lollipop","Hot Garlic Chicken","Fried Chicken with Dips","Spicy Crispy Chicken","Chilly Fish","Chicken Tikka","Chicken Seekh Kebab","Chicken Pudina","Chicken Malai","Tandoori Chicken","Afghani Chicken","Kandhari Murg Tikka","Lahsuni Chicken Tikka","Kasturi Chicken Tikka","Chicken Peri Peri","Fish Fingers","Grilled Fish with Lemon Butter Sauce"] },
  { cat:"Dimsums", icon:"🥟", col:"#8b6f4e",
    veg:["Steam Momos","Cheese Momos","Fried Momos"],
    nonveg:["Steam Momos","Fried Momos","Devil Momos"] },
  { cat:"Soups", icon:"🍲", col:"#7a8c5e",
    veg:["Manchow","Sweet Corn","Lung Fung","Lemon Coriander","Cream of Tomato"],
    nonveg:["Manchow","Sweet Corn","Lung Fung","Lemon Coriander"] },
  { cat:"Salad & Papad", icon:"🥗", col:"#3d5c38",
    veg:["Masala Peanut","Green Salad","Peanut Chaat","Chinese Bhel","Plain Papad","Masala Papad"],
    nonveg:[] },
  { cat:"Indian Main Course", icon:"🪔", col:"#b85c30",
    veg:["Jeera Aloo","Dal Tadka","Dal Fry","Dal Makhani","Chana Masala","Rajma Masala","Mix Veg","Matar Mushroom","Veg Kohlapuri","Mushroom Masala","Mushroom Methi Malai","Veg Jalfrezi","Sabz Maloni"],
    nonveg:["Chicken Do Pyaaza","Rara Chicken","Chicken Curry","Chicken Changezi","Chicken Masala","Chicken Lababdar","Chicken Kali Mirch","Handi Chicken","Chicken Saagwala","Chicken Khurchan","Hari Mirch Keema","Butter Chicken","Murg Methi Malai","Rara Mutton","Mutton Masala","Mutton Saagwala","Fish Curry"] },
  { cat:"Chinese Main Course", icon:"🥢", col:"#9c7645",
    veg:["Chow Mein (Street Style)","Hakka Noodles","Garlic Noodles","Schezwan Noodles","Singaporian Noodles","Fried Rice","Veg Manchurian (Gravy)","Chilli Paneer (Gravy)","Singaporian Paneer (Gravy)","Triple Fried Rice"],
    nonveg:["Chow Mein (Street Style)","Hakka Noodles","Garlic Noodles","Schezwan Noodles","Singaporian Noodles","Fried Rice","Chilli Chicken (Gravy)","Triple Fried Rice"] },
  { cat:"Curd & Raita", icon:"🥛", col:"#5c7a6e",
    veg:["Plain Curd","Mix Veg Raita","Pineapple / Fruit Raita"],
    nonveg:[] },
  { cat:"Pizza", icon:"🍕", col:"#b85c38",
    veg:["Classic Margherita","Garden Fresh","Mexican Green","Cheese Corn","Paneer Tikka"],
    nonveg:["Chicken Delight","Chicken Tikka","BBQ Chicken"] },
  { cat:"Burgers", icon:"🍔", col:"#7a6c4e",
    veg:["Classic Veg","Aloo Tikki","Classic Cheese","Crispy Cottage Cheese"],
    nonveg:["Classic Chicken","Fried Chicken Burger (Perri-Perri / Spicy Mayo)"] },
  { cat:"Sandwiches & Wraps", icon:"🥪", col:"#4e6c5c",
    veg:["Classic Veg Sandwich","Paneer Tikka Sandwich","Ragda Pattice Grill Sandwich","Cottage Cheese Wrap"],
    nonveg:["Classic Chicken Sandwich","Chicken Tikka Sandwich","Mexican Egg Wrap","Chicken Tortilla Wrap"] },
  { cat:"Sizzlers", icon:"♨️", col:"#8c4e2e",
    veg:["Vegetable Patty","Pesto Cottage Cheese"],
    nonveg:["Chicken Patty","Demi Glazed Chicken","Grilled Fish"] },
  { cat:"Pasta", icon:"🍝", col:"#7a5c3e",
    veg:["Penne Arrabiata (Red Sauce)","Penne Alfredo (White Sauce)","Penne Rosettala (Pink Sauce)"],
    nonveg:["Penne Arrabiata (Red Sauce)","Penne Alfredo (White Sauce)","Penne Rosettala (Pink Sauce)"] },
  { cat:"Omelettes", icon:"🍳", col:"#8c7a3e",
    veg:["Plain Omelette","Masala Omelette","Cheese Omelette"],
    nonveg:[] },
  { cat:"Shakes & Beverages", icon:"🥤", col:"#5c7a8c",
    veg:["Oreo Shake","Banana Shake","Mango Shake","Blueberry Shake","Black Currant Shake","Brownie Shake","Mix Berry Shake","Mix Chocolate","Black Coffee","Cappuccino","Café Latte","Café Mocha","Caramel Coffee","Hazelnut Coffee","Vanilla Coffee","Hot Chocolate","Regular Chai","Masala Chai"],
    nonveg:[] },
];

function MenuSection() {
  const [tab, setTab] = useState<"all"|"veg"|"nonveg">("all");

  return (
    <section id="menu" style={{ background:"var(--midnight)", padding:"110px 0" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 clamp(20px,4vw,48px)" }}>
        {/* Header */}
        <div className="rev" style={{ textAlign:"center", marginBottom:52 }}>
          <p style={{ fontSize:".64rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--amber)", marginBottom:14 }}>Our Menu</p>
          <h2 className="serif" style={{ fontSize:"clamp(1.9rem,3.8vw,3.4rem)", fontWeight:500, color:"var(--cream)", lineHeight:1.18, marginBottom:32 }}>
            Every Craving,<br /><em style={{ color:"var(--oak)", fontStyle:"italic" }}>Perfectly Met.</em>
          </h2>
          {/* Filter */}
          <div style={{ display:"inline-flex", border:"1px solid rgba(200,169,126,.2)", borderRadius:4, overflow:"hidden" }}>
            {(["all","veg","nonveg"] as const).map((t) => (
              <button key={t} className="tab-btn" onClick={()=>setTab(t)} style={{
                background: tab===t ? "var(--oak)" : "transparent",
                color: tab===t ? "var(--midnight)" : "rgba(200,169,126,.7)",
                fontFamily:"'Inter',sans-serif",
              }}>
                {t==="all" ? "All" : t==="veg" ? "🟢 Veg" : "🔴 Non-Veg"}
              </button>
            ))}
          </div>
        </div>

        {/* Symmetric 3-col grid */}
        <div className="menu-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {menuData.map((cat, i) => {
            const sv = (tab==="all"||tab==="veg") && cat.veg.length>0;
            const sn = (tab==="all"||tab==="nonveg") && cat.nonveg.length>0;
            if (!sv && !sn) return null;
            return (
              <div key={i} className="rev" style={{ transitionDelay:`${(i%3)*.08}s`, background:"linear-gradient(135deg,rgba(36,51,32,.9),rgba(26,32,24,.95))", border:"1px solid rgba(200,169,126,.1)", borderRadius:3, padding:"clamp(20px,2.8vw,34px)", position:"relative", overflow:"hidden" }}>
                {/* Glow */}
                <div style={{ position:"absolute", top:-28, right:-28, width:110, height:110, borderRadius:"50%", background:cat.col, opacity:.07, filter:"blur(28px)", pointerEvents:"none" }} />
                {/* Header */}
                <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:16, paddingBottom:12, borderBottom:"1px solid rgba(200,169,126,.1)" }}>
                  <span style={{ fontSize:"1.25rem" }}>{cat.icon}</span>
                  <h3 className="serif" style={{ fontSize:"clamp(.95rem,1.6vw,1.15rem)", fontWeight:500, color:"var(--cream)" }}>{cat.cat}</h3>
                </div>
                {/* Veg */}
                {sv && (
                  <div style={{ marginBottom: sn && cat.nonveg.length>0 ? 12 : 0 }}>
                    {tab==="all" && cat.nonveg.length>0 && (
                      <p style={{ fontSize:".56rem", letterSpacing:".14em", textTransform:"uppercase", color:"#5c9e5c", marginBottom:7 }}>🟢 Veg</p>
                    )}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                      {cat.veg.map((item,j) => (
                        <span key={j} style={{ fontSize:".67rem", color:"var(--oak-l)", background:"rgba(92,158,92,.08)", border:"1px solid rgba(92,158,92,.2)", borderRadius:2, padding:"3px 9px" }}>{item}</span>
                      ))}
                    </div>
                  </div>
                )}
                {/* Non-Veg */}
                {sn && (
                  <div>
                    {tab==="all" && cat.veg.length>0 && (
                      <p style={{ fontSize:".56rem", letterSpacing:".14em", textTransform:"uppercase", color:"#c05c5c", marginBottom:7 }}>🔴 Non-Veg</p>
                    )}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                      {cat.nonveg.map((item,j) => (
                        <span key={j} style={{ fontSize:".67rem", color:"var(--oak-l)", background:"rgba(192,92,92,.08)", border:"1px solid rgba(192,92,92,.2)", borderRadius:2, padding:"3px 9px" }}>{item}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── GALLERY ───────────────────────────────────────────── */
const galleryPhotos = [
  { src:"/unnamed.jpg",     label:"Woodpecker at Night",   sub:"Sahastradhara Road, Dehradun" },
  { src:"/unnamed (1).jpg", label:"Party Lawn Celebration", sub:"Events & Milestones" },
  { src:"/unnamed (3).jpg", label:"Paneer Butter Masala",   sub:"North Indian Main Course" },
  { src:"/unnamed (2).jpg", label:"Signature Mocktail",     sub:"Crafted Beverages" },
];

function Gallery() {
  return (
    <section style={{ background:"var(--forest)", padding:"80px 0" }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 clamp(20px,4vw,48px)" }}>
        <div className="rev" style={{ textAlign:"center", marginBottom:44 }}>
          <p style={{ fontSize:".64rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--amber)", marginBottom:12 }}>From Our World</p>
          <h2 className="serif" style={{ fontSize:"clamp(1.6rem,3vw,2.8rem)", fontWeight:500, color:"var(--cream)" }}>
            Glimpses of <em style={{ color:"var(--oak)", fontStyle:"italic" }}>Woodpecker.</em>
          </h2>
        </div>
        <div className="gallery-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
          {galleryPhotos.map((p,i) => (
            <div key={i} className="rev" style={{ transitionDelay:`${i*.1}s`, position:"relative", borderRadius:3, overflow:"hidden", aspectRatio: i<2 ? "4/3" : "16/9" }}>
              <img src={p.src} alt={p.label} className="img-zoom" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition: i===3 ? "50% 20%" : "center", display:"block" }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(26,32,24,.85) 0%,transparent 50%)" }} />
              <div style={{ position:"absolute", bottom:0, left:0, padding:"20px 22px" }}>
                <p className="serif" style={{ fontSize:"clamp(.9rem,1.6vw,1.1rem)", color:"var(--cream)", fontWeight:500 }}>{p.label}</p>
                <p style={{ fontSize:".68rem", letterSpacing:".1em", color:"var(--oak)", textTransform:"uppercase" }}>{p.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PARTY LAWN ────────────────────────────────────────── */
const occasions = ["Birthday Celebrations","Anniversary Evenings","Pre-Wedding Shoots","Corporate Gatherings","Family Milestones","Private Soirées"];

function PartyLawn() {
  return (
    <section id="lawn" style={{ background:"var(--midnight)", padding:"110px 0", position:"relative", overflow:"hidden" }}>
      <div className="serif" style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", fontSize:"clamp(5rem,18vw,17rem)", fontWeight:700, color:"rgba(200,169,126,.035)", whiteSpace:"nowrap", pointerEvents:"none", userSelect:"none", letterSpacing:"-.04em" }}>LAWN</div>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 clamp(20px,4vw,48px)", position:"relative", zIndex:1 }}>
        <div className="lawn-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(28px,5vw,72px)", alignItems:"center" }}>
          <div className="rev">
            <p style={{ fontSize:".64rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--amber)", marginBottom:18 }}>The Party Lawn</p>
            <h2 className="serif" style={{ fontSize:"clamp(1.9rem,3.2vw,3rem)", fontWeight:500, color:"var(--cream)", lineHeight:1.18, marginBottom:22 }}>
              Your Milestone,<br /><em style={{ color:"var(--oak)", fontStyle:"italic" }}>Our Canvas.</em>
            </h2>
            <p style={{ fontSize:".87rem", color:"rgba(245,237,224,.52)", lineHeight:1.82, marginBottom:28, maxWidth:400 }}>
              An open-air party lawn wrapped in the natural beauty of Kewal Vihar — the perfect stage for life's most cherished moments. From intimate dinners to grand celebrations, every detail is curated with care.
            </p>
            <div style={{ display:"inline-block", border:"1px solid rgba(200,169,126,.22)", borderRadius:3, padding:"18px 26px", background:"rgba(36,51,32,.5)" }}>
              <div style={{ fontSize:".6rem", letterSpacing:".2em", textTransform:"uppercase", color:"var(--sage)", marginBottom:7 }}>Open Every Day</div>
              <div className="serif" style={{ fontSize:"1.3rem", color:"var(--oak-l)", letterSpacing:".02em" }}>11:30 AM – 11:00 PM</div>
            </div>
          </div>
          <div className="rev" style={{ transitionDelay:".18s" }}>
            <div style={{ background:"rgba(36,51,32,.5)", border:"1px solid rgba(200,169,126,.1)", borderRadius:3, padding:"clamp(22px,3.5vw,44px)" }}>
              <p style={{ fontSize:".65rem", letterSpacing:".16em", textTransform:"uppercase", color:"var(--sage)", marginBottom:18 }}>Perfect For</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:0 }}>
                {occasions.map((o,i) => (
                  <span key={i} style={{ display:"inline-block", border:"1px solid rgba(200,169,126,.28)", borderRadius:2, padding:"5px 12px", fontSize:".68rem", letterSpacing:".12em", textTransform:"uppercase", color:"var(--oak)", margin:3 }}>{o}</span>
                ))}
              </div>
              <div style={{ marginTop:28, paddingTop:22, borderTop:"1px solid rgba(200,169,126,.09)", display:"flex", gap:24, flexWrap:"wrap" }}>
                {[["Outdoor","Seating"],["Ambient","Lighting"],["Live","Greenery"]].map(([a,b],i) => (
                  <div key={i}>
                    <div style={{ fontSize:".62rem", letterSpacing:".12em", textTransform:"uppercase", color:"var(--sage)" }}>{a}</div>
                    <div className="serif" style={{ fontSize:".95rem", color:"var(--oak-l)" }}>{b}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ───────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" style={{ background:"var(--forest)", padding:"110px 0 90px", textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:"60vw", height:"60vw", maxWidth:660, maxHeight:660, borderRadius:"50%", background:"radial-gradient(circle,rgba(212,132,62,.06) 0%,transparent 70%)", pointerEvents:"none" }} />
      <div style={{ maxWidth:900, margin:"0 auto", padding:"0 clamp(20px,4vw,48px)", position:"relative", zIndex:1 }}>
        <div className="rev">
          <p style={{ fontSize:".64rem", letterSpacing:".22em", textTransform:"uppercase", color:"var(--sage)", marginBottom:18 }}>Reserve Your Evening</p>
          <p className="serif" style={{ fontSize:"clamp(.95rem,1.8vw,1.15rem)", color:"rgba(245,237,224,.4)", marginBottom:44, fontStyle:"italic" }}>No forms. No waiting. A single call is all it takes.</p>
        </div>
        <div className="rev" style={{ transitionDelay:".12s", marginBottom:48 }}>
          <a href="tel:09760404149" className="phone-a">097604 04149</a>
          <p style={{ marginTop:14, fontSize:".68rem", letterSpacing:".16em", textTransform:"uppercase", color:"rgba(200,169,126,.36)" }}>Tap to call · Open every day · 11:30 AM to 11:00 PM</p>
        </div>
        <div className="rev" style={{ transitionDelay:".24s", marginTop:52, paddingTop:38, borderTop:"1px solid rgba(200,169,126,.09)" }}>
          <p style={{ fontSize:".65rem", letterSpacing:".14em", textTransform:"uppercase", color:"var(--sage)", marginBottom:10 }}>Find Us</p>
          <p className="serif" style={{ fontSize:"clamp(.95rem,1.8vw,1.25rem)", color:"var(--oak-l)", lineHeight:1.6 }}>
            Woodpecker Restro Cafe & Party Lawn<br />
            <span style={{ color:"rgba(245,237,224,.45)", fontStyle:"italic", fontSize:".9em" }}>Sahastradhara Road, Kewal Vihar, Dehradun</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── NAVBAR ────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, padding:"18px 32px", display:"flex", alignItems:"center", justifyContent:"space-between", background:scrolled?"rgba(26,32,24,.92)":"transparent", backdropFilter:scrolled?"blur(12px)":"none", borderBottom:scrolled?"1px solid rgba(200,169,126,.1)":"none", transition:"all .5s ease" }}>
      <span className="serif" style={{ fontSize:".95rem", color:"var(--oak-l)", letterSpacing:".05em" }}>Woodpecker</span>
      <div style={{ display:"flex", gap:28 }}>
        {[["Menu","#menu"],["Lawn","#lawn"],["Contact","#contact"]].map(([l,h]) => (
          <a key={l} href={h} className="nav-a">{l}</a>
        ))}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer style={{ background:"var(--midnight)", borderTop:"1px solid rgba(200,169,126,.07)", padding:"28px", textAlign:"center" }}>
      <p className="serif" style={{ fontSize:".72rem", color:"rgba(200,169,126,.28)", letterSpacing:".07em" }}>
        © {new Date().getFullYear()} Woodpecker Restro Cafe & Party Lawn · Dehradun
      </p>
    </footer>
  );
}

/* ─── PAGE ──────────────────────────────────────────────── */
export default function Page() {
  useReveal();
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero />
        <Sensory />
        <MenuSection />
        <Gallery />
        <PartyLawn />
        <Contact />
      </main>
      <Footer />
    </>
  );
}