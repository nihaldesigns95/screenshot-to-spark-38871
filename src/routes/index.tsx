import { createFileRoute, ClientOnly, Link } from '@tanstack/react-router';
import { useState, useRef, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Search, ArrowUpRight, ArrowRight, Globe2, Mountain, Landmark, Waves, Leaf, Building2, Utensils, MapPin, Compass, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiteHeader } from '@/components/SiteHeader';
import { InteractiveGlobe } from '@/components/globe/InteractiveGlobe';
import { GlobeFallback } from '@/components/globe/GlobeFallback';
import { GlobeControls } from '@/components/globe/GlobeControls';
import { DestinationPreview } from '@/components/globe/DestinationPreview';
import { destinations, categories, filterDestinations } from '@/data/destinations';
import { useWishlist } from '@/hooks/useWishlist';
import type { Destination, Category, GlobeHandle } from '@/types/globe';

export const Route = createFileRoute('/')({
  head:()=>({meta:[{title:'Roamly — The world is your playground'},{name:'description',content:'Discover 18 extraordinary destinations on an interactive Earth. Find your next escape, explore travel seasons, and save your favourites.'},{property:'og:title',content:'Roamly — The world is your playground'},{property:'og:description',content:'From hidden corners to iconic destinations, find the places that make you feel alive.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
  component:Index,
});
const categoryIcons=[Mountain,Landmark,Waves,Leaf,Building2,Utensils];
function Index(){
  const [selected,setSelected]=useState<Destination|null>(destinations.find(d=>d.id==='bali') ?? null);
  const [category,setCategory]=useState<Category|'All'>('All');
  const [query,setQuery]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);
  const [highlight,setHighlight]=useState(0);
  const [autoRotate,setAutoRotate]=useState(false);
  const [fullscreen,setFullscreen]=useState(false);
  const globe=useRef<GlobeHandle>(null);
  const section=useRef<HTMLElement>(null);
  const reducedMotion=useReducedMotion() ?? false;
  const {saved,toggle}=useWishlist();
  const results=filterDestinations(query,category);
  const visible=filterDestinations('',category);
  const select=(d:Destination)=>{setSelected(d);setAutoRotate(false);setQuery('');setSearchOpen(false);};
  useEffect(()=>{const handler=()=>setFullscreen(Boolean(document.fullscreenElement));document.addEventListener('fullscreenchange',handler);return()=>document.removeEventListener('fullscreenchange',handler);},[]);
  const toggleFullscreen=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await section.current?.requestFullscreen();}catch{setFullscreen(v=>!v);}};
  return <div className="roamly-app"><SiteHeader/><main>
    <section ref={section} className={`world-section ${fullscreen?'world-fullscreen':''}`}>
      <div className="section-kicker"><span className="live-dot"/> GO SOMEWHERE THAT STAYS WITH YOU <span className="edition">THE DISCOVERY COLLECTION / 01</span></div>
      <div className="world-heading"><div><h1>THE WORLD IS<br/>YOUR <span>PLAYGROUND.</span></h1><p>From hidden corners to iconic destinations, find the places<br className="desktop-break"/> that make you feel alive.</p></div>
        <div className="search-area"><div className="search-field"><Search size={18}/><input value={query} placeholder="Where do you want to go?" aria-label="Search destinations" role="combobox" aria-expanded={searchOpen} aria-controls="destination-results" aria-activedescendant={searchOpen && results[highlight] ? `result-${results[highlight]?.id}` : undefined} onFocus={()=>setSearchOpen(true)} onBlur={()=>setTimeout(()=>setSearchOpen(false),180)} onChange={e=>{setQuery(e.target.value);setHighlight(0);setSearchOpen(true);}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setHighlight(v=>Math.min(v+1,results.length-1));}if(e.key==='ArrowUp'){e.preventDefault();setHighlight(v=>Math.max(v-1,0));}if(e.key==='Enter'&&results[highlight]){e.preventDefault();const d=results[highlight];if(d)select(d);}if(e.key==='Escape')setSearchOpen(false);}}/><span className="search-icon"><ArrowUpRight size={16}/></span></div>
          {searchOpen&&<div className="search-results" id="destination-results" role="listbox" aria-label="Matching destinations">{results.slice(0,18).map((d,i)=><Button key={d.id} variant="ghost" role="option" id={`result-${d.id}`} aria-selected={i===highlight} onMouseDown={e=>e.preventDefault()} onClick={()=>select(d)}><MapPin/><span>{d.name}<small>{d.country}</small></span><ArrowUpRight/></Button>)}{!results.length&&<p>No destinations found.</p>}</div>}
          <span className="search-caption"><Globe2 size={12}/> 18 destinations. Endless possibilities.</span>
        </div>
      </div>
      <div className="category-filters" aria-label="Destination categories"><Button variant={category==='All'?'secondary':'ghost'} aria-pressed={category==='All'} onClick={()=>{setCategory('All');setHighlight(0);}}><Globe2/>All places</Button>{categories.map((c,i)=>{const Icon=categoryIcons[i] ?? Compass;return <Button key={c} variant={category===c?'secondary':'ghost'} aria-pressed={category===c} onClick={()=>{setCategory(c);setHighlight(0);if(selected?.category!==c)setSelected(null);}}><Icon/>{c}</Button>;})}</div>
      <div className="world-workspace"><div className="globe-stage"><div className="globe-coordinate"><span className="live-dot"/> A WORLD WORTH EXPLORING<span>{selected?`${Math.abs(selected.latitude).toFixed(2)}° ${selected.latitude>=0?'N':'S'} / ${Math.abs(selected.longitude).toFixed(2)}° ${selected.longitude>=0?'E':'W'}`:'12.00° N / 90.00° E'}</span></div>
        <ClientOnly fallback={<GlobeFallback loading/>}><InteractiveGlobe ref={globe} destinations={visible} selected={selected} onSelect={select} onDeselect={()=>setSelected(null)} autoRotate={autoRotate} onManual={()=>setAutoRotate(false)} reducedMotion={reducedMotion}/></ClientOnly>
        <div className="globe-bottom"><div className="globe-legend"><span className="marker-dot"/> {visible.length} places to discover<span className="legend-selected"><i/> Your next escape</span></div><GlobeControls globe={globe} autoRotate={autoRotate} onAutoRotate={()=>setAutoRotate(v=>!v)} fullscreen={fullscreen} onFullscreen={()=>void toggleFullscreen()}/></div>
      </div><aside className="preview-column"><div className="preview-eyebrow"><span>{selected?'YOUR NEXT CHAPTER':'FOLLOW YOUR CURIOSITY'}</span><ArrowUpRight size={14}/></div>{selected?<DestinationPreview destination={selected} saved={saved.includes(selected.id)} onSave={()=>toggle(selected.id)} onClose={()=>setSelected(null)}/>:<div className="destination-list"><h2>Where to next?</h2>{visible.map(d=><Button variant="ghost" key={d.id} onClick={()=>select(d)}><img src={d.image} alt=""/><span>{d.name}<small>{d.country}</small></span><ArrowUpRight/></Button>)}</div>}<div className="preview-footnote"><Compass size={15}/><span>A different place. A different perspective.</span></div></aside></div>
    </section>
    <section className="curated-section"><div className="curated-heading"><div><span className="section-label">A LITTLE INSPIRATION</span><h2>Some places just <em>call to you.</em></h2></div><Button variant="ghost" asChild><Link to="/destinations">View all destinations<ArrowRight/></Link></Button></div><div className="destination-grid">{['kyoto','cape-town','paris','reykjavik'].map(id=>{const d=destinations.find(v=>v.id===id);return d?<Link className="destination-tile" key={id} to="/destinations/$destinationId" params={{destinationId:id}}><img src={d.image} alt={`${d.name}, ${d.country}`} loading="lazy"/><span className="tile-category">{d.category}</span><div><span>{d.country}</span><h3>{d.name}<ArrowUpRight/></h3></div><span className="tile-budget">From ${d.budget} / day</span></Link>:null;})}</div></section>
  </main><footer className="site-footer"><Link to="/" className="brand"><Compass/>roamly</Link><span>Less ordinary. More out there.</span><span>© 2026 Roamly <Heart size={12}/></span></footer></div>;
}