// Free stock photography (Pexels licence: free for commercial use, no attribution required).
// Sources are recorded in src/assets/stock/CREDITS.md.
import heroPort from '../assets/stock/skybarge-desktop.webp';
import airCargo from '../assets/stock/air-cargo.jpg';
import oceanShip from '../assets/stock/ocean-ship.jpg';
import warehouse from '../assets/stock/warehouse.jpg';
import customs from '../assets/stock/customs.jpg';
import heavyLift from '../assets/stock/heavy-lift.jpg';
import roadFreight from '../assets/stock/road-freight.jpg';
import portDusk from '../assets/stock/port-dusk.jpg';
import forklift from '../assets/stock/forklift.jpg';
import seaAerial from '../assets/stock/sea-aerial.jpg';

export const stock = { heroPort, airCargo, oceanShip, warehouse, customs, heavyLift, roadFreight, portDusk, forklift, seaAerial };
export type StockKey = keyof typeof stock;

export const stockAlt: Record<StockKey, string> = {
  heroPort: 'Aerial view of a busy container port with cranes and stacked containers',
  airCargo: 'Ground crew loading palletised cargo onto a wide-body aircraft',
  oceanShip: 'Container port with stacked containers at sunset',
  warehouse: 'Warehouse aisle lined with racks of palletised goods',
  customs: 'Inspector checking goods against records on a tablet',
  heavyLift: 'Over-dimensional cargo secured on a heavy-haul trailer',
  roadFreight: 'Truck and port cranes loading project cargo onto a ship',
  portDusk: 'Container port cranes at dusk',
  forklift: 'Forklift operator moving pallets in a warehouse',
  seaAerial: 'Aerial view of cargo ships at sea',
};
