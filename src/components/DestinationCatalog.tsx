import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Search, ArrowUpRight, Heart, Compass } from 'lucide-react';
import { SiteHeader } from './SiteHeader';
import { Button } from '@/components/ui/button';
import { destinations, categories } from '@/data/destinations';
import { useWishlist } from '@/hooks/useWishlist';
import type { Category } from '@/types/globe';
export function DestinationCatalog({wishlist=false}:{wishlist?:boolean}){
  const [query,setQuery]=useState(''); const [category,setCategory]=useState<Category|'All'>('All');
  const {saved}=useWishlist();
  const visible=destinations.filter(d=>(!wishlist || saved.includes(d.id)) && (category==='All' || d.category===category) && `${d.name} ${d.country}`.toLowerCase().includes(query.toLowerCase()));
  return <><SiteHeader/><main className="catalog-page"><span className="section-label">{wishlist?'KEEP THE DREAM ALIVE':'THE DISCOVERY COLLECTION'}</span><h1>{wishlist?'Your next chapters.':'Find your kind of somewhere.'}</h1><p className="catalog-subtitle">{wishlist?'A collection of places you want to get lost in. Saved on this device.':'From familiar favourites to somewhere completely new.'}</p><div className="search-field"><Search size={18}/><input aria-label="Search destinations" placeholder="Search by place or country" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="category-filters"><Button variant={category==='All'?'secondary':'ghost'} aria-pressed={category==='All'} onClick={()=>setCategory('All')}><Compass/>All places</Button>{categories.map(c=><Button key={c} variant={category===c?'secondary':'ghost'} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</Button>)}</div>{visible.length?<div className="destination-grid">{visible.map(d=><Link key={d.id} className="destination-tile" to="/destinations/$destinationId" params={{destinationId:d.id}}><img src={d.image} alt={`${d.name}, ${d.country}`}/><span className="tile-category">{d.category}</span><div><span>{d.country}</span><h3>{d.name}<ArrowUpRight/></h3></div><span className="tile-budget">From ${d.budget} / day</span></Link>)}</div>:<div className="empty-wishlist"><Heart/><h2>{wishlist && !query && category==='All'?'Good things are worth saving.':'No matching destinations.'}</h2><p>{wishlist && !query && category==='All'?'Your next escape is waiting to be discovered.':'Try another place or category.'}</p><Button asChild><Link to="/">Explore the world<ArrowUpRight/></Link></Button></div>}</main></>;
}
