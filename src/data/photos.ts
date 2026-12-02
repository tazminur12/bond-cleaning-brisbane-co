/**
 * Bond Cleaning Brisbane Co. before/after catalog (Photo Guide for Dev Team, Dec 2026).
 * Keep file names + alt text exactly as supplied. Area pages: alt says "in Brisbane", never a suburb.
 */
import type { ImageMetadata } from 'astro';
import ovenBefore from '../assets/photos/bond-cleaning-brisbane-oven-door-before.jpg';
import ovenAfter from '../assets/photos/bond-cleaning-brisbane-oven-door-after.jpg';

import p01 from '../assets/photos/01-oven-cleaning-brisbane-before-after.webp';
import p02 from '../assets/photos/02-bathroom-bond-cleaning-brisbane-before-after.webp';
import p03 from '../assets/photos/03-shower-grout-cleaning-brisbane-before-after.webp';
import p04 from '../assets/photos/04-kitchen-sink-benchtop-bond-cleaning-brisbane-before-after.webp';
import p05 from '../assets/photos/05-oven-door-cleaning-brisbane-before-after.webp';
import p06 from '../assets/photos/06-carpet-steam-cleaning-brisbane-before-after.webp';
import p07 from '../assets/photos/07-bedroom-carpet-steam-cleaning-brisbane-before-after.webp';
import p08 from '../assets/photos/08-carpet-stain-cleaning-bedroom-brisbane-before-after.webp';
import p09 from '../assets/photos/09-stair-carpet-steam-cleaning-brisbane-before-after.webp';
import p10 from '../assets/photos/10-timber-floor-end-of-lease-cleaning-brisbane-before-after.webp';
import p11 from '../assets/photos/11-bathtub-bond-cleaning-brisbane-before-after.webp';
import p12 from '../assets/photos/12-shower-screen-cleaning-brisbane-before-after.webp';
import p13 from '../assets/photos/13-ensuite-end-of-lease-cleaning-brisbane-before-after.webp';
import p14 from '../assets/photos/14-toilet-cleaning-bond-clean-brisbane-before-after.webp';
import p15 from '../assets/photos/15-apartment-bathroom-bond-cleaning-brisbane-before-after.webp';
import p16 from '../assets/photos/16-apartment-shower-end-of-lease-cleaning-brisbane-before-after.webp';
import p17 from '../assets/photos/17-apartment-laundry-bond-cleaning-brisbane-before-after.webp';
import p18 from '../assets/photos/18-laundry-bond-cleaning-brisbane-before-after.webp';
import p19 from '../assets/photos/19-ceiling-fan-cleaning-bond-clean-brisbane-before-after.webp';
import p20 from '../assets/photos/20-kitchen-cupboard-cleaning-brisbane-before-after.webp';
import p21 from '../assets/photos/21-mattress-steam-cleaning-brisbane-before-after.webp';

export type PhotoKey =
  | 'oven'
  | 'bathroom'
  | 'shower'
  | 'kitchenSink'
  | 'ovenDoor'
  | 'carpet'
  | 'bedroomCarpet'
  | 'carpetStain'
  | 'stairCarpet'
  | 'timberFloor'
  | 'bathtub'
  | 'showerScreen'
  | 'ensuite'
  | 'toilet'
  | 'aptBathroom'
  | 'aptShower'
  | 'aptLaundry'
  | 'laundry'
  | 'fan'
  | 'cupboard'
  | 'mattress';

export interface Photo {
  key: PhotoKey;
  src: ImageMetadata;
  file: string;
  alt: string;
  caption: string;
  room: 'Kitchen' | 'Bathroom' | 'Carpet' | 'Laundry' | 'Floors' | 'Fans' | 'Bedroom';
  service: string;
}

export const photos: Record<PhotoKey, Photo> = {
  oven: {
    key: 'oven',
    src: p01,
    file: '01-oven-cleaning-brisbane-before-after',
    alt: 'Oven before and after an end of lease oven clean in Brisbane',
    caption: 'Oven before and after an end of lease oven clean in Brisbane',
    room: 'Kitchen',
    service: '/oven-cleaning-brisbane/',
  },
  bathroom: {
    key: 'bathroom',
    src: p02,
    file: '02-bathroom-bond-cleaning-brisbane-before-after',
    alt: 'Rental bathroom before and after a bond clean in Brisbane, with dull tiles cleaned to bright',
    caption: 'Rental bathroom before and after a bond clean in Brisbane, with dull tiles cleaned to bright',
    room: 'Bathroom',
    service: '/end-of-lease-cleaning-brisbane/',
  },
  shower: {
    key: 'shower',
    src: p03,
    file: '03-shower-grout-cleaning-brisbane-before-after',
    alt: 'Shower tiles and grout before and after end of lease cleaning in Brisbane',
    caption: 'Shower tiles and grout before and after end of lease cleaning in Brisbane',
    room: 'Bathroom',
    service: '/end-of-lease-cleaning-brisbane/',
  },
  kitchenSink: {
    key: 'kitchenSink',
    src: p04,
    file: '04-kitchen-sink-benchtop-bond-cleaning-brisbane-before-after',
    alt: 'Kitchen sink and stone benchtop before and after a bond clean in Brisbane',
    caption: 'Kitchen sink and stone benchtop before and after a bond clean in Brisbane',
    room: 'Kitchen',
    service: '/end-of-lease-cleaning-brisbane/',
  },
  ovenDoor: {
    key: 'ovenDoor',
    src: p05,
    file: '05-oven-door-cleaning-brisbane-before-after',
    alt: 'Greasy oven door glass before and after oven cleaning for a Brisbane bond clean',
    caption: 'Greasy oven door glass before and after oven cleaning for a Brisbane bond clean',
    room: 'Kitchen',
    service: '/oven-cleaning-brisbane/',
  },
  carpet: {
    key: 'carpet',
    src: p06,
    file: '06-carpet-steam-cleaning-brisbane-before-after',
    alt: 'Carpet before and after steam cleaning at the end of a Brisbane lease',
    caption: 'Carpet before and after steam cleaning at the end of a Brisbane lease',
    room: 'Carpet',
    service: '/carpet-steam-cleaning-brisbane/',
  },
  bedroomCarpet: {
    key: 'bedroomCarpet',
    src: p07,
    file: '07-bedroom-carpet-steam-cleaning-brisbane-before-after',
    alt: 'Bedroom carpet before and after steam cleaning for a bond clean in Brisbane',
    caption: 'Bedroom carpet before and after steam cleaning for a bond clean in Brisbane',
    room: 'Carpet',
    service: '/carpet-steam-cleaning-brisbane/',
  },
  carpetStain: {
    key: 'carpetStain',
    src: p08,
    file: '08-carpet-stain-cleaning-bedroom-brisbane-before-after',
    alt: 'Bedroom carpet with marks before and after carpet steam cleaning in Brisbane',
    caption: 'Bedroom carpet with marks before and after carpet steam cleaning in Brisbane',
    room: 'Carpet',
    service: '/carpet-stain-removal-brisbane/',
  },
  stairCarpet: {
    key: 'stairCarpet',
    src: p09,
    file: '09-stair-carpet-steam-cleaning-brisbane-before-after',
    alt: 'Carpeted stairs before and after steam cleaning in a Brisbane townhouse',
    caption: 'Carpeted stairs before and after steam cleaning in a Brisbane townhouse',
    room: 'Carpet',
    service: '/house-bond-cleaning-brisbane/',
  },
  timberFloor: {
    key: 'timberFloor',
    src: p10,
    file: '10-timber-floor-end-of-lease-cleaning-brisbane-before-after',
    alt: 'Timber living room floor before and after end of lease cleaning in Brisbane',
    caption: 'Timber living room floor before and after end of lease cleaning in Brisbane',
    room: 'Floors',
    service: '/house-bond-cleaning-brisbane/',
  },
  bathtub: {
    key: 'bathtub',
    src: p11,
    file: '11-bathtub-bond-cleaning-brisbane-before-after',
    alt: 'Bathtub and tiles before and after a bond clean in Brisbane',
    caption: 'Bathtub and tiles before and after a bond clean in Brisbane',
    room: 'Bathroom',
    service: '/vacate-cleaning-brisbane/',
  },
  showerScreen: {
    key: 'showerScreen',
    src: p12,
    file: '12-shower-screen-cleaning-brisbane-before-after',
    alt: 'Glass shower screen before and after end of lease cleaning in Brisbane',
    caption: 'Glass shower screen before and after end of lease cleaning in Brisbane',
    room: 'Bathroom',
    service: '/move-in-cleaning-brisbane/',
  },
  ensuite: {
    key: 'ensuite',
    src: p13,
    file: '13-ensuite-end-of-lease-cleaning-brisbane-before-after',
    alt: 'Ensuite shower and toilet before and after an end of lease clean in Brisbane',
    caption: 'Ensuite shower and toilet before and after an end of lease clean in Brisbane',
    room: 'Bathroom',
    service: '/vacate-cleaning-brisbane/',
  },
  toilet: {
    key: 'toilet',
    src: p14,
    file: '14-toilet-cleaning-bond-clean-brisbane-before-after',
    alt: 'Downstairs toilet and basin before and after a bond clean in Brisbane',
    caption: 'Downstairs toilet and basin before and after a bond clean in Brisbane',
    room: 'Bathroom',
    service: '/move-out-cleaning-brisbane/',
  },
  aptBathroom: {
    key: 'aptBathroom',
    src: p15,
    file: '15-apartment-bathroom-bond-cleaning-brisbane-before-after',
    alt: 'Apartment bathroom before and after a bond clean in Brisbane',
    caption: 'Apartment bathroom before and after a bond clean in Brisbane',
    room: 'Bathroom',
    service: '/apartment-bond-cleaning-brisbane/',
  },
  aptShower: {
    key: 'aptShower',
    src: p16,
    file: '16-apartment-shower-end-of-lease-cleaning-brisbane-before-after',
    alt: 'Apartment shower and toilet before and after end of lease cleaning in Brisbane',
    caption: 'Apartment shower and toilet before and after end of lease cleaning in Brisbane',
    room: 'Bathroom',
    service: '/apartment-bond-cleaning-brisbane/',
  },
  aptLaundry: {
    key: 'aptLaundry',
    src: p17,
    file: '17-apartment-laundry-bond-cleaning-brisbane-before-after',
    alt: 'Apartment laundry before and after a bond clean in Brisbane',
    caption: 'Apartment laundry before and after a bond clean in Brisbane',
    room: 'Laundry',
    service: '/apartment-bond-cleaning-brisbane/',
  },
  laundry: {
    key: 'laundry',
    src: p18,
    file: '18-laundry-bond-cleaning-brisbane-before-after',
    alt: 'Laundry tub and cupboard before and after a bond clean in Brisbane',
    caption: 'Laundry tub and cupboard before and after a bond clean in Brisbane',
    room: 'Laundry',
    service: '/move-out-cleaning-brisbane/',
  },
  fan: {
    key: 'fan',
    src: p19,
    file: '19-ceiling-fan-cleaning-bond-clean-brisbane-before-after',
    alt: 'Dusty ceiling fan before and after cleaning during a Brisbane bond clean',
    caption: 'Dusty ceiling fan before and after cleaning during a Brisbane bond clean',
    room: 'Fans',
    service: '/house-bond-cleaning-brisbane/',
  },
  cupboard: {
    key: 'cupboard',
    src: p20,
    file: '20-kitchen-cupboard-cleaning-brisbane-before-after',
    alt: 'Under-sink kitchen cupboard before and after end of lease cleaning in Brisbane',
    caption: 'Under-sink kitchen cupboard before and after end of lease cleaning in Brisbane',
    room: 'Kitchen',
    service: '/move-in-cleaning-brisbane/',
  },
  mattress: {
    key: 'mattress',
    src: p21,
    file: '21-mattress-steam-cleaning-brisbane-before-after',
    alt: 'Mattress before and after steam cleaning in a Brisbane rental',
    caption: 'Mattress before and after steam cleaning in a Brisbane rental',
    room: 'Bedroom',
    service: '/mattress-cleaning-brisbane/',
  },
};

/** Our Work gallery — photos 01 → 21. */
export const photoOrder: PhotoKey[] = [
  'oven', 'bathroom', 'shower', 'kitchenSink', 'ovenDoor', 'carpet', 'bedroomCarpet',
  'carpetStain', 'stairCarpet', 'timberFloor', 'bathtub', 'showerScreen', 'ensuite',
  'toilet', 'aptBathroom', 'aptShower', 'aptLaundry', 'laundry', 'fan', 'cupboard', 'mattress',
];

/** Homepage gallery strip — 01, 02, 04, 07. */
export const homePhotos: PhotoKey[] = ['oven', 'bathroom', 'kitchenSink', 'bedroomCarpet'];

export const slider = {
  before: ovenBefore,
  after: ovenAfter,
  alt: 'Greasy oven door glass before and after oven cleaning for a Brisbane bond clean',
};
