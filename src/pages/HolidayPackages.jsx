import {
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Compass,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
  Sparkles,
  Sun,
  Trees,
  Users,
  Waves,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import HolidayForm from '../components/HolidayForm.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'

const heroImage = '/images/holiday-hero-south-india.webp'
const ctaImage = '/images/holiday-cta-beach-hills.webp'

const heroHighlights = [
  'Family Holiday Enquiries',
  'Hill Station and Beach Trips',
  'Multi-Day Sightseeing Plans',
  'Multiple Vehicle Categories',
]

const categories = [
  {
    title: 'Family Holiday Packages',
    text: 'Travel planning for families looking for a relaxing holiday together.',
    image: '/images/family-group-outstation-travel.webp',
    alt: 'Family with luggage standing beside a cab before a road trip',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a family holiday package from Hyderabad.',
  },
  {
    title: 'Weekend Getaways',
    text: 'Short holiday trips from Hyderabad for weekend travel.',
    image: '/images/ananthagiri-hills-destination.webp',
    alt: 'Green hill view with trees and a winding path near Hyderabad',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a weekend getaway from Hyderabad.',
  },
  {
    title: 'Hill Station Packages',
    text: 'Explore scenic hill stations and nature destinations.',
    image: '/images/munnar-hill-station-destination.webp',
    alt: 'Tea plantation hills with mist and a winding road',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a hill station holiday from Hyderabad.',
  },
  {
    title: 'Beach Holiday Packages',
    text: 'Plan trips to popular coastal destinations.',
    image: '/images/gokarna-beach-destination.webp',
    alt: 'Beach with rocks, palm trees and calm sea waves',
    message: 'Hello SM Cabs and Tours, I would like to enquire about a beach holiday from Hyderabad.',
  },
  {
    title: 'Adventure & Nature Trips',
    text: 'Enquire about nature, sightseeing and adventure-oriented journeys.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green valley with hills and forest views on a holiday route',
    message: 'Hello SM Cabs and Tours, I would like to enquire about an adventure and nature trip from Hyderabad.',
  },
  {
    title: 'Customized Holiday Packages',
    text: 'Plan a journey based on preferred destinations, travel dates and group requirements.',
    image: '/images/about-travellers-road-trip-hyderabad.webp',
    alt: 'Travellers on a road trip with a car on an open highway',
    message: 'Hello SM Cabs and Tours, I would like to plan a customized holiday trip from Hyderabad.',
  },
]

const destinationGroups = [
  {
    id: 'holiday-andhra-pradesh',
    region: 'Andhra Pradesh',
    destinations: [
      {
        name: 'Araku Valley',
        text: 'A hill valley in Andhra Pradesh known for coffee plantations, green views and scenic drives.',
        image: '/images/araku-valley-tour-destination.webp',
        alt: 'Green valley with forested hills and coffee plants',
        href: '/hyderabad-to-araku-cab',
        linkLabel: 'Hyderabad to Araku Valley cab service',
      },
      {
        name: 'Visakhapatnam',
        text: 'A coastal city with beaches, hill viewpoints and a busy harbour.',
        image: '/images/visakhapatnam-holiday-destination.webp',
        alt: 'Coastal city with a beach, blue sea and green hills',
        href: '/hyderabad-to-visakhapatnam-cab',
        linkLabel: 'Hyderabad to Visakhapatnam cab service',
      },
      {
        name: 'Lambasingi',
        text: 'A cool hill village in Andhra Pradesh often visited for misty mornings and plantations.',
        image: '/images/lambasingi-hill-destination.webp',
        alt: 'Misty hill village with greenery and low clouds',
        href: '/destinations/andhra-pradesh',
        linkLabel: 'Explore Andhra Pradesh destinations',
      },
      {
        name: 'Vijayawada',
        text: 'A river-side city with temples, ghats and a well-known hill shrine.',
        image: '/images/vijayawada-tour-destination.webp',
        alt: 'River and city view with temple architecture in Vijayawada',
        href: '/hyderabad-to-vijayawada-cab',
        linkLabel: 'Hyderabad to Vijayawada cab service',
      },
    ],
  },
  {
    id: 'holiday-telangana',
    region: 'Telangana',
    destinations: [
      {
        name: 'Warangal',
        text: 'A historic city with forts, temples and stone gateways.',
        image: '/images/warangal-fort-destination.webp',
        alt: 'Historic stone fort walls and gateways in Warangal',
        href: '/hyderabad-to-warangal-cab',
        linkLabel: 'Hyderabad to Warangal cab service',
      },
      {
        name: 'Laknavaram',
        text: 'A lake destination surrounded by forested hills, popular for quiet day trips.',
        image: '/images/laknavaram-lake-destination.webp',
        alt: 'Calm lake with forested hills and a small boat',
        href: '/destinations/telangana',
        linkLabel: 'Explore Telangana destinations',
      },
      {
        name: 'Ananthagiri Hills',
        text: 'A green hill area near Hyderabad with viewpoints and temple trails.',
        image: '/images/ananthagiri-hills-destination.webp',
        alt: 'Green wooded hills with a path near Ananthagiri',
        href: '/hyderabad-to-vikarabad-cab',
        linkLabel: 'Hyderabad to Vikarabad cab service',
      },
    ],
  },
  {
    id: 'holiday-karnataka',
    region: 'Karnataka',
    destinations: [
      {
        name: 'Coorg',
        text: 'Coffee country with misty hills, plantations and waterfalls.',
        image: '/images/coorg-holiday-destination.webp',
        alt: 'Coffee plantation hills with mist and a small road',
        href: '/hyderabad-to-coorg-cab',
        linkLabel: 'Hyderabad to Coorg cab service',
      },
      {
        name: 'Mysore',
        text: 'A royal city known for its palace, gardens and markets.',
        image: '/images/mysore-palace-destination.webp',
        alt: 'Ornate palace with domes and gardens under a blue sky',
        href: '/destinations/karnataka',
        linkLabel: 'Explore Karnataka destinations',
      },
      {
        name: 'Hampi',
        text: 'A UNESCO-listed heritage site with temple ruins and boulder landscapes.',
        image: '/images/hampi-karnataka-travel-destination.webp',
        alt: 'Ancient stone temple ruins among rocky hills',
        href: '/hyderabad-to-hampi-cab',
        linkLabel: 'Hyderabad to Hampi cab service',
      },
      {
        name: 'Gokarna',
        text: 'A temple town on the coast with quiet beaches nearby.',
        image: '/images/gokarna-beach-destination.webp',
        alt: 'Coastal beach with rocks and palm trees at Gokarna',
        href: '/hyderabad-to-gokarna-cab',
        linkLabel: 'Hyderabad to Gokarna cab service',
      },
    ],
  },
  {
    id: 'holiday-kerala',
    region: 'Kerala',
    destinations: [
      {
        name: 'Munnar',
        text: 'Tea gardens, winding hill roads and cool weather.',
        image: '/images/munnar-hill-station-destination.webp',
        alt: 'Tea plantation hills with mist in Munnar',
        href: '/hyderabad-to-munnar-cab',
        linkLabel: 'Hyderabad to Munnar cab service',
      },
      {
        name: 'Alleppey',
        text: 'Backwaters, canals and houseboats in the Kerala lowlands.',
        image: '/images/alleppey-backwaters-destination.webp',
        alt: 'Houseboat on calm backwaters lined with coconut palms',
        href: '/destinations/kerala',
        linkLabel: 'Explore Kerala destinations',
      },
      {
        name: 'Wayanad',
        text: 'Forests, waterfalls and hill viewpoints in northern Kerala.',
        image: '/images/wayanad-hills-destination.webp',
        alt: 'Forested hills and a waterfall valley in Wayanad',
        href: '/destinations/kerala',
        linkLabel: 'Explore Kerala destinations',
      },
      {
        name: 'Thekkady',
        text: 'Spice plantations and wildlife surroundings near Periyar.',
        image: '/images/thekkady-spice-hills-destination.webp',
        alt: 'Spice plantation with tall trees and green hills',
        href: '/destinations/kerala',
        linkLabel: 'Explore Kerala destinations',
      },
    ],
  },
  {
    id: 'holiday-tamil-nadu',
    region: 'Tamil Nadu',
    destinations: [
      {
        name: 'Ooty',
        text: 'A hill station with tea gardens, lakes and colonial-era streets.',
        image: '/images/ooty-tea-gardens-destination.webp',
        alt: 'Rolling tea gardens under a blue sky in Ooty',
        href: '/hyderabad-to-ooty-cab',
        linkLabel: 'Hyderabad to Ooty cab service',
      },
      {
        name: 'Kodaikanal',
        text: 'A cool hill town with a lake, pine forests and viewpoints.',
        image: '/images/kodaikanal-lake-destination.webp',
        alt: 'Misty pine forest and lake viewpoint in Kodaikanal',
        href: '/hyderabad-to-kodaikanal-cab',
        linkLabel: 'Hyderabad to Kodaikanal cab service',
      },
      {
        name: 'Madurai',
        text: 'A temple city with grand gopurams and busy bazaars.',
        image: '/images/madurai-tamil-nadu-temple.webp',
        alt: 'Tall temple gopuram with carved towers in Madurai',
        href: '/hyderabad-to-madurai-cab',
        linkLabel: 'Hyderabad to Madurai cab service',
      },
      {
        name: 'Rameswaram',
        text: 'An island temple town with coastal views and long causeways.',
        image: '/images/rameswaram-coast-destination.webp',
        alt: 'Coastal temple town with palm trees near the sea',
        href: '/destinations/tamil-nadu',
        linkLabel: 'Explore Tamil Nadu destinations',
      },
      {
        name: 'Kanyakumari',
        text: 'The southern tip of India, known for sunrise and sunset sea views.',
        image: '/images/kanyakumari-coast-destination.webp',
        alt: 'Sea horizon at the southern coast with rocky shoreline',
        href: '/hyderabad-to-kanyakumari-cab',
        linkLabel: 'Hyderabad to Kanyakumari cab service',
      },
    ],
  },
  {
    id: 'holiday-other-destinations',
    region: 'Other Destinations',
    destinations: [
      {
        name: 'Goa',
        text: 'Beaches, Portuguese-era churches and relaxed coastal travel.',
        image: '/images/goa-beach-holiday-destination.webp',
        alt: 'Golden beach with palm trees and turquoise sea at sunset',
        href: '/hyderabad-to-goa-cab',
        linkLabel: 'Hyderabad to Goa cab service',
      },
      {
        name: 'Udupi',
        text: 'A coastal temple town with maths, beaches and local food.',
        image: '/images/udupi-krishna-matha-destination.webp',
        alt: 'Temple town street with traditional architecture in Udupi',
        href: '/hyderabad-to-udupi-cab',
        linkLabel: 'Hyderabad to Udupi cab service',
      },
      {
        name: 'Murudeshwar',
        text: 'A coastal town with a tall Shiva statue and sea-facing temple.',
        image: '/images/murudeshwar-temple-coast-destination.webp',
        alt: 'Temple tower beside the sea at Murudeshwar',
        href: '/hyderabad-to-murudeshwara-cab',
        linkLabel: 'Hyderabad to Murudeshwar cab service',
      },
    ],
  },
]

const travelOptions = [
  {
    title: 'One-Way Holiday Travel',
    text: 'Travel to your holiday destination without a return journey in the same vehicle.',
    icon: RouteIcon,
  },
  {
    title: 'Round-Trip Holiday Travel',
    text: 'Plan the journey to your destination and back with the same travel arrangement.',
    icon: Compass,
  },
  {
    title: 'Multi-Destination Journeys',
    text: 'Cover more than one place during a single holiday trip.',
    icon: MapPin,
  },
  {
    title: 'Family Holiday Transportation',
    text: 'Share your group size and travel needs for a family holiday journey.',
    icon: Heart,
  },
  {
    title: 'Group Holiday Transportation',
    text: 'Enquire about larger vehicles for group holidays and shared travel.',
    icon: Users,
  },
  {
    title: 'Multi-Day Sightseeing Trips',
    text: 'Plan several days of travel with sightseeing stops along the way.',
    icon: Sun,
  },
]

const vehicles = [
  {
    name: 'Mini',
    text: 'A compact option for small groups and short holiday trips.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback car parked on a road',
  },
  {
    name: 'Sedan',
    text: 'A comfortable option for couples and small families.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'White sedan car ready for a journey',
  },
  {
    name: 'SUV Ertiga',
    text: 'An option for families who prefer more space on the road.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'White SUV parked on an open road',
  },
  {
    name: 'Innova Crysta',
    text: 'A popular choice for family holidays and longer drives.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White Innova Crysta car parked near greenery',
  },
  {
    name: 'Tempo Traveller',
    text: 'An option for group travel and multi-day holiday journeys.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller van parked on a road',
  },
  {
    name: 'Bus',
    text: 'A larger option for group travel, functions and events.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

const benefits = [
  {
    title: 'Convenient WhatsApp Enquiries',
    text: 'Send your holiday details on WhatsApp and receive a reply from our team.',
    icon: MessageCircle,
  },
  {
    title: 'Multiple Vehicle Categories',
    text: 'Choose from Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories.',
    icon: Car,
  },
  {
    title: 'Family and Group Travel',
    text: 'Share your group size so we can discuss a suitable vehicle option.',
    icon: Users,
  },
  {
    title: 'One-Way and Round-Trip Options',
    text: 'Enquire about a single journey or a return trip with the same vehicle.',
    icon: RouteIcon,
  },
  {
    title: 'Customized Travel Planning',
    text: 'Plan your holiday around the places you want to visit.',
    icon: Sparkles,
  },
  {
    title: 'Direct Communication',
    text: 'Discuss your trip requirements and changes directly with our team.',
    icon: Phone,
  },
]

const steps = [
  {
    title: 'Choose Your Destination',
    text: 'Select the destination you want to explore.',
  },
  {
    title: 'Share Your Travel Details',
    text: 'Provide your dates, group size and travel requirements.',
  },
  {
    title: 'Discuss Your Travel Plan',
    text: 'Contact SM Cabs & Tours to discuss vehicle options and trip arrangements.',
  },
  {
    title: 'Confirm Your Booking',
    text: 'Finalize the arrangements directly with the team.',
  },
]

const faqs = [
  {
    q: 'What holiday packages can I enquire about from Hyderabad?',
    a: 'You can enquire about family holidays, weekend getaways, hill station trips, beach holidays, adventure and nature trips, and customized holiday journeys. Share your destination and travel dates to check what can be arranged.',
  },
  {
    q: 'Does SM Cabs & Tours offer family holiday travel?',
    a: 'Yes. Families can share their group size, destinations and preferred vehicle so our team can discuss a suitable travel option.',
  },
  {
    q: 'Can I plan a weekend trip from Hyderabad?',
    a: 'Yes. Share your preferred weekend dates and destination. Our team will confirm whether the trip can be arranged.',
  },
  {
    q: 'Can I enquire about hill station trips?',
    a: 'Yes. You can enquire about hill station journeys such as Araku Valley, Lambasingi, Coorg, Munnar, Ooty and Kodaikanal, subject to confirmation from our team.',
  },
  {
    q: 'Can I customize my holiday travel itinerary?',
    a: 'Yes. Share the destinations, dates and stops you prefer. Our team will discuss the travel plan and vehicle options with you.',
  },
  {
    q: 'Which vehicle categories can I enquire about?',
    a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability of a specific category must be confirmed with our team.',
  },
  {
    q: 'Can I book a vehicle for a multi-day holiday?',
    a: 'Yes. Tell us your travel dates, route and number of days so our team can discuss the arrangement.',
  },
  {
    q: 'Can I plan a holiday covering multiple destinations?',
    a: 'Yes. Share all the places you want to cover, and our team will discuss the route and travel time with you.',
  },
  {
    q: 'How can I know the holiday package price?',
    a: 'Prices depend on the destination, duration, vehicle and travel dates. Share these details on WhatsApp, and our team will provide the applicable fare for your plan.',
  },
  {
    q: 'How do I book a holiday trip with SM Cabs & Tours?',
    a: 'Contact us on WhatsApp with your destination, dates and group size. Discuss availability and fares, then confirm your booking after receiving the details from our team.',
  },
]

function DestinationCard({ name, text, image, alt, href, linkLabel }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_18px_40px_-32px_rgba(2,34,90,0.5)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(2,34,90,0.45)]">
      <div className="aspect-[4/3] overflow-hidden">
        {href ? (
          <a href={href} className="block h-full">
            <img
              src={image}
              alt={alt}
              width="1184"
              height="880"
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </a>
        ) : (
          <img
            src={image}
            alt={alt}
            width="1184"
            height="880"
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[17px] font-bold text-navy">
          {href ? (
            <a href={href} className="transition hover:text-blue">
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate">{text}</p>
        {href && (
          <a
            href={href}
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
          >
            {linkLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

export default function HolidayPackages() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Green hills, a lake and a winding road at sunrise on a South India holiday route"
          width="1392"
          height="752"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/85 via-navy/20 to-navy/45" />

        <div className="container-x pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/60">
              <li>
                <a href="/" className="transition hover:text-orange">
                  Home
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li className="text-white/85">Holiday Packages</li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p
                className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
                style={{ animationDelay: '60ms' }}
              >
                Holiday Package Services
              </p>

              <h1
                className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]"
                style={{ animationDelay: '130ms' }}
              >
                Holiday Packages from Hyderabad
              </h1>

              <div
                className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
                style={{ animationDelay: '200ms' }}
              />

              <p
                className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
                style={{ animationDelay: '260ms' }}
              >
                Explore beautiful holiday destinations from Hyderabad. Make your next holiday memorable with
                SM Cabs &amp; Tours. Explore family vacations, weekend getaways, hill station trips and
                customized holiday journeys from Hyderabad.
              </p>

              <div
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: '320ms' }}
              >
                <a href="#holiday-categories" className="btn-primary">
                  Explore Holiday Packages
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, I would like to plan a holiday trip from Hyderabad.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-light"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Plan Your Holiday on WhatsApp
                </a>
              </div>

              <p className="mt-4 text-[13px] text-white/60">
                Prefer to share details in one step?{' '}
                <a href="#holiday-enquiry" className="font-semibold text-orange underline underline-offset-4">
                  Use the holiday form
                </a>
                .
              </p>
            </div>

            <div
              className="animate-fade-up rounded-3xl border border-white/15 bg-white p-5 shadow-[0_30px_80px_-40px_rgba(2,34,90,0.85)] sm:p-6"
              style={{ animationDelay: '380ms' }}
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy/70">
                  Holiday Enquiry
                </p>
              </div>
              <h2 className="mt-2 font-display text-[19px] font-bold text-navy sm:text-xl">
                Tell Us About Your Holiday
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate">
                Fill in your details and send them to our team on WhatsApp.
              </p>
              <div className="mt-4">
                <HolidayForm idPrefix="holiday" compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight strip */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-3 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {heroHighlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] font-medium text-navy">
              <Check className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="holiday-categories" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Holiday Package Categories</p>
            <h2 className="mt-3 display-title">Choose the Holiday That Fits Your Plan</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Every trip is different. Start with the kind of holiday you have in mind, then share your
              destination and dates with our team.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Reveal key={category.title} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_20px_45px_-38px_rgba(2,34,90,0.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-30px_rgba(2,34,90,0.42)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-navy">{category.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">{category.text}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={waLink(category.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-blue"
                      >
                        Explore Package
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={waLink(category.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:text-navy"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp Enquiry
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl rounded-xl border border-navy/10 bg-mist px-4 py-3 text-[13px] leading-relaxed text-slate">
            These are suggested holiday categories for enquiry. Package prices, inclusions, hotel
            arrangements and travel durations are not fixed on this page. Confirm all details with our team.
          </p>
        </div>
      </section>

      {/* Destinations */}
      <section id="holiday-destinations" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Holiday Destinations</p>
            <h2 className="mt-3 display-title">Popular Holiday Destinations from Hyderabad</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Explore destinations our customers often ask about. These are suggestions for enquiry, not
              fixed routes. Confirm service feasibility with our team.
            </p>
          </Reveal>

          <div className="mt-12 space-y-12">
            {destinationGroups.map((group) => (
              <div key={group.id}>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-navy/10 pb-4">
                  <h3 className="font-display text-xl font-bold text-navy sm:text-[22px]">{group.region}</h3>
                  <p className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-blue">
                    {group.destinations.length} places
                  </p>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.destinations.map((destination, index) => (
                    <Reveal key={`${group.id}-${destination.name}`} delay={index * 50}>
                      <DestinationCard {...destination} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel options */}
      <section id="travel-options" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Holiday Travel Options</p>
            <h2 className="mt-3 display-title">Ways to Travel on Your Holiday</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Choose the travel style that suits your plan, then share the details with our team.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {travelOptions.map((option, index) => (
              <Reveal key={option.title} delay={index * 60}>
                <article className="flex h-full items-start gap-4 rounded-2xl border border-navy/10 bg-mist/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-navy/20 hover:bg-white hover:shadow-[0_22px_45px_-35px_rgba(2,34,90,0.5)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <option.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16px] font-bold text-navy">{option.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{option.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles */}
      <section id="vehicles" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Vehicle Options</p>
            <h2 className="mt-3 display-title">Pick a Vehicle for Your Holiday</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              These are enquiry categories. Vehicle models, seating capacity and luggage space are confirmed
              by our team for your trip.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal key={vehicle.name} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_18px_40px_-34px_rgba(2,34,90,0.5)] transition duration-300 hover:-translate-y-1">
                  <div className="aspect-[16/10] overflow-hidden bg-navy/5">
                    <img
                      src={vehicle.image}
                      alt={vehicle.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[17px] font-bold text-navy">{vehicle.name}</h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate">{vehicle.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about the ${vehicle.name} for a holiday trip from Hyderabad.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue transition hover:text-navy"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Enquire on WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={300}>
              <article className="flex h-full flex-col justify-center rounded-2xl bg-navy p-7 text-white">
                <Trees className="h-7 w-7 text-orange" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold">Not Sure Which Vehicle?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Tell us your group size, luggage and destinations. Our team will suggest a suitable
                  category for your holiday.
                </p>
                <a
                  href={waLink(
                    'Hello SM Cabs and Tours, please help me choose a vehicle for a holiday trip from Hyderabad.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask Our Team
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section id="why-us" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Why SM Cabs &amp; Tours</p>
            <h2 className="mt-3 display-title">Plan Your Holiday Travel with Confidence</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Speak directly with our team about your holiday trip. Tell us the places you want to visit,
              your dates and your group, and we will discuss the travel options.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-blue">
              <a href="/local-cab-services-hyderabad" className="underline-offset-4 hover:underline">
                Local cab services
              </a>
              <a href="/outstation-cabs-hyderabad" className="underline-offset-4 hover:underline">
                Outstation cabs
              </a>
              <a href="/pilgrimage-tour-packages-hyderabad" className="underline-offset-4 hover:underline">
                Pilgrimage tours
              </a>
              <a href="/destinations" className="underline-offset-4 hover:underline">
                Destinations
              </a>
            </div>

            <a
              href={waLink(defaultEnquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-7"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask a Question on WhatsApp
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 60}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-navy/10 bg-mist/60 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-orange shadow-sm">
                    <benefit.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-navy">{benefit.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate">{benefit.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section id="how-to-plan" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="section-label">Booking Process</p>
            <h2 className="mt-3 display-title">How to Plan Your Holiday</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Four simple steps to start your holiday plan with our team.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="relative h-full rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_18px_40px_-36px_rgba(2,34,90,0.5)]">
                  <span className="font-display text-[34px] font-extrabold leading-none text-navy/12">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[16px] font-bold text-navy">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={waLink(
                'Hello SM Cabs and Tours, I would like to plan a holiday trip from Hyderabad.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Start Your Holiday Plan
            </a>
            <a href={company.phoneHref} className="btn-navy">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Full enquiry form */}
      <section id="holiday-enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <p className="section-label">Holiday Planning Form</p>
            <h2 className="mt-3 display-title">Plan Your Holiday with Our Team</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate sm:text-base">
              Add your travel dates, group size and holiday category. The form opens WhatsApp with your
              details, so our team can reply with the arrangements.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Add your starting location and destination.
              </li>
              <li className="flex items-start gap-2.5">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Share your travel dates and trip duration.
              </li>
              <li className="flex items-start gap-2.5">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                Tell us your traveller count and preferred vehicle.
              </li>
            </ul>

            <a
              href={company.phoneHref}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-blue"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-navy/10 bg-mist p-6 shadow-[0_24px_60px_-45px_rgba(2,34,90,0.6)] sm:p-8">
              <HolidayForm idPrefix="plan" withCategory />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="section-label">Questions</p>
            <h2 className="mt-3 display-title">Frequently Asked Questions</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate">
              Have a different question about a holiday trip? Send it to us on WhatsApp.
            </p>
            <a
              href={waLink('Hello SM Cabs and Tours, I have a question about holiday packages from Hyderabad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="divide-y divide-navy/10 border-y border-navy/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left font-display text-[15px] font-semibold text-navy sm:text-base">
                    {faq.q}
                    <span
                      className="mt-0.5 text-lg leading-none text-blue transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="Beach and green hills at sunset on a South India holiday route"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/35" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Let&apos;s Plan a Holiday</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Your Next Holiday Starts with SM Cabs &amp; Tours
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Tell us where you want to go. Share your travel requirements and enquire about a holiday journey
              from Hyderabad.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#holiday-enquiry" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Plan Your Holiday
              </a>
              <a
                href={waLink(
                  'Hello SM Cabs and Tours, I would like to enquire about a holiday trip from Hyderabad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                WhatsApp {company.phoneDisplay}
              </a>
            </div>

            <p className="mt-4 text-[13px] text-white/60">
              Or message us directly on{' '}
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-orange underline underline-offset-4"
              >
                WhatsApp
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
