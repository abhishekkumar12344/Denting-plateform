
import heroBooth from '../assets/images/hero_paint_booth_1798115547137.jpg';
import ceramicPolish from '../assets/images/luxury_ceramic_polish_1798115546996.jpg';
import motorcycleRepaint from '../assets/images/motorcycle_repaint_1798115546175.jpg';
import truckPaint from '../assets/images/commercial_truck_paint_1798115547647.jpg';
import dentBefore from '../assets/images/car_dent_before_1798115547888.jpg';
import dentAfter from '../assets/images/car_dent_after_1798115548003.jpg';

export const IMAGES = {
  heroBooth,
  ceramicPolish,
  motorcycleRepaint,
  truckPaint,
  dentBefore,
  dentAfter,
} as const;



export const BUSINESS_INFO = {
  name: 'ApexCoat AutoWorks',
  shortName: 'ApexCoat',
  tagline: 'Precision Bodywork & Downdraft Booth Finishing',
  phoneDisplay: '+91 80 4128 9450',
  phoneHref: '+918041289450',
  mobileDisplay: '+91 7030727291',
  whatsappNumber: '917030727291',
  email: 'service@apexcoat.in',
  addressLine1: 'Plot 42, Industrial Estate, Old Airport Road',
  addressLine2: 'Whitefield Cross, Bengaluru, Karnataka 560066',
  city: 'Bengaluru',
  hoursWeekday: 'Mon – Sat: 8:30 AM – 7:30 PM',
  hoursSunday: 'Sunday: 10:00 AM – 4:00 PM (By Appointment)',
  establishedYear: 2012,
  gstNote: 'Demo workshop details — easily configurable in src/data/assets.ts',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.6900%2C12.9500%2C77.7700%2C12.9900&layer=mapnik&marker=12.9698%2C77.7499',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Whitefield+Bengaluru+Karnataka',
} as const;
