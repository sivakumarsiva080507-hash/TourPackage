import  menu_2 from './menuimg1.jpg'
import  menu_3 from './menuimg2.jpg'
import  menu_4 from './menuimg3.jpg'
import  menu_5 from './menuimg4.jpg'
import  menu_6 from './menuimg5.jpg'
import  menu_7 from './menuimg6.jpg'
import menu_1 from './aero.jpg'
import playstore from './playstore.jpg'
import applestore from './applestore.jpg'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import beach_1 from './beach_1.jpg';
import beach_2 from './beach_2.jpg';
import beach_3 from './beach_3.jpg';
import beach_4 from './beach_4.jpg';
import international_1 from './international_1.jpg';
import international_2 from './international_2.jpg';
import international_3 from './international_3.jpg';
import international_4 from './international_4.jpg';
import luxury_1 from './luxury1.jpg';
import luxury_2 from './luxury2.jpg';
import luxury_3 from './luxury3.jpg';
import mountain_1 from './mountain_1.jpg';
import mountain_2 from './mountain_2.jpg';
import mountain_3 from './mountain_3.jpg';
import mountain_4 from './mountain_4.jpg';
import pilgrim_1 from './pilgrim_1.jpg';
import pilgrim_2 from './pilgrim_2.jpg';
import pilgrim_3 from './pilgrim_3.jpg';
import safari_1 from './safari_1.jpg';
import safari_2 from './safari_2.jpg';
import safari_3 from './safari_3.jpg';
import tick from './tick.png'
import hero from './1.png'

import hero2 from './heo2.png'
import hero3 from './hero3.png'


export const assets={
    hero,
    applestore,
    playstore,
    tick,
    hero2,
    hero3
}
export const menu_list=[
    {
        menu_name:"All",
        menu_image:menu_1
    },
    {
        menu_name:"Beach",
        menu_image:menu_2
    },
    {
        menu_name:"Mountain",
        menu_image:menu_3
    },
    {
        menu_name:"Safari",
        menu_image:menu_4
    },
    {
        menu_name:"Luxury",
        menu_image:menu_5
    },
    {
        menu_name:"Pilgrim",
        menu_image:menu_6
    },
    {
        menu_name:"International",
        menu_image:menu_7
    },
    
]

export const package_list = [

  // ================= BEACH =================

  {
    id: 1,
    name: "Maldives Paradise Escape",
    category: "Beach",
    country:"Maldives",
    price: 49999,
    image: beach_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
      "Day 1: Arrival in Male and resort check-in.",
      "Day 2: Snorkeling and Coral Island tour.",
      "Day 3: Dolphin cruise and water sports.",
      "Day 4: Spa treatment and beach relaxation.",
      "Day 5: Departure with unforgettable memories."
    ]
  },

  {
    id: 2,
    name: "Goa Coastal Adventure",
    category: "Beach",
    country:"Goa",
    price: 14999,
    image: beach_2,
    meals:"Meals included",
    duration:"4 Days / 3 Nights",
    description: [
      "Day 1: Arrival and North Goa sightseeing.",
      "Day 2: Visit Baga, Calangute & Candolim Beach.",
      "Day 3: Water sports and sunset cruise.",
      "Day 4: South Goa temples and beaches.",
      "Day 5: Shopping and departure."
    ]
  },

  {
    id: 3,
    name: "Bali Tropical Retreat",
    category: "Beach",
    country:"Bali",
    price: 69999,
    image: beach_3,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
      "Day 1: Arrival in Bali and hotel check-in.",
      "Day 2: Nusa Penida Island tour.",
      "Day 3: Uluwatu Temple and beach activities.",
      "Day 4: Traditional Balinese cultural show.",
      "Day 5: Departure."
    ]
  },

  {
    id: 4,
    name: "Andaman Island Holiday",
    category: "Beach",
    country:"Andaman & Nicobar",
    price: 28999,
    image: beach_4,
    meals:"Meals included",
    duration:"4 Days / 3 Nights",
    description: [
      "Day 1: Arrival at Port Blair.",
      "Day 2: Havelock Island and Radhanagar Beach.",
      "Day 3: Scuba diving and snorkeling.",
      "Day 4: Ross Island sightseeing.",
      "Day 5: Departure."
    ]
  },
  // ================= MOUNTAINS =================

{
    id: 5,
    name: "Swiss Alps Adventure",
    category: "Mountain",
    country:"Switzerland",
    price: 79999,
    image: mountain_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Zurich and hotel check-in.",
        "Day 2: Explore Interlaken and Lake Brienz.",
        "Day 3: Jungfraujoch - Top of Europe.",
        "Day 4: Mount Titlis excursion.",
        "Day 5: Departure."
    ]
},

{
    id: 6,
    name: "Manali Snow Escape",
    category: "Mountain",
    country:"Manali",
    price: 18999,
    image: mountain_2,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Manali.",
        "Day 2: Solang Valley adventure activities.",
        "Day 3: Rohtang Pass sightseeing.",
        "Day 4: Hidimba Temple & Mall Road.",
        "Day 5: Departure."
    ]
},

{
    id: 7,
    name: "Kashmir Paradise Tour",
    category: "Mountain",
    country:"Jammu & Kashmir",
    price: 26999,
    image: mountain_3,
    meals:"Meals included",
    duration:"4 Days / 3Nights",
    description: [
        "Day 1: Arrival in Srinagar.",
        "Day 2: Gulmarg sightseeing.",
        "Day 3: Pahalgam tour.",
        "Day 4: Dal Lake Shikara ride.",
        "Day 5: Departure."
    ]
},

{
    id: 8,
    name: "Ooty Hill Retreat",
    category: "Mountain",
    country:"Ooty",
    price: 14999,
    image: mountain_4,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Ooty.",
        "Day 2: Botanical Garden & Ooty Lake.",
        "Day 3: Doddabetta Peak.",
        "Day 4: Coonoor toy train ride.",
        "Day 5: Departure."
    ]
},

// ================= SAFARI =================

{
    id: 9,
    name: "Kenya Wildlife Safari",
    category: "Safari",
    country:"Kenya",
    price: 99999,
    image: safari_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Nairobi.",
        "Day 2: Maasai Mara Safari.",
        "Day 3: Big Five wildlife experience.",
        "Day 4: Lake Naivasha boat safari.",
        "Day 5: Departure."
    ]
},

{
    id: 10,
    name: "Tanzania Safari Expedition",
    category: "Safari",
    country:"Tanzania",
    price: 109999,
    image: safari_2,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Arusha.",
        "Day 2: Serengeti National Park.",
        "Day 3: Ngorongoro Crater tour.",
        "Day 4: Tarangire National Park.",
        "Day 5: Departure."
    ]
},

{
    id: 11,
    name: "Ranthambore Tiger Safari",
    category: "Safari",
    country:"Ranthambore",
    price: 22999,
    image: safari_3,
    meals:"Meals included",
    duration:"4 Days / 3 Nights",
    description: [
        "Day 1: Arrival in Ranthambore.",
        "Day 2: Morning Tiger Safari.",
        "Day 3: Fort visit & evening safari.",
        "Day 4: Local village experience.",
        "Day 5: Departure."
    ]
},

// ================= PILGRIMS =================

{
    id: 12,
    name: "Char Dham Yatra",
    country:"Haridiwar",
    category: "Pilgrim",
    price: 34999,
    image: pilgrim_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Haridwar arrival.",
        "Day 2: Yamunotri Darshan.",
        "Day 3: Gangotri Temple.",
        "Day 4: Kedarnath Temple.",
        "Day 5: Badrinath & Departure."
    ]
},

{
    id: 13,
    name: "Kashi Spiritual Tour",
    category: "Pilgrim",
    country:"Kasi",
    price: 15999,
    image: pilgrim_2,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Varanasi.",
        "Day 2: Kashi Vishwanath Temple.",
        "Day 3: Ganga Aarti.",
        "Day 4: Sarnath visit.",
        "Day 5: Departure."
    ]
},

{
    id: 14,
    name: "Tirupati Divine Journey",
    country:"Tirupati",
    category: "Pilgrim",
    price: 9999,
    image: pilgrim_3,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Tirupati arrival.",
        "Day 2: Lord Venkateswara Darshan.",
        "Day 3: Padmavathi Temple.",
        "Day 4: Local sightseeing.",
        "Day 5: Departure."
    ]
},

// ================= INTERNATIONAL =================

{
    id: 15,
    name: "Europe Highlights",
    country:"France",
    category: "International",
    price: 129999,
    image: international_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Paris.",
        "Day 2: Eiffel Tower & Seine Cruise.",
        "Day 3: Switzerland tour.",
        "Day 4: Lucerne sightseeing.",
        "Day 5: Departure."
    ]
},

{
    id: 16,
    name: "Singapore & Malaysia",
    country:"Singapore & Malaysia",
    category: "International",
    price: 74999,
    image: international_2,
    meals:"Meals included",
    duration:"4 Days / 3 Nights",
    description: [
        "Day 1: Arrival in Singapore.",
        "Day 2: Universal Studios.",
        "Day 3: Sentosa Island.",
        "Day 4: Kuala Lumpur City Tour.",
        "Day 5: Departure."
    ]
},

{
    id: 17,
    name: "Thailand Explorer",
    country:"Thailand",
    category: "International",
    price: 59999,
    image: international_3,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Bangkok arrival.",
        "Day 2: Grand Palace.",
        "Day 3: Pattaya Coral Island.",
        "Day 4: Floating Market.",
        "Day 5: Departure."
    ]
},

{
    id: 18,
    name: "Dubai Discovery",
    country:"Dubai",
    category: "International",
    price: 84999,
    image: international_4,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Arrival in Dubai.",
        "Day 2: Burj Khalifa.",
        "Day 3: Desert Safari.",
        "Day 4: Dubai Marina Cruise.",
        "Day 5: Departure."
    ]
},

// ================= LUXURY =================

{
    id: 19,
    name: "Dubai Luxury Escape",
    country:"Dubai",
    category: "Luxury",
    price: 189999,
    image: luxury_1,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Check-in at Burj Al Arab.",
        "Day 2: Private yacht cruise.",
        "Day 3: Desert luxury camp.",
        "Day 4: VIP shopping experience.",
        "Day 5: Departure."
    ]
},

{
    id: 20,
    name: "Paris Premium Vacation",
    country:"Paris",
    category: "Luxury",
    price: 239999,
    image: luxury_2,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Luxury hotel check-in.",
        "Day 2: Eiffel Tower VIP access.",
        "Day 3: Disneyland Paris.",
        "Day 4: River Seine dinner cruise.",
        "Day 5: Departure."
    ]
},

{
    id: 21,
    name: "Swiss Luxury Retreat",
    country:"Switzerland",
    category: "Luxury",
    price: 259999,
    image: luxury_3,
    meals:"Meals included",
    duration:"5 Days / 4 Nights",
    description: [
        "Day 1: Zurich luxury stay.",
        "Day 2: Glacier Express journey.",
        "Day 3: Private Alps helicopter ride.",
        "Day 4: Fine dining experience.",
        "Day 5: Departure."
    ]
},



];