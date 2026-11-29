import { z } from 'zod';
export const expenseCategories=['Accommodation','Transportation','Food','Activities','Shopping','Miscellaneous'] as const;
export const currencies=['USD','INR','EUR','GBP'] as const;
export type Currency=typeof currencies[number];
/** Illustrative units per USD; not a live foreign-exchange feed. */
export const exchangeRates:Record<Currency,number>={USD:1,INR:83,EUR:.92,GBP:.79};
export function convertCurrency(value:number,from:Currency,to:Currency){return value/exchangeRates[from]*exchangeRates[to];}
export function money(value:number,currency:Currency='USD'){return new Intl.NumberFormat('en-US',{style:'currency',currency,maximumFractionDigits:2}).format(value);}
const isoDate=z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v=>Number.isFinite(Date.parse(v)),'Choose a valid date');
export function tripDays(start:string,end:string):string[]{
  const first=Date.parse(start+'T00:00:00Z'),last=Date.parse(end+'T00:00:00Z');
  if(!Number.isFinite(first)||!Number.isFinite(last)||last<first)return [];
  const count=Math.floor((last-first)/86400000)+1;
  if(count>366)return [];
  return Array.from({length:count},(_,i)=>new Date(first+i*86400000).toISOString().slice(0,10));
}
export const tripSchema=z.object({id:z.string(),name:z.string().trim().min(1,'Give your trip a name').max(80),destinationId:z.string().min(1),start:isoDate,end:isoDate,travellers:z.number().int().min(1).max(50),budget:z.number().min(0),preferences:z.array(z.string())}).refine(v=>tripDays(v.start,v.end).length>0,{message:'Return date must follow departure, and trips may be at most 366 days.',path:['end']});
export type Trip=z.infer<typeof tripSchema>;
export const activitySchema=z.object({id:z.string(),tripId:z.string(),date:isoDate,title:z.string().trim().min(1).max(100),description:z.string().max(500),location:z.string().max(150),time:z.string().regex(/^\d{2}:\d{2}$/),cost:z.number().min(0),category:z.string(),order:z.number()});
export type Activity=z.infer<typeof activitySchema>;
export const expenseSchema=z.object({id:z.string(),tripId:z.string(),title:z.string().trim().min(1).max(100),category:z.enum(expenseCategories),amount:z.number().min(0)});
export type Expense=z.infer<typeof expenseSchema>;
export const travelSchema=z.object({trips:z.array(tripSchema),activities:z.array(activitySchema),expenses:z.array(expenseSchema),displayName:z.string().max(60),currency:z.enum(currencies),recent:z.array(z.string())});
export type TravelData=z.infer<typeof travelSchema>;
export const emptyTravel:TravelData={trips:[],activities:[],expenses:[],displayName:'Traveller',currency:'USD',recent:[]};
export function budgetSummary(budget:number,expenses:Expense[]){const spent=Math.round(expenses.reduce((sum,e)=>sum+e.amount,0)*100)/100;return {spent,remaining:Math.round((budget-spent)*100)/100,percent:budget>0?Math.min(100,spent/budget*100):0};}
export function removeTrip(data:TravelData,id:string):TravelData{return {...data,trips:data.trips.filter(t=>t.id!==id),activities:data.activities.filter(a=>a.tripId!==id),expenses:data.expenses.filter(e=>e.tripId!==id)};}
export function saveTrip(data:TravelData,trip:Trip):TravelData{
 const days=new Set(tripDays(trip.start,trip.end));
 return {...data,trips:data.trips.some(t=>t.id===trip.id)?data.trips.map(t=>t.id===trip.id?trip:t):[...data.trips,trip],activities:data.activities.filter(a=>a.tripId!==trip.id || days.has(a.date))};
}
