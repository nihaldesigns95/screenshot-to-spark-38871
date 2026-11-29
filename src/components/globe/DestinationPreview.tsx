import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Heart, X, CalendarDays, Wallet, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Destination } from '@/types/globe';
export function DestinationPreview({destination,saved,onSave,onClose}:{destination:Destination;saved:boolean;onSave:()=>void;onClose:()=>void}) {
  return <motion.article className="destination-preview" key={destination.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.25}}>
    <div className="preview-photo"><img src={destination.image} alt={`${destination.name}, ${destination.country}`} /><span className="photo-tag"><Sparkles size={12}/> A little escape</span><Button variant="glass" size="icon" className="preview-close" onClick={onClose} aria-label="Close destination"><X/></Button><div className="photo-title"><span><MapPin size={12}/> {destination.country}</span><h2>{destination.name}<ArrowUpRight size={30}/></h2></div></div>
    <div className="preview-body"><span className="category-label">{destination.category}</span><p>{destination.description}</p><div className="destination-facts"><div><Wallet/><span>Daily budget<strong>${destination.budget}<small> / person</small></strong></span></div><div><CalendarDays/><span>Best time to visit<strong>{destination.season}</strong></span></div></div>
    <Button asChild className="explore-button"><Link to="/destinations/$destinationId" params={{destinationId:destination.id}}>Explore {destination.name}<ArrowUpRight/></Link></Button>
    <Button variant="ghost" className="save-button" onClick={onSave} aria-pressed={saved}><Heart className={saved?'saved-heart':''}/>{saved?'Saved to wishlist':'Save to wishlist'}</Button></div>
  </motion.article>;
}
