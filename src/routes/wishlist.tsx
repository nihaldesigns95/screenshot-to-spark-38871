import { createFileRoute } from '@tanstack/react-router';
import { DestinationCatalog } from '@/components/DestinationCatalog';
export const Route=createFileRoute('/wishlist')({
 head:()=>({meta:[{title:'Your Wishlist — Roamly'},{name:'description',content:'Keep your next adventures close with your personal, device-local Roamly destination wishlist.'},{property:'og:title',content:'Your Wishlist — Roamly'},{property:'og:description',content:'A collection of places you want to get lost in.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <DestinationCatalog wishlist/>,
});
