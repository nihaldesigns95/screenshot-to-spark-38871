import { createFileRoute } from '@tanstack/react-router';
import { DestinationCatalog } from '@/components/DestinationCatalog';
export const Route=createFileRoute('/destinations/')({
 head:()=>({meta:[{title:'Destinations — Roamly'},{name:'description',content:'Explore 18 extraordinary Roamly destinations by country and travel style.'},{property:'og:title',content:'Destinations — Roamly'},{property:'og:description',content:'Find your kind of somewhere: beaches, culture, adventure, and more.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:DestinationCatalog,
});
