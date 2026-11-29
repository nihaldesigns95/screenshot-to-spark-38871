import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import { emptyTravel, travelSchema, type TravelData } from '@/lib/travel';
const KEY='roamly-travel-v1';
function read():TravelData {try{const parsed=travelSchema.safeParse(JSON.parse(localStorage.getItem(KEY) ?? 'null'));return parsed.success?parsed.data:emptyTravel;}catch{return emptyTravel;}}
export function useTravelData(){
 const [data,setData]=useState<TravelData>(emptyTravel);const [ready,setReady]=useState(false);
 useEffect(()=>{const sync=()=>{setData(read());setReady(true);};sync();window.addEventListener('storage',sync);window.addEventListener('roamly-travel',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('roamly-travel',sync);};},[]);
 const update=useCallback((transform:(previous:TravelData)=>TravelData)=>{const next=travelSchema.parse(transform(read()));try{localStorage.setItem(KEY,JSON.stringify(next));setData(next);window.dispatchEvent(new Event('roamly-travel'));return true;}catch{toast.error('Your browser could not save this change. Allow local storage and try again.');return false;}},[]);
 return {data,update,ready};
}
