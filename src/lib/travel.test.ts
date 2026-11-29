import { describe,it,expect } from 'vitest';
import { tripDays, tripSchema, budgetSummary, convertCurrency, removeTrip, emptyTravel, saveTrip } from './travel';
const trip={id:'t',name:'Bali break',destinationId:'bali',start:'2026-12-01',end:'2026-12-03',travellers:2,budget:1000,preferences:['Beaches']};
describe('travel planner rules',()=>{
 it('creates inclusive day sections from trip dates',()=>expect(tripDays(trip.start,trip.end)).toEqual(['2026-12-01','2026-12-02','2026-12-03']));
 it('rejects return dates before departure',()=>expect(tripSchema.safeParse({...trip,end:'2026-11-30'}).success).toBe(false));
 it('requires at least one traveller',()=>expect(tripSchema.safeParse({...trip,travellers:0}).success).toBe(false));
 it('requires a trip name',()=>expect(tripSchema.safeParse({...trip,name:' '}).success).toBe(false));
 it('calculates spending and remaining budget',()=>expect(budgetSummary(1000,[{id:'e',tripId:'t',title:'Hotel',category:'Accommodation',amount:250}])).toEqual({spent:250,remaining:750,percent:25}));
 it('shows a negative remaining budget when overspent',()=>expect(budgetSummary(100, [{id:'e',tripId:'t',title:'Food',category:'Food',amount:150}]).remaining).toBe(-50));
 it('uses illustrative INR conversion',()=>expect(convertCurrency(100,'USD','INR')).toBe(8300));
 it('supports illustrative EUR and GBP conversions',()=>{expect(convertCurrency(100,'USD','EUR')).toBe(92);expect(convertCurrency(100,'USD','GBP')).toBe(79);});
 it('deleting a trip removes its itinerary and expenses',()=>{const data={...emptyTravel,trips:[trip],activities:[{id:'a',tripId:'t',date:'2026-12-01',title:'Walk',description:'',location:'',time:'09:00',cost:0,category:'Nature',order:0}],expenses:[{id:'e',tripId:'t',title:'Hotel',category:'Accommodation' as const,amount:50}]};const next=removeTrip(data,'t');expect(next.trips).toEqual([]);expect(next.activities).toEqual([]);expect(next.expenses).toEqual([]);});
 it('editing trip dates removes activities outside the new dates',()=>{const data={...emptyTravel,trips:[trip],activities:[{id:'a',tripId:'t',date:'2026-12-03',title:'Walk',description:'',location:'',time:'09:00',cost:0,category:'Nature',order:0}]};expect(saveTrip(data,{...trip,end:'2026-12-02'}).activities).toEqual([]);});
});
