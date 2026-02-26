import { FaStar, FaLock, FaBolt, FaChevronRight } from "react-icons/fa";

const tips = [
  "01 October - Norwich vs West Brom - **x2** (2.15) FT: 0:1",
  "02 October - Genk vs Ferencvaros - **x2** (4.10) FT: 0:1",
  "03 October - Vitesse vs Jong Utrecht - **1** (2.15) FT: 2:0",
  "04 October - Preston vs Charlton - **1** (2.70) FT: 2:0",
  "05 October - Gorica vs Rijeka - **2** (2.10) FT: 1:3",
];

export default function Home() {
  return (
    <main style={{...styles.page, }}>
      <section style={styles.container}>
        <article style={styles.card}>
          <h2 style={styles.h2}>About LEO DAVE TIPS</h2>
          <p style={styles.lead}>
            We provide <strong>data-driven analysis</strong> to give you an edge.
            Our system combines form, statistics, and market trends for
            high-confidence predictions.
          </p>
          <a style={styles.cta} href="/vip">GET VIP ACCESS NOW</a>
        </article>

        <article style={styles.card}>
          <h3 style={styles.h3}>Our Prediction Categories</h3>
          <ul style={styles.list}>
            <li style={styles.point}><FaStar style={styles.icon} /> High-Value 1X2 Bets</li>
            <li style={styles.point}><FaBolt style={styles.icon} /> Over/Under Goal Tips</li>
            <li style={styles.point}><FaLock style={styles.icon} /> Combo Accumulators</li>
          </ul>
        </article>

        <article style={{...styles.card, paddingBottom:24}}>
          <h3 style={styles.h3}>Previous Tips Archive - October</h3>
          <div style={styles.archive}>
            {tips.map((t,i) => (
              <div key={i} style={styles.tipItem}>
                <code style={styles.code}>{t}</code>
              </div>
            ))}
          </div>
          <button style={styles.loadBtn}>LOAD OLDER ARCHIVE</button>
        </article>
      </section>

      <style>{`\n        @media (min-width:900px){\n          main{padding:48px}\n        }\n      `}</style>
    </main>
  );
}

const styles = {
  page: {background:'#171717',minHeight:'100vh',color:'#e6e6e6',paddingTop:'9em',fontFamily:'Inter, sans-serif'},
  header: {textAlign:'center',padding:18,borderBottom:'3px solid #3b3b3b',marginBottom:18},
  title: {letterSpacing:3,margin:0,color:'#fff'},
  subtitle: {display:'block',color:'#f1b400',marginTop:6,fontSize:13},
  container: {maxWidth:980,margin:'24px auto',padding:'0 20px',display:'grid',gap:20,gridTemplateColumns:'1fr'},
  card: {background:'#232323',border:'1px solid #432b2b',padding:18,borderRadius:8,boxShadow:'inset 0 0 0 1px rgba(255,46,46,0.03)'},
  h2: {margin:'0 0 8px 0',fontSize:18,color:'#fff'},
  h3: {margin:'0 0 12px 0',fontSize:16,color:'#fff'},
  lead: {color:'#cfcfcf',lineHeight:1.5,fontSize:14},
  cta: {display:'inline-block',marginTop:12,background:'#ff5347',color:'#fff',padding:'8px 12px',borderRadius:6,textDecoration:'none',fontWeight:700,fontSize:13},
  list: {paddingLeft:18,margin:0,color:'#c1c1c1'},
  point: {marginBottom:8,display:'flex',alignItems:'center',gap:8},
  icon: {color:'#ff2e2e'},
  archive: {display:'grid',gap:12,marginTop:6},
  tipItem: {background:'#1f4d38',padding:12,borderRadius:6,border:'4px solid rgba(0,0,0,0.08)'},
  code: {color:'#c8ffd1',fontSize:13,whiteSpace:'pre-wrap'},
  loadBtn: {marginTop:14,background:'#ff5347',color:'#fff',padding:'10px 14px',borderRadius:6,border:'none',fontWeight:700,cursor:'pointer'}
};
