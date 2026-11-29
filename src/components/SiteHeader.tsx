import { Link } from '@tanstack/react-router';
import { Compass, Heart, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function SiteHeader(){return <header className="site-header"><Link to="/" className="brand" aria-label="Roamly home"><Compass/>roamly<span>®</span></Link><nav aria-label="Main navigation"><Link to="/" activeOptions={{exact:true}} activeProps={{className:'nav-active'}}>Explore the world</Link><Link to="/destinations" activeProps={{className:'nav-active'}}>Destinations</Link><Link to="/wishlist" activeProps={{className:'nav-active'}}><Heart size={15}/> Wishlist</Link></nav><Button variant="outline" asChild className="header-cta"><Link to="/destinations">Find your next escape<ArrowUpRight/></Link></Button></header>;}
