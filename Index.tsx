import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Header } from "@/components/Header";
import logoMark from "@/assets/logo-mark.png";
import heroRooster from "@/assets/hero-rooster.jpg";
import galloProfile from "@/assets/gallo-profile.jpg";

const Section = ({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="relative py-28 md:py-36 px-6 md:px-12 max-w-[1400px] mx-auto">
    <div className="flex items-center gap-4 mb-6">
      <span className="font-mono text-[10px] tracking-[0.3em] text-gold uppercase">{label}</span>
      <div className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent" />
    </div>
    <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-bone leading-[0.9] mb-16 max-w-4xl">{title}</h2>
    {children}
  </section>
);

const ColorSwatch = ({ name, hex, hsl, className, dark }: { name: string; hex: string; hsl: string; className: string; dark?: boolean }) => (
  <div className="group">
    <div className={`${className} aspect-[4/5] rounded-sm relative overflow-hidden border border-border/50 transition-transform duration-500 group-hover:-translate-y-1`}>
      <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
        <span className={`font-mono text-[10px] tracking-widest ${dark ? 'text-bone/60' : 'text-onyx/60'}`}>{hsl}</span>
      </div>
      <div className="absolute top-4 left-4">
        <span className={`font-mono text-[10px] tracking-widest ${dark ? 'text-bone/60' : 'text-onyx/60'}`}>{hex}</span>
      </div>
    </div>
    <p className="font-condensed uppercase text-sm tracking-wider text-bone mt-3">{name}</p>
  </div>
);

const Index = () => {
  const { t } = useTranslation();
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => setTime(new Date().toLocaleTimeString("es-DO", { hour: "2-digit", minute: "2-digit" }));
    fmt(); const i = setInterval(fmt, 30000); return () => clearInterval(i);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section className="relative min-h-screen flex items-end pt-16 overflow-hidden">
        <img
          src={heroRooster}
          alt="Champion fighting rooster"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
          width={1080} height={1920}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-transparent to-onyx/50" />

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-32 w-full">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase">Brand Identity System · 2026</span>
          </div>
          <h1 className="font-display text-[18vw] md:text-[14vw] lg:text-[200px] leading-[0.82] text-bone tracking-tight">
            TUGALLO<span className="text-gradient-gold">RD</span>
          </h1>
          <div className="mt-10 grid md:grid-cols-3 gap-8 max-w-4xl">
            <p className="md:col-span-2 text-lg md:text-xl text-bone/80 leading-relaxed font-light">
              {t("hero.subtitle")}
            </p>
            <div className="space-y-2 font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
              <div className="flex justify-between border-b border-border/50 pb-1"><span>Origin</span><span className="text-bone">DO</span></div>
              <div className="flex justify-between border-b border-border/50 pb-1"><span>Sector</span><span className="text-bone">Sport</span></div>
              <div className="flex justify-between border-b border-border/50 pb-1"><span>Tier</span><span className="text-gold">Elite</span></div>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/pricing" className="px-8 py-4 bg-gradient-to-r from-gold-dark via-gold to-gold-bright text-onyx font-condensed uppercase tracking-widest text-sm font-bold hover:opacity-90 transition rounded-sm">
              {t("hero.ctaPro")}
            </Link>
            <Link to="/marketplace" className="px-8 py-4 border border-gold/60 text-bone font-condensed uppercase tracking-widest text-sm font-bold hover:bg-gold/10 transition rounded-sm">
              {t("hero.ctaExplore")}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-bone/40 animate-pulse">
          ↓ DESCEND
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="relative py-32 px-6 md:px-12 border-y border-border/50 bg-carbon/30">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-2 font-mono text-[10px] tracking-[0.3em] text-gold uppercase">Manifesto</div>
          <p className="md:col-span-10 font-condensed text-3xl md:text-5xl lg:text-6xl text-bone leading-[1.1] tracking-tight">
            "Si tu gallo no está en <span className="text-gold italic">TuGalloRD</span>, no existe."
          </p>
        </div>
      </section>

      {/* IDENTITY / LOGO */}
      <Section id="identity" label="01 — Identity" title="The Mark.">
        <div className="grid md:grid-cols-12 gap-6">
          {/* Primary lockup */}
          <div className="md:col-span-8 bg-carbon border border-border rounded-sm p-12 md:p-20 relative overflow-hidden grain shadow-elite">
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-muted-foreground">PRIMARY · VERTICAL</div>
            <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">A</div>
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
              <img src={logoMark} alt="" className="h-48 md:h-56 w-auto drop-shadow-[0_0_30px_hsl(41_52%_54%/0.4)]" loading="lazy" width={224} height={224} />
              <div className="text-center">
                <div className="font-display text-5xl md:text-6xl text-bone tracking-wider">TUGALLO<span className="text-gold">RD</span></div>
                <div className="hairline w-32 mx-auto my-3" />
                <div className="font-mono text-[10px] tracking-[0.4em] text-muted-foreground uppercase">Élite Gallera · República Dominicana</div>
              </div>
            </div>
          </div>

          {/* Icon */}
          <div className="md:col-span-4 bg-onyx border border-border rounded-sm p-10 relative overflow-hidden grain flex flex-col">
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-muted-foreground">APP ICON</div>
            <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">B</div>
            <div className="flex-1 flex items-center justify-center">
              <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-onyx to-carbon border border-gold/30 flex items-center justify-center glow-gold">
                <img src={logoMark} alt="" className="h-24 w-24" loading="lazy" width={96} height={96} />
              </div>
            </div>
            <div className="mt-6 font-mono text-[10px] tracking-widest text-muted-foreground text-center">iOS · ANDROID · 1024×1024</div>
          </div>

          {/* Horizontal */}
          <div className="md:col-span-7 bg-carbon border border-border rounded-sm p-10 relative grain">
            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-muted-foreground">HORIZONTAL LOCKUP</div>
            <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">C</div>
            <div className="flex items-center justify-center gap-6 min-h-[180px]">
              <img src={logoMark} alt="" className="h-20 w-20" loading="lazy" width={80} height={80} />
              <div className="h-16 w-px bg-gold/40" />
              <div className="font-display text-4xl md:text-5xl text-bone tracking-wider">TUGALLO<span className="text-gold">RD</span></div>
            </div>
          </div>

          {/* Monochrome */}
          <div className="md:col-span-5 grid grid-cols-2 gap-6">
            <div className="bg-bone rounded-sm p-8 relative grain flex items-center justify-center">
              <div className="absolute top-3 left-3 font-mono text-[9px] tracking-widest text-onyx/60">MONO · LIGHT</div>
              <img src={logoMark} alt="" className="h-20 w-20 brightness-0" loading="lazy" width={80} height={80} />
            </div>
            <div className="bg-onyx border border-border rounded-sm p-8 relative grain flex items-center justify-center">
              <div className="absolute top-3 left-3 font-mono text-[9px] tracking-widest text-bone/40">MONO · DARK</div>
              <img src={logoMark} alt="" className="h-20 w-20 brightness-0 invert" loading="lazy" width={80} height={80} />
            </div>
          </div>
        </div>

        {/* Construction grid note */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 pt-12 border-t border-border/50">
          <div>
            <div className="font-mono text-[10px] tracking-widest text-gold mb-2">CLEAR SPACE</div>
            <p className="text-sm text-muted-foreground leading-relaxed">Mantener un margen mínimo equivalente a la altura de la corona del gallo en todas las direcciones del logo.</p>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-widest text-gold mb-2">MIN. SIZE</div>
            <p className="text-sm text-muted-foreground leading-relaxed">Digital: 24px de altura. Print: 12mm. Por debajo, usar únicamente la versión icono.</p>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-widest text-gold mb-2">SYMBOLISM</div>
            <p className="text-sm text-muted-foreground leading-relaxed">Cresta integrada como corona — campeonato, linaje y dominio. Aristas geométricas para precisión y agresividad controlada.</p>
          </div>
        </div>
      </Section>

      {/* PALETTE */}
      <Section id="palette" label="02 — Color System" title="Forged in Black & Gold.">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          <ColorSwatch name="Onyx" hex="#0B0B0B" hsl="0 0% 4%" className="bg-onyx border-border" dark />
          <ColorSwatch name="Carbon" hex="#171717" hsl="0 0% 9%" className="bg-carbon" dark />
          <ColorSwatch name="Champion Gold" hex="#C9A34E" hsl="41 52% 54%" className="bg-gold" />
          <ColorSwatch name="Burgundy" hex="#6E0F1F" hsl="350 76% 22%" className="bg-burgundy" dark />
          <ColorSwatch name="Bone" hex="#EAE6DC" hsl="40 15% 92%" className="bg-bone" />
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-sm border border-border bg-carbon/40">
            <div className="font-mono text-[10px] tracking-widest text-gold mb-3">PRIMARY USAGE · 70/25/5</div>
            <div className="h-8 flex rounded-sm overflow-hidden">
              <div className="bg-onyx flex-[70] flex items-center justify-center text-[10px] font-mono text-bone/40">ONYX 70%</div>
              <div className="bg-gold flex-[25] flex items-center justify-center text-[10px] font-mono text-onyx">GOLD 25%</div>
              <div className="bg-burgundy flex-[5] flex items-center justify-center text-[10px] font-mono text-bone">5%</div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">El oro nunca domina. Funciona como medalla — escaso, intencional, ganado.</p>
          </div>
          <div className="p-8 rounded-sm border border-border bg-gradient-to-br from-burgundy/30 to-carbon">
            <div className="font-mono text-[10px] tracking-widest text-gold mb-3">SEMANTICS</div>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-3"><span className="w-3 h-3 mt-1 bg-gold" /><span className="text-bone">Gold — victorias, rangos, premium, campeón</span></li>
              <li className="flex gap-3"><span className="w-3 h-3 mt-1 bg-burgundy" /><span className="text-bone">Burgundy — pelea, alerta, lesión, riesgo</span></li>
              <li className="flex gap-3"><span className="w-3 h-3 mt-1 bg-ash" /><span className="text-bone">Ash — UI neutral, divisores, secundarios</span></li>
              <li className="flex gap-3"><span className="w-3 h-3 mt-1 bg-bone" /><span className="text-bone">Bone — texto principal, contraste alto</span></li>
            </ul>
          </div>
        </div>
      </Section>

      {/* TYPOGRAPHY */}
      <Section id="type" label="03 — Typography" title="Voice of the Coliseum.">
        <div className="space-y-6">
          <div className="p-10 md:p-14 border border-border rounded-sm bg-carbon relative overflow-hidden grain">
            <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">DISPLAY · BEBAS NEUE</div>
            <div className="font-display text-[14vw] md:text-[10vw] leading-[0.85] text-bone">CAMPEÓN<span className="text-gold">.</span></div>
            <div className="mt-6 flex gap-8 font-mono text-[10px] tracking-widest text-muted-foreground">
              <span>WEIGHT 400</span><span>UPPERCASE</span><span>USE: HEROES, TITULARES</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-10 border border-border rounded-sm bg-carbon/50 relative grain">
              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">SUB · OSWALD</div>
              <div className="font-condensed text-5xl text-bone uppercase tracking-wide">Linaje Imperial</div>
              <p className="mt-3 font-condensed text-2xl text-muted-foreground">Subtítulos · Categorías · Etiquetas</p>
              <div className="mt-6 font-mono text-[10px] tracking-widest text-muted-foreground">500 · 600 · 700</div>
            </div>

            <div className="p-10 border border-border rounded-sm bg-carbon/50 relative grain">
              <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">BODY · INTER</div>
              <p className="text-bone leading-relaxed">El gallero dominicano construye su reputación con cada combate, con cada cría, con cada victoria. TuGalloRD es el archivo viviente de ese legado.</p>
              <div className="mt-6 font-mono text-[10px] tracking-widest text-muted-foreground">300 · 400 · 500 · 600</div>
            </div>
          </div>

          <div className="p-10 border border-gold/40 rounded-sm bg-gradient-to-r from-onyx via-carbon to-onyx relative">
            <div className="absolute top-4 right-4 font-mono text-[10px] tracking-widest text-gold">STATS · JETBRAINS MONO</div>
            <div className="flex flex-wrap gap-12 items-baseline">
              <div>
                <div className="font-mono-stat text-7xl md:text-8xl text-gold font-bold tabular-nums">12W<span className="text-bone">-</span><span className="text-burgundy">2L</span></div>
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground mt-2">RECORD</div>
              </div>
              <div>
                <div className="font-mono-stat text-7xl md:text-8xl text-bone font-bold tabular-nums">2.4<span className="text-gold">kg</span></div>
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground mt-2">PESO</div>
              </div>
              <div>
                <div className="font-mono-stat text-7xl md:text-8xl text-bone font-bold tabular-nums">#001</div>
                <div className="font-mono text-[10px] tracking-widest text-muted-foreground mt-2">RANK</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* UI COMPONENTS */}
      <Section id="ui" label="04 — Interface" title="The App in Action.">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Phone mockup with Gallo profile */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[340px] aspect-[9/19] rounded-[2.5rem] bg-onyx border border-ash p-3 shadow-elite">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-onyx rounded-b-2xl z-10" />
              <div className="w-full h-full rounded-[2rem] overflow-hidden bg-gradient-to-b from-onyx to-carbon relative">
                {/* status bar */}
                <div className="px-6 pt-4 pb-2 flex justify-between font-mono text-[10px] text-bone">
                  <span>9:41</span><span className="text-gold">●●●●</span>
                </div>
                {/* hero image */}
                <div className="relative h-56 mx-3 rounded-2xl overflow-hidden">
                  <img src={galloProfile} alt="" className="w-full h-full object-cover" loading="lazy" width={1024} height={1024} />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-transparent" />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-gold rounded-sm font-mono text-[9px] text-onyx tracking-wider font-bold">★ ÉLITE</div>
                  <div className="absolute top-3 right-3 px-2 py-1 bg-onyx/70 backdrop-blur-sm rounded-sm font-mono text-[9px] text-gold tracking-wider">#001</div>
                  <div className="absolute bottom-3 left-3">
                    <div className="font-display text-2xl text-bone tracking-wider">EL DIABLO</div>
                    <div className="font-mono text-[9px] text-bone/70 tracking-widest">SANTIAGO · GIRO COLORADO</div>
                  </div>
                </div>
                {/* stats */}
                <div className="mx-3 mt-4 grid grid-cols-3 gap-2">
                  {[["12","WINS","gold"],["2","LOSS","burgundy"],["86%","WR","bone"]].map(([v,l,c]) => (
                    <div key={l} className="bg-carbon border border-border rounded-lg p-3 text-center">
                      <div className={`font-mono-stat text-2xl font-bold ${c==='gold'?'text-gold':c==='burgundy'?'text-blood':'text-bone'}`}>{v}</div>
                      <div className="font-mono text-[8px] tracking-widest text-muted-foreground mt-1">{l}</div>
                    </div>
                  ))}
                </div>
                {/* meta rows */}
                <div className="mx-3 mt-3 space-y-1.5">
                  {[["LINAJE","Sweater × Asil"],["EDAD","2 años · 4 meses"],["PRÓX. PELEA","23 MAY · COLISEO SDQ"]].map(([k,v])=>(
                    <div key={k} className="flex justify-between text-[10px] font-mono py-2 border-b border-border/50">
                      <span className="text-muted-foreground tracking-widest">{k}</span>
                      <span className="text-bone">{v}</span>
                    </div>
                  ))}
                </div>
                {/* CTA */}
                <div className="mx-3 mt-3 px-4 py-3 bg-gold rounded-lg text-center font-condensed text-onyx text-sm tracking-widest font-bold uppercase">
                  Ver Historial Completo
                </div>
              </div>
            </div>
            <div className="text-center mt-6 font-mono text-[10px] tracking-widest text-muted-foreground">GALLO PROFILE — SCREEN</div>
          </div>

          {/* Right column components */}
          <div className="lg:col-span-7 space-y-6">
            {/* Buttons */}
            <div className="p-8 border border-border rounded-sm bg-carbon/40">
              <div className="font-mono text-[10px] tracking-widest text-gold mb-6">BUTTON SYSTEM</div>
              <div className="flex flex-wrap gap-4">
                <button className="px-6 h-11 bg-gold text-onyx font-condensed uppercase tracking-widest text-sm font-bold hover:bg-gold-bright transition rounded-sm">Inscribir Gallo</button>
                <button className="px-6 h-11 bg-transparent border border-bone/40 text-bone font-condensed uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition rounded-sm">Ver Más</button>
                <button className="px-6 h-11 bg-burgundy text-bone font-condensed uppercase tracking-widest text-sm font-bold hover:bg-blood transition rounded-sm">Reportar Pelea</button>
                <button className="px-6 h-11 bg-carbon border border-border text-muted-foreground font-condensed uppercase tracking-widest text-sm hover:text-bone transition rounded-sm">Cancelar</button>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2 font-mono text-[9px] tracking-widest text-muted-foreground">
                <span>PRIMARY</span><span>SECONDARY</span><span>DANGER</span><span>GHOST</span>
              </div>
            </div>

            {/* Event card */}
            <div className="p-6 border border-border rounded-sm bg-gradient-to-br from-carbon to-onyx relative overflow-hidden grain">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl rounded-full" />
              <div className="font-mono text-[10px] tracking-widest text-gold mb-4">EVENT CARD</div>
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-burgundy/40 text-blood font-mono text-[9px] tracking-widest uppercase">Live · 24h</span>
                    <span className="font-mono text-[10px] text-muted-foreground tracking-widest">TORNEO #042</span>
                  </div>
                  <div className="font-display text-4xl text-bone tracking-wide leading-none">COPA CIBAO</div>
                  <div className="font-display text-4xl text-gradient-gold tracking-wide leading-none">2026</div>
                  <p className="mt-3 text-sm text-muted-foreground">Coliseo Gallístico Santiago · 32 galleros confirmados</p>
                </div>
                <div className="text-right">
                  <div className="font-mono-stat text-5xl text-bone font-bold leading-none">23</div>
                  <div className="font-condensed text-xl text-gold uppercase tracking-wider">Mayo</div>
                  <div className="font-mono text-[10px] text-muted-foreground tracking-widest mt-1">8:00 PM</div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i=>(<div key={i} className="w-8 h-8 rounded-full bg-ash border-2 border-onyx" style={{backgroundImage:`url(${galloProfile})`,backgroundSize:'cover',backgroundPosition:'center'}} />))}
                </div>
                <span className="font-mono text-[11px] text-gold tracking-widest">PREMIO: RD$ 850,000</span>
              </div>
            </div>

            {/* Stats display */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 border border-border rounded-sm bg-carbon/40">
                <div className="font-mono text-[10px] tracking-widest text-gold mb-3">LEADERBOARD ROW</div>
                <div className="space-y-2">
                  {[["01","EL DIABLO","12-2","gold"],["02","RAYO","10-1","bone"],["03","TITÁN","09-3","bone"]].map(([r,n,s,c])=>(
                    <div key={r} className="flex items-center gap-3 p-2 hover:bg-onyx/40 transition rounded">
                      <span className={`font-mono-stat font-bold ${c==='gold'?'text-gold':'text-muted-foreground'}`}>{r}</span>
                      <span className="flex-1 font-condensed uppercase tracking-wider text-bone">{n}</span>
                      <span className="font-mono-stat text-sm text-bone">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 border border-gold/40 rounded-sm bg-gradient-to-br from-onyx to-burgundy/20 relative">
                <div className="font-mono text-[10px] tracking-widest text-gold mb-3">RANK BADGE</div>
                <div className="flex items-center justify-center py-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-2 border-gold flex items-center justify-center">
                      <div className="font-display text-4xl text-gold">A+</div>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-gold text-onyx font-mono text-[9px] tracking-widest font-bold">ÉLITE</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* GUIDELINES */}
      <Section id="guidelines" label="05 — Guidelines" title="Rules of the Ring.">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { n: "DO", c: "gold", t: "Respira el oro", d: "Usa el dorado como acento sagrado. Solo para victoria, élite, y momentos premium." },
            { n: "DO", c: "gold", t: "Domina el negro", d: "El onyx es la base. Crea jerarquía con contraste, no con color." },
            { n: "DON'T", c: "burgundy", t: "Sin gradientes pastel", d: "Nada de colores suaves o juguetones. Esto no es entretenimiento — es deporte." },
            { n: "DON'T", c: "burgundy", t: "No deformes el logo", d: "Nunca rotar, distorsionar, ni aplicar sombras coloridas a la marca." },
          ].map((r,i)=>(
            <div key={i} className="p-8 border border-border rounded-sm bg-carbon/40 relative grain">
              <div className={`font-mono text-[10px] tracking-widest mb-4 ${r.c==='gold'?'text-gold':'text-blood'}`}>{r.n}</div>
              <div className="font-condensed text-2xl text-bone uppercase tracking-wider mb-3">{r.t}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-12 border border-gold/30 rounded-sm bg-gradient-to-r from-onyx via-carbon to-onyx text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-30" style={{background:'var(--gradient-radial-gold)'}} />
          <div className="relative">
            <img src={logoMark} alt="" className="h-16 mx-auto mb-6" loading="lazy" width={64} height={64} />
            <div className="font-display text-3xl md:text-5xl text-bone tracking-wider">FORJADO EN ORO. PROBADO EN COMBATE.</div>
            <div className="hairline w-32 mx-auto my-6" />
            <div className="font-mono text-[10px] tracking-[0.4em] text-gold uppercase">© 2026 TuGalloRD · Brand Identity v1.0</div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-border py-8 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-wrap justify-between gap-4 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          <span>TuGalloRD · República Dominicana</span>
          <span>Brand Guidelines · v1.0 · 2026</span>
          <span className="text-gold">Élite Gallera</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
