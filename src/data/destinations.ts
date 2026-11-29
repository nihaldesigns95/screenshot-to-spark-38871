import type { Destination, Category } from "@/types/globe";
import londonImage from "@/assets/london.jpg.asset.json";
import parisImage from "@/assets/paris.jpg.asset.json";
import romeImage from "@/assets/rome.jpg.asset.json";
import dubaiImage from "@/assets/dubai.jpg.asset.json";
import tokyoImage from "@/assets/tokyo.jpg.asset.json";
import kyotoImage from "@/assets/kyoto.jpg.asset.json";
import baliImage from "@/assets/bali.jpg.asset.json";
import singaporeImage from "@/assets/singapore.jpg.asset.json";
import bangkokImage from "@/assets/bangkok.jpg.asset.json";
import newyorkImage from "@/assets/new-york.jpg.asset.json";
import losangelesImage from "@/assets/los-angeles.jpg.asset.json";
import rioImage from "@/assets/rio.jpg.asset.json";
import capetownImage from "@/assets/cape-town.jpg.asset.json";
import sydneyImage from "@/assets/sydney.jpg.asset.json";
import mumbaiImage from "@/assets/mumbai.jpg.asset.json";
import jaipurImage from "@/assets/jaipur.jpg.asset.json";
import goaImage from "@/assets/goa.jpg.asset.json";
import reykjavikImage from "@/assets/reykjavik.jpg.asset.json";
export const categories: Category[] = ["Adventure", "Culture", "Beaches", "Nature", "City breaks", "Food & lifestyle"];
export const destinations: Destination[] = [
  { id: "london", name: "London", country: "United Kingdom", latitude: 51.5074, longitude: -0.1278, description: "Historic streets, inventive kitchens, and a city that never stops reinventing itself.", category: "Culture", budget: 145, season: "May \u2013 September", popularity: 96, image: londonImage.url },
  { id: "paris", name: "Paris", country: "France", latitude: 48.8566, longitude: 2.3522, description: "Slow mornings at sidewalk caf\u00e9s. Art, romance, and a little everyday magic.", category: "Culture", budget: 155, season: "April \u2013 June", popularity: 98, image: parisImage.url },
  { id: "rome", name: "Rome", country: "Italy", latitude: 41.9028, longitude: 12.4964, description: "Ancient wonders, sunlit piazzas, and pasta worth crossing an ocean for.", category: "Culture", budget: 110, season: "April \u2013 June", popularity: 94, image: romeImage.url },
  { id: "dubai", name: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708, description: "Desert adventures meet extraordinary skylines and warm Arabian waters.", category: "City breaks", budget: 160, season: "November \u2013 March", popularity: 91, image: dubaiImage.url },
  { id: "tokyo", name: "Tokyo", country: "Japan", latitude: 35.6762, longitude: 139.6503, description: "Neon-lit nights, quiet shrines, and a new discovery around every corner.", category: "City breaks", budget: 120, season: "March \u2013 May", popularity: 99, image: tokyoImage.url },
  { id: "kyoto", name: "Kyoto", country: "Japan", latitude: 35.0116, longitude: 135.7681, description: "Bamboo forests, timeless temples, and the gentle rhythm of old Japan.", category: "Culture", budget: 95, season: "March \u2013 May", popularity: 93, image: kyotoImage.url },
  { id: "bali", name: "Bali", country: "Indonesia", latitude: -8.4095, longitude: 115.1889, description: "Chase waterfalls, wander through emerald rice terraces, and find your own little paradise.", category: "Beaches", budget: 45, season: "April \u2013 October", popularity: 98, image: baliImage.url },
  { id: "singapore", name: "Singapore", country: "Singapore", latitude: 1.3521, longitude: 103.8198, description: "Garden-lined streets, vibrant hawker centres, and a world of flavours.", category: "Food & lifestyle", budget: 115, season: "February \u2013 April", popularity: 92, image: singaporeImage.url },
  { id: "bangkok", name: "Bangkok", country: "Thailand", latitude: 13.7563, longitude: 100.5018, description: "Golden temples, riverside markets, and unforgettable late-night street food.", category: "Food & lifestyle", budget: 40, season: "November \u2013 February", popularity: 95, image: bangkokImage.url },
  { id: "new-york", name: "New York", country: "United States", latitude: 40.7128, longitude: -74.006, description: "Big-city energy, iconic neighbourhoods, and stories on every street.", category: "City breaks", budget: 210, season: "April \u2013 June", popularity: 97, image: newyorkImage.url },
  { id: "los-angeles", name: "Los Angeles", country: "United States", latitude: 34.0522, longitude: -118.2437, description: "Pacific sunsets, creative neighbourhoods, and the freedom of the open road.", category: "City breaks", budget: 175, season: "March \u2013 May", popularity: 90, image: losangelesImage.url },
  { id: "rio", name: "Rio de Janeiro", country: "Brazil", latitude: -22.9068, longitude: -43.1729, description: "Mountains meet the ocean in a city with an irresistible rhythm.", category: "Adventure", budget: 65, season: "December \u2013 March", popularity: 93, image: rioImage.url },
  { id: "cape-town", name: "Cape Town", country: "South Africa", latitude: -33.9249, longitude: 18.4241, description: "Coastal trails, dramatic peaks, and vineyards beneath an endless sky.", category: "Adventure", budget: 70, season: "November \u2013 March", popularity: 92, image: capetownImage.url },
  { id: "sydney", name: "Sydney", country: "Australia", latitude: -33.8688, longitude: 151.2093, description: "Harbour mornings, ocean pools, and laid-back days beside the Pacific.", category: "Beaches", budget: 140, season: "September \u2013 November", popularity: 94, image: sydneyImage.url },
  { id: "mumbai", name: "Mumbai", country: "India", latitude: 19.076, longitude: 72.8777, description: "A spirited coastal city of street food, cinema, and extraordinary contrasts.", category: "Food & lifestyle", budget: 35, season: "November \u2013 February", popularity: 88, image: mumbaiImage.url },
  { id: "jaipur", name: "Jaipur", country: "India", latitude: 26.9124, longitude: 75.7873, description: "Rose-coloured palaces, intricate craftsmanship, and royal Rajasthani stories.", category: "Culture", budget: 30, season: "October \u2013 March", popularity: 90, image: jaipurImage.url },
  { id: "goa", name: "Goa", country: "India", latitude: 15.2993, longitude: 74.124, description: "Palm-lined shores, colourful villages, and days with nowhere to rush.", category: "Beaches", budget: 35, season: "November \u2013 February", popularity: 91, image: goaImage.url },
  { id: "reykjavik", name: "Reykjavik", country: "Iceland", latitude: 64.1466, longitude: -21.9426, description: "Wild volcanic landscapes, steaming lagoons, and nights under the northern lights.", category: "Nature", budget: 165, season: "June \u2013 August", popularity: 89, image: reykjavikImage.url },
];
export function filterDestinations(query: string, category: Category | "All" = "All") {
 const normalized = query.trim().toLowerCase();
 return destinations.filter(d => (category === "All" || d.category === category) && `${d.name} ${d.country}`.toLowerCase().includes(normalized));
}
