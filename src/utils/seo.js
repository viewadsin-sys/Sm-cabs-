import { company } from '../config/company.js'
import { blogPosts } from '../data/blogPosts.js'
import { corporateAreas } from '../data/corporateAreas.js'
import { localCabAreas } from '../data/localCabAreas.js'
import { airportAreas } from '../data/airportAreas.js'
import { vehiclePages } from '../data/vehiclePages.js'
import { vehicleLocationPages } from '../data/vehicleLocationPages.js'
import {
  oneWayService,
  roundTripService,
  multiDayService,
} from '../data/servicePages.js'

export const pages = {
  '/': {
    title: 'SM Travels | Outstation Cabs & Tours from Hyderabad',
    description:
      'Book outstation cabs from Hyderabad with SM Travels. Explore Tirupati, Srisailam, Araku, Vijayawada and South India with convenient cab booking.',
    keywords: [
      'Outstation Cabs from Hyderabad',
      'Cab Services in Hyderabad',
      'Cab Booking in Hyderabad',
      'Outstation Taxi Services',
      'Hyderabad Outstation Cabs',
      'Hyderabad to Tirupati Cab',
      'Hyderabad to Srisailam Cab',
      'Hyderabad to Araku Cab',
      'Hyderabad Sightseeing Cabs',
      'Pilgrimage Tour Packages',
      'South India Tour Packages',
      'One Way Cab Services',
      'Round Trip Cab Services',
      'Family Tour Cab Services',
      'Tourist Cab Booking',
    ],
    image: '/images/sm-travels-hyderabad-outstation-cab.webp',
    imageAlt: 'White SUV cab on a highway through green hills at sunrise',
    faqs: [
      {
        q: 'Does SM Travels provide outstation cab services from Hyderabad?',
        a: 'SM Travels accepts enquiries for outstation journeys from Hyderabad to popular destinations across Telangana, Andhra Pradesh and other parts of South India. Contact us through WhatsApp to discuss your travel requirements.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Tirupati?',
        a: 'You can enquire about a cab journey from Hyderabad to Tirupati and Tirumala. Share your travel date, pickup location, passenger count and trip type through WhatsApp.',
      },
      {
        q: 'Do you provide Hyderabad to Srisailam cab services?',
        a: 'You can contact SM Travels to enquire about travel arrangements from Hyderabad to Srisailam, including your preferred travel schedule.',
      },
      {
        q: 'Can I book a one-way cab?',
        a: 'You can enquire about one-way cab services by sharing your pickup and drop-off locations along with your preferred travel date.',
      },
      {
        q: 'Do you offer round-trip cab booking?',
        a: 'You can enquire about round-trip cab arrangements for pilgrimage visits, family trips and outstation journeys.',
      },
      {
        q: 'Can I plan a multi-day tour?',
        a: 'Yes, you can share your preferred destinations, travel dates and itinerary to discuss multi-day travel arrangements.',
      },
      {
        q: 'Which types of vehicles can I enquire about?',
        a: 'You can specify Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus as your preferred vehicle category. Availability will need to be confirmed.',
      },
      {
        q: 'How can I book a cab with SM Travels?',
        a: "You can book by sending your travel details through our website's WhatsApp enquiry form or by contacting us directly at +91 80082 38450.",
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your pickup location, destination, travel date, trip type and preferred vehicle. The fare can be discussed based on your journey requirements.',
      },
      {
        q: 'Can I book a cab for temple sightseeing?',
        a: 'You can enquire about pilgrimage and temple sightseeing journeys to destinations such as Tirupati, Srisailam, Srikalahasti, Yadagirigutta and Mantralayam.',
      },
    ],
  },
  '/about': {
    title: 'About SM Travels | Travel & Cab Services in Hyderabad',
    description:
      'Discover SM Travels, offering local cab enquiries, outstation trips, airport transfers, pilgrimage tours and holiday travel services from Hyderabad.',
    keywords: [
      'SM Travels',
      'Travel Services in Hyderabad',
      'Outstation Cab Services',
      'Cab Booking Services',
      'Airport Transfer Services',
      'Pilgrimage Tour Services',
      'South India Travel Services',
      'Holiday Travel Services',
      'Local Cab Services',
    ],
    image: '/images/about-hero-indian-highway.webp',
    imageAlt: 'Premium white SUV on a scenic Indian highway at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    aboutPage: true,
  },
  '/services': {
    title: 'Local, Airport & Outstation Cabs in Hyderabad | SM Travels',
    description:
      'Looking for cab services in Hyderabad? Enquire about local cabs, airport transfers, outstation trips, pilgrimage tours and holiday travel with SM Travels.',
    keywords: [
      'Cab Services in Hyderabad',
      'Cab Service Near Me',
      'Taxi Service Near Me',
      'Local Cab Services',
      'Outstation Cabs from Hyderabad',
      'Airport Cab Near Me',
      'Local Taxi Booking Hyderabad',
      'Hyderabad Airport Taxi',
      'Outstation Taxi Near Me',
      'One Way Cab Services',
      'Round Trip Cab Services',
      'Pilgrimage Taxi Services',
      'Holiday Cab Services',
      'Car Rental Near Me',
      'Call Taxi Near Me',
    ],
    image: '/images/services-hero-premium-cab-highway.webp',
    imageAlt: 'Premium white SUV with a driver on a palm-lined South Indian highway at golden hour',
    service: {
      name: 'Cab and Travel Services in Hyderabad',
      type: 'Cab booking and travel enquiry services',
      description:
        'Enquiries for local cabs, airport transfers, outstation trips, pilgrimage journeys, holiday travel and corporate cab services from Hyderabad.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
    services: [
      {
        name: 'Local Cab Services in Hyderabad',
        description:
          'Local cab and city travel enquiries in Hyderabad for appointments, shopping trips and everyday journeys.',
      },
      {
        name: 'Outstation Cabs from Hyderabad',
        description:
          'Outstation, one-way, round-trip and intercity cab enquiries from Hyderabad for family, group and business travel.',
      },
      {
        name: 'Airport Pickup and Drop Services',
        description:
          'Airport transfer enquiries based on your pickup location, flight schedule and preferred travel time.',
      },
      {
        name: 'Pilgrimage Cab Services',
        description:
          'Temple and pilgrimage travel enquiries to destinations such as Tirupati, Srisailam, Srikalahasti and Yadagirigutta.',
      },
      {
        name: 'Holiday Travel Across South India',
        description:
          'Holiday and sightseeing travel enquiries to destinations such as Araku Valley, Hampi, Gokarna, Madurai and Kanyakumari.',
      },
    ],
    faqs: [
      {
        q: 'How can I book a cab with SM Travels?',
        a: 'You can send your pickup location, destination, travel date and preferred vehicle through our WhatsApp enquiry option.',
      },
      {
        q: 'Do you provide local cab services in Hyderabad?',
        a: 'You can contact us to enquire about local cab booking and city travel arrangements in Hyderabad.',
      },
      {
        q: 'Can I enquire about outstation cabs?',
        a: 'Yes. Share your destination and travel requirements to discuss outstation cab arrangements.',
      },
      {
        q: 'Do you provide airport pickup and drop services?',
        a: 'You can enquire about airport transfers by sharing your pickup location and flight schedule.',
      },
      {
        q: 'Can I book a cab for Tirupati or Srisailam?',
        a: 'You can enquire about pilgrimage journeys to Tirupati, Srisailam and other popular temple destinations.',
      },
      {
        q: 'Can I request a one-way cab?',
        a: 'You can enquire about one-way travel arrangements by sharing your pickup and drop-off locations.',
      },
      {
        q: 'Which vehicles can I choose?',
        a: 'You can specify Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus as your preferred vehicle category, subject to availability.',
      },
      {
        q: 'How can I check the fare?',
        a: 'Share your journey details through WhatsApp to discuss the estimated fare.',
      },
    ],
  },
  '/destinations': {
    title: 'Pilgrimage & Tourist Places from Hyderabad | SM Travels',
    description:
      'Explore tourist places and pilgrimage destinations from Hyderabad with SM Travels. Enquire about cabs to Tirupati, Srisailam, Araku, Vijayawada and more.',
    keywords: [
      'Tourist Places Near Hyderabad',
      'Tourist Places from Hyderabad',
      'Pilgrimage Tours from Hyderabad',
      'Hyderabad to Tirupati Cab',
      'Hyderabad to Srisailam Cab',
      'Hyderabad to Araku Cab',
      'Hyderabad to Vijayawada Taxi',
      'Outstation Cab Services Hyderabad',
      'Family Tour Packages from Hyderabad',
      'South India Tourist Places by Cab',
    ],
    image: '/images/destinations-hero-south-india.webp',
    imageAlt: 'Scenic South Indian destination with a temple gopuram, green hills and a road at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
    ],
    faqs: [
      {
        q: 'Which destinations can I visit from Hyderabad by cab?',
        a: 'You can enquire about cab journeys from Hyderabad to destinations such as Tirupati, Srisailam, Araku Valley, Vijayawada, Hampi, Gokarna and other places across South India. Share your destination and travel date to discuss arrangements.',
      },
      {
        q: 'Can I book a cab for Tirupati and Srisailam?',
        a: 'Yes. You can enquire about pilgrimage journeys to Tirupati, Srisailam and other popular temple destinations. Share your travel date, pickup location and passenger details through WhatsApp.',
      },
      {
        q: 'Do you provide outstation one-way and round-trip cab options?',
        a: 'You can enquire about both one-way and round-trip travel arrangements by sharing your pickup and drop-off locations.',
      },
      {
        q: 'Can families book cabs for pilgrimage tours?',
        a: 'Yes. Families and groups can share their passenger count and preferred vehicle category to discuss a suitable travel arrangement.',
      },
      {
        q: 'Can I enquire about multi-day trips?',
        a: 'Yes. Share your preferred destinations, travel dates and itinerary to discuss multi-day travel arrangements.',
      },
      {
        q: 'How can I book a cab with SM Travels?',
        a: 'Send your pickup location, destination, travel date and passenger details through the enquiry form on this page or message us directly on WhatsApp.',
      },
    ],
  },
  '/local-cab-services-hyderabad': {
    title: 'Local Cab Services in Hyderabad | Hourly Cabs – SM Travels',
    description:
      'Book local cab services in Hyderabad with SM Travels. Enquire about point-to-point rides, hourly rentals, full-day cabs and corporate travel.',
    keywords: [
      'Local Cab Services in Hyderabad',
      'Local Cab Service Hyderabad',
      'Taxi Service in Hyderabad',
      'Hyderabad City Cab Booking',
      'Hourly Cab Rental Hyderabad',
      'Full Day Cab Rental Hyderabad',
      'Corporate Cab Services Hyderabad',
      'Point to Point Cab Service Hyderabad',
      'Local Taxi Booking Hyderabad',
      'Cab Service Near Me',
      'Taxi Service Near Me',
      'Car Rental in Hyderabad',
      'Local Cabs in Hyderabad and Surrounding Areas',
    ],
    image: '/images/local-cab-hero-hyderabad-city.webp',
    imageAlt: 'White sedan cab on a Hyderabad city road at dusk with modern office towers behind',
    service: {
      name: 'Local Cab Services in Hyderabad',
      type: 'Local cab booking and city travel enquiries',
      description:
        'Local cab enquiries in Hyderabad for point-to-point rides, hourly rentals, full-day city travel and multi-stop journeys.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Local Cab Services', path: '/local-cab-services-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide local cab services in Hyderabad?',
        a: 'SM Travels accepts enquiries for local cab transportation across Hyderabad and surrounding areas.',
      },
      {
        q: 'Can I book a cab for point-to-point travel?',
        a: 'Yes. Share your pickup and drop locations, preferred travel date and vehicle preference to enquire about a point-to-point ride.',
      },
      {
        q: 'Do you offer hourly cab rentals in Hyderabad?',
        a: 'You can enquire about hourly cab rental options by sharing your expected booking duration and travel requirements.',
      },
      {
        q: 'Can I book a cab for a full day?',
        a: 'Yes. You can enquire about full-day cab rental requirements and discuss the applicable booking details with our team.',
      },
      {
        q: 'Do you provide corporate cab services?',
        a: 'You can contact SM Travels to discuss corporate and business transportation requirements.',
      },
      {
        q: 'Which vehicle options are available?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability is subject to confirmation.',
      },
      {
        q: 'Do you provide cab services outside Hyderabad?',
        a: 'SM Travels accepts enquiries for Hyderabad and surrounding areas. Share your locations to confirm service coverage.',
      },
      {
        q: 'How can I check local cab rental prices?',
        a: 'Send your booking type, pickup location, destination, travel date and vehicle preference through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'Can I book a cab for multiple stops?',
        a: 'Share your planned stops and expected duration with our team to discuss a suitable booking option.',
      },
      {
        q: 'How do I confirm my booking?',
        a: 'Contact our team through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/cabs-to-hyderabad': {
    title: 'Cabs to Hyderabad from Nearby Cities | SM Travels',
    description:
      'Cabs to Hyderabad from Tirupati, Bangalore, Vijayawada, Warangal, Kurnool, Khammam, Rajahmundry, Mancherial and Srisailam. Send your enquiry on WhatsApp.',
    keywords: [
      'Cabs to Hyderabad',
      'Cab to Hyderabad from Bangalore',
      'Tirupati to Hyderabad Cab',
      'Vijayawada to Hyderabad Cab',
      'Warangal to Hyderabad Cab',
      'Kurnool to Hyderabad Cab',
      'Khammam to Hyderabad Cab',
      'Rajahmundry to Hyderabad Cab',
      'Mancherial to Hyderabad Cab',
      'Srisailam to Hyderabad Cab',
      'One Way Cab to Hyderabad',
    ],
    image: '/images/local-cab-hero-hyderabad-city.webp',
    imageAlt: 'White city cab on a road with office buildings and trees in Hyderabad',
    service: {
      name: 'Cabs to Hyderabad',
      type: 'Cab enquiries for journeys into Hyderabad',
      description:
        'Cab enquiries for journeys that end in Hyderabad, from nearby cities and temple towns.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Cabs to Hyderabad', path: '/cabs-to-hyderabad' },
    ],
    faqs: [
      {
        q: 'Which cities have a page for a cab to Hyderabad?',
        a: 'This page lists Tirupati, Srisailam, Vijayawada, Warangal, Bangalore, Kurnool, Khammam, Rajahmundry and Mancherial. Open a city to read the route page.',
      },
      {
        q: 'Can I book a one-way cab into Hyderabad?',
        a: 'Yes. Send your pickup point, the drop address in Hyderabad, the date and the passenger count on WhatsApp. The team replies with the fare and the vehicle options.',
      },
      {
        q: 'Can I plan a round trip from Hyderabad on these routes?',
        a: 'These pages cover the journey into Hyderabad. Ask the team about a round trip for the same route if you need the cab to wait and travel back.',
      },
      {
        q: 'How do I check the fare for a journey into Hyderabad?',
        a: 'Share the pickup point, the drop point, the travel date, the passenger count and the vehicle you prefer. The team replies with the fare for that journey.',
      },
      {
        q: 'Does an enquiry confirm my booking?',
        a: 'No. An enquiry is not a confirmed booking. The team confirms the vehicle, the pickup time and the fare with you before the journey is booked.',
      },
    ],
  },

  '/outstation-cabs-hyderabad': {
    title: 'Outstation Cabs Hyderabad | One Way & Return – SM Travels',
    description:
      'Book outstation cabs from Hyderabad with SM Travels. Enquire about one-way trips, round trips, family travel and comfortable journeys.',
    keywords: [
      'Outstation Cabs from Hyderabad',
      'Outstation Cab Services Hyderabad',
      'Outstation Taxi in Hyderabad',
      'Hyderabad Outstation Cab Booking',
      'One Way Cabs from Hyderabad',
      'Round Trip Cabs from Hyderabad',
      'Outstation Taxi Near Me',
      'Hyderabad to Other Cities Cab',
      'Long Distance Cab Services Hyderabad',
      'Family Outstation Travel',
      'Outstation Car Rental Hyderabad',
      'Intercity Cab Services Hyderabad',
    ],
    image: '/images/outstation-hero-indian-highway.webp',
    imageAlt: 'White SUV travelling on a scenic Indian highway at sunrise with palm trees and hills',
    service: {
      name: 'Outstation Cabs from Hyderabad',
      type: 'Outstation cab booking enquiries',
      description:
        'Outstation cab enquiries from Hyderabad to destinations across Telangana, Andhra Pradesh and South India, including one-way and round-trip journeys.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Outstation Cabs', path: '/outstation-cabs-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide outstation cab services from Hyderabad?',
        a: 'You can enquire about outstation cab journeys from Hyderabad to destinations across South India. Share your destination and travel dates to confirm availability.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad?',
        a: 'Yes, you can enquire about one-way outstation journeys by providing your pickup and destination details.',
      },
      {
        q: 'Do you provide round-trip cab services?',
        a: 'You can enquire about round-trip bookings by sharing your onward and return travel dates.',
      },
      {
        q: 'Can I book a cab for multiple destinations?',
        a: 'Yes, share your planned destinations and travel itinerary to discuss a multi-city journey.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus options, subject to availability.',
      },
      {
        q: 'Can families book outstation cabs?',
        a: 'Yes, families can share their passenger count and travel requirements to enquire about suitable vehicle options.',
      },
      {
        q: 'Can I book a cab for a pilgrimage tour?',
        a: 'You can enquire about cab travel to pilgrimage destinations such as Tirupati, Srisailam and other locations.',
      },
      {
        q: 'How can I check the outstation cab fare?',
        a: 'Share your pickup location, destination, trip type, travel date and vehicle preference through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'Can I enquire about a multi-day journey?',
        a: 'Yes, share your itinerary and expected travel dates with our team to discuss the booking requirements.',
      },
      {
        q: 'How can I confirm my outstation cab booking?',
        a: 'Contact SM Travels through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/airport-cab-services-hyderabad': {
    title: 'Airport Cabs in Hyderabad | Pickup & Drop – SM Travels',
    description:
      'Looking for airport cab services in Hyderabad? Enquire about airport pickup and drop, city transfers and convenient taxi bookings with SM Travels.',
    keywords: [
      'Airport Cab Services in Hyderabad',
      'Hyderabad Airport Taxi',
      'Airport Taxi Services Hyderabad',
      'Hyderabad Airport Pickup and Drop',
      'Airport Cab Booking Hyderabad',
      'Cab to Hyderabad Airport',
      'Hyderabad Airport Drop Taxi',
      'Hyderabad Airport Pickup Cab',
      'Airport Transfer Services Hyderabad',
      'Taxi to Rajiv Gandhi International Airport',
      'Airport Taxi Near Me',
      'Shamshabad Airport Cab Services',
      'Hyderabad Airport Car Rental',
    ],
    image: '/images/airport-cab-terminal-dusk.webp',
    imageAlt: 'White sedan cab waiting outside a modern airport terminal at dusk',
    service: {
      name: 'Airport Cab Services in Hyderabad',
      type: 'Airport pickup and drop cab enquiries',
      description:
        'Airport transfer enquiries between Hyderabad city and Rajiv Gandhi International Airport at Shamshabad, based on pickup address and flight schedule.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Airport Cabs', path: '/airport-cab-services-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide airport cab services in Hyderabad?',
        a: 'SM Travels accepts enquiries for airport pickup and drop transportation between Hyderabad city and Rajiv Gandhi International Airport.',
      },
      {
        q: 'Can I book a cab for Hyderabad airport pickup?',
        a: 'Yes. Share your arrival date, destination, passenger count and optional flight details through WhatsApp to enquire about pickup arrangements.',
      },
      {
        q: 'Can I book a cab to Hyderabad airport?',
        a: 'Yes. You can enquire about airport drop services by sharing your pickup address, departure date and preferred pickup time.',
      },
      {
        q: 'What is the airport pickup location?',
        a: 'Airport pickup enquiries are for Rajiv Gandhi International Airport at Shamshabad. Specific pickup arrangements should be confirmed with the team.',
      },
      {
        q: 'Can I provide my flight number while booking?',
        a: 'Yes. You can optionally share your flight number and arrival or departure details in the enquiry.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can families book airport transfers?',
        a: 'Yes. Share your passenger count and luggage requirements so the team can discuss suitable vehicle options.',
      },
      {
        q: 'How can I check airport cab fares?',
        a: 'Share your pickup location, destination, travel date and preferred vehicle through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'Can I book an airport cab in advance?',
        a: 'You can share your preferred date and time with our team to enquire about advance booking availability.',
      },
      {
        q: 'How do I confirm my airport cab booking?',
        a: 'Contact SM Travels through WhatsApp, discuss availability and applicable fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/pilgrimage-tour-packages-hyderabad': {
    title: 'Pilgrimage Tour Packages from Hyderabad | SM Travels',
    description:
      'Plan your pilgrimage with SM Travels. Enquire about temple tour cabs from Hyderabad to Tirupati, Srisailam, Yadagirigutta and other temples.',
    keywords: [
      'Pilgrimage Tour Packages from Hyderabad',
      'Pilgrimage Tours from Hyderabad',
      'Temple Tour Packages Hyderabad',
      'Temple Tour Cabs from Hyderabad',
      'Hyderabad to Tirupati Cab',
      'Hyderabad to Srisailam Cab',
      'Hyderabad Pilgrimage Taxi Services',
      'Spiritual Tour Packages Hyderabad',
      'Family Temple Tour from Hyderabad',
      'Religious Places Tour by Cab',
      'South India Pilgrimage Tours',
      'Pilgrimage Taxi Near Me',
      'Temple Travel Cab Services',
    ],
    image: '/images/pilgrimage-hero-south-india-temple.webp',
    imageAlt: 'South Indian temple gopuram at golden hour with carved stone towers and pilgrims',
    service: {
      name: 'Pilgrimage Tour Packages from Hyderabad',
      type: 'Temple and pilgrimage travel enquiries',
      description:
        'Pilgrimage travel enquiries from Hyderabad to temples such as Tirupati, Srisailam, Srikalahasti and Yadagirigutta.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Pilgrimage Tours', path: '/pilgrimage-tour-packages-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide pilgrimage tour cab services from Hyderabad?',
        a: 'SM Travels accepts enquiries for pilgrimage travel from Hyderabad to popular temples and spiritual destinations across South India.',
      },
      {
        q: 'Can I book a cab for Tirupati from Hyderabad?',
        a: 'You can enquire about a Hyderabad-to-Tirupati pilgrimage journey by sharing your travel dates, passenger count and preferred vehicle.',
      },
      {
        q: 'Can I book a cab for Srisailam?',
        a: 'Yes. Share your planned travel dates and requirements to enquire about a cab journey to Srisailam.',
      },
      {
        q: 'Can I visit multiple temples in one trip?',
        a: 'You can share your planned temple destinations and discuss a multi-temple travel itinerary with our team.',
      },
      {
        q: 'Do you accept family pilgrimage travel enquiries?',
        a: 'Yes. Families can share their passenger count, destinations and preferred vehicle category.',
      },
      {
        q: 'Can I enquire about multi-day pilgrimage journeys?',
        a: 'Yes. Share your itinerary, expected travel dates and destinations to discuss your transportation requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I book a cab for temples outside Telangana and Andhra Pradesh?',
        a: 'You can share your destination in Karnataka, Tamil Nadu, Kerala or another state to confirm whether the journey can be accommodated.',
      },
      {
        q: 'How can I check pilgrimage cab prices?',
        a: 'Share your destinations, travel dates, passenger count and preferred vehicle through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'How do I confirm my pilgrimage cab booking?',
        a: 'Contact SM Travels through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/holiday-packages-from-hyderabad': {
    title: 'Holiday Packages from Hyderabad | SM Travels',
    description:
      'Explore holiday packages from Hyderabad with SM Travels. Enquire about family holidays, weekend trips, hill stations and customised tours.',
    keywords: [
      'Holiday Packages from Hyderabad',
      'Holiday Tour Packages from Hyderabad',
      'Family Holiday Packages from Hyderabad',
      'Weekend Trips from Hyderabad',
      'Hyderabad Tour Packages',
      'Holiday Cab Booking Hyderabad',
      'South India Holiday Packages',
      'Customized Tour Packages from Hyderabad',
      'Hill Station Trips from Hyderabad',
      'Family Tour Packages Hyderabad',
      'Outstation Holiday Packages Hyderabad',
    ],
    image: '/images/holiday-hero-south-india.webp',
    imageAlt: 'Green hills, a lake and a winding road at sunrise on a South India holiday route',
    service: {
      name: 'Holiday Packages from Hyderabad',
      type: 'Holiday and sightseeing travel enquiries',
      description:
        'Holiday travel enquiries from Hyderabad for family trips, weekend getaways, hill stations and multi-destination journeys.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Holiday Packages', path: '/holiday-packages-from-hyderabad' },
    ],
    faqs: [
      {
        q: 'What holiday packages can I enquire about from Hyderabad?',
        a: 'You can enquire about family holidays, weekend getaways, hill station trips, beach holidays, adventure and nature trips, and customized holiday journeys. Share your destination and travel dates to check what can be arranged.',
      },
      {
        q: 'Does SM Travels offer family holiday travel?',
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
        q: 'How do I book a holiday trip with SM Travels?',
        a: 'Contact us on WhatsApp with your destination, dates and group size. Discuss availability and fares, then confirm your booking after receiving the details from our team.',
      },
    ],
  },
  '/corporate-cab-services-hyderabad': {
    title: 'Corporate Cab Services in Hyderabad | SM Travels',
    description:
      'Looking for corporate cab services in Hyderabad? Enquire with SM Travels for employee pickup and drop, and business travel cabs.',
    keywords: [
      'Corporate Cab Services in Hyderabad',
      'Corporate Taxi Services Hyderabad',
      'Employee Transportation Services Hyderabad',
      'Office Cab Services Hyderabad',
      'Corporate Car Rental Hyderabad',
      'Employee Pickup and Drop Hyderabad',
      'Company Cab Services Hyderabad',
      'IT Company Transportation Hyderabad',
      'Staff Transportation Services Hyderabad',
      'Monthly Corporate Cab Services Hyderabad',
      'Business Travel Taxi Hyderabad',
    ],
    image: '/images/corporate-hero-business-travel.webp',
    imageAlt: 'Business professional opening the door of a premium cab outside a modern office building',
    service: {
      name: 'Corporate Cab Services in Hyderabad',
      type: 'Employee transportation and business travel enquiries',
      description:
        'Corporate cab enquiries in Hyderabad for employee pickup and drop, office travel and business journeys.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Corporate Cab Services', path: '/corporate-cab-services-hyderabad' },
    ],
    faqs: [
      {
        q: 'What corporate cab services can I enquire about in Hyderabad?',
        a: 'You can enquire about employee pickup and drop, daily office transportation, IT company transportation, corporate guest travel, business meeting travel and customized company requirements.',
      },
      {
        q: 'Do you provide employee pickup and drop transportation?',
        a: 'SM Travels accepts enquiries for employee pickup and drop travel. Share your office location, staff locations and timings so our team can discuss the requirement.',
      },
      {
        q: 'Can I enquire about monthly corporate cab arrangements?',
        a: 'Yes. Share your travel pattern, number of employees and vehicle preference. Our team will confirm what can be arranged for your company.',
      },
      {
        q: 'Can you arrange cabs for corporate guests in Hyderabad?',
        a: 'Yes. Share the guest details, pickup location and itinerary so our team can discuss a suitable vehicle and arrangement.',
      },
      {
        q: 'Which vehicle categories can we enquire about?',
        a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your requirement must be confirmed by our team.',
      },
      {
        q: 'Do you provide transportation for IT companies?',
        a: 'Yes. Our team accepts corporate transportation enquiries from IT companies and technology offices in Hyderabad.',
      },
      {
        q: 'Can we discuss a dedicated arrangement for our office?',
        a: 'Yes. Share your requirement and our team will discuss the options, subject to confirmation.',
      },
      {
        q: 'Which areas in Hyderabad can we enquire about?',
        a: 'Enquiries commonly come from HITEC City, Madhapur, Gachibowli, Financial District, Kondapur, Nanakramguda, Raidurg, Kukatpally, Begumpet, Banjara Hills, Jubilee Hills and Secunderabad. Feasibility is confirmed by our team.',
      },
      {
        q: 'How can we know the corporate cab fare?',
        a: 'Fares depend on the route, duration, vehicle category and travel pattern. Share your details on WhatsApp to receive the applicable fare for your requirement.',
      },
      {
        q: 'How do we book corporate cab services with SM Travels?',
        a: 'Send your company details and requirement on WhatsApp. Discuss availability and fares with our team, then confirm the arrangement after receiving the details.',
      },
    ],
  },
  '/one-way-cab-services-hyderabad': {
    title: oneWayService.seoTitle,
    description: oneWayService.seoDescription,
    keywords: oneWayService.keywords,
    image: oneWayService.heroImage,
    imageAlt: oneWayService.heroAlt,
    service: {
      name: oneWayService.name,
      type: 'One-way intercity cab enquiries',
      description:
        'One-way cab enquiries from Hyderabad to intercity destinations, based on your pickup and drop locations.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: oneWayService.name, path: oneWayService.path },
    ],
    faqs: oneWayService.faqs,
  },
  '/round-trip-cab-services-hyderabad': {
    title: roundTripService.seoTitle,
    description: roundTripService.seoDescription,
    keywords: roundTripService.keywords,
    image: roundTripService.heroImage,
    imageAlt: roundTripService.heroAlt,
    service: {
      name: roundTripService.name,
      type: 'Round-trip cab booking enquiries',
      description:
        'Round-trip cab enquiries from Hyderabad for return journeys, family trips and pilgrimage travel.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: roundTripService.name, path: roundTripService.path },
    ],
    faqs: roundTripService.faqs,
  },
  '/multi-day-tour-packages-hyderabad': {
    title: multiDayService.seoTitle,
    description: multiDayService.seoDescription,
    keywords: multiDayService.keywords,
    image: multiDayService.heroImage,
    imageAlt: multiDayService.heroAlt,
    service: {
      name: multiDayService.name,
      type: 'Multi-day tour travel enquiries',
      description:
        'Multi-day tour cab enquiries from Hyderabad for journeys that cover several destinations.',
    },
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: multiDayService.name, path: multiDayService.path },
    ],
    faqs: multiDayService.faqs,
  },
  '/contact-us': {
    title: 'Contact SM Travels | Cab Booking & Tour Enquiries',
    description:
      'Contact SM Travels for local cab bookings, outstation trips, airport transfers, pilgrimage tours, holiday packages and corporate cab services in Hyderabad.',
    keywords: [
      'Contact SM Travels',
      'Cab Booking Enquiry Hyderabad',
      'Tour Package Enquiry Hyderabad',
      'Cab Service Contact Number Hyderabad',
      'WhatsApp Cab Booking Hyderabad',
      'Airport Cab Enquiry Hyderabad',
      'Outstation Cab Enquiry Hyderabad',
      'Pilgrimage Tour Enquiry Hyderabad',
      'Holiday Package Enquiry Hyderabad',
      'Corporate Cab Enquiry Hyderabad',
    ],
    image: '/images/contact-hero-cab-driver.webp',
    imageAlt: 'Cab driver welcoming a traveller beside a white SUV on a hill road at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact-us' },
    ],
    faqs: [
      {
        q: 'How can I contact SM Travels?',
        a: 'You can send an enquiry on WhatsApp or call +91 80082 38450. Both options connect you directly with our team.',
      },
      {
        q: 'How can I book a cab through WhatsApp?',
        a: 'Tap any WhatsApp button on this page. Your message opens in the WhatsApp app with the details you filled in. Send it to our team to start the enquiry.',
      },
      {
        q: 'Can I enquire about outstation cab services?',
        a: 'Yes. Share your pickup location, destination, travel date and trip type. Our team will discuss one-way and round-trip options with you.',
      },
      {
        q: 'Do you accept airport pickup and drop enquiries?',
        a: 'Yes. Share your pickup location, travel date and preferred time. Flight details help our team plan the transfer.',
      },
      {
        q: 'How can I enquire about pilgrimage tours?',
        a: 'Select Pilgrimage Tour Services in the form, or send your temple destinations and travel dates on WhatsApp.',
      },
      {
        q: 'Can I request a customized holiday package?',
        a: 'Yes. Tell us your destinations, dates and group size. Our team will discuss the travel plan with you.',
      },
      {
        q: 'Do you accept corporate cab service enquiries?',
        a: 'Yes. Share your company name, office location and requirement. You can also read more on our corporate cab services page.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability must be confirmed by our team.',
      },
      {
        q: 'What details should I provide for a cab booking?',
        a: 'Your name, mobile number, pickup location, destination, travel date, passenger count and preferred vehicle help our team respond quickly.',
      },
      {
        q: 'How can I know the fare and vehicle availability?',
        a: 'Fares and availability are shared by our team on WhatsApp or by phone. Send your journey details to receive current information.',
      },
    ],
  },
  '/hyderabad-to-goa-cab': {
    title: 'Hyderabad to Goa Cab | One Way & Round Trip',
    description:
      'Planning a Goa trip from Hyderabad? Enquire about one-way and round-trip cab services with SM Travels for family holidays, group travel and sightseeing.',
    keywords: [
      'Hyderabad to Goa Cab Service',
      'Hyderabad to Goa cab',
      'Hyderabad to Goa taxi',
      'Hyderabad to Goa car rental',
      'Hyderabad to Goa one way cab',
      'Hyderabad to Goa round trip cab',
      'Hyderabad to Goa outstation cab',
      'Goa taxi booking from Hyderabad',
      'Hyderabad to Goa family trip',
      'Hyderabad to Goa holiday cab',
      'Hyderabad to Goa sightseeing taxi',
    ],
    image: '/images/goa-cab-hero-beach-sunset.webp',
    imageAlt: 'Palm-lined beach and the Arabian Sea at sunset in Goa',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Goa', path: '/hyderabad-to-goa-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Goa?',
        a: 'Submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Goa?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available from Hyderabad to Goa?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I book a cab for a family holiday in Goa?',
        a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
      },
      {
        q: 'Can I visit both North Goa and South Goa?',
        a: 'You can discuss a sightseeing itinerary covering both regions. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I customise my Goa sightseeing itinerary?',
        a: 'You can share your preferred destinations and discuss a suitable itinerary with the team.',
      },
      {
        q: 'Are water sports and sightseeing tickets included in the cab service?',
        a: 'Do not assume these activities or tickets are included. Check directly with the relevant activity providers.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-ooty-cab': {
    title: 'Hyderabad to Ooty Cab | One Way & Round Trip',
    description:
      'Planning an Ooty trip from Hyderabad? Enquire about one-way and round-trip cab services with SM Travels for family holidays and hill station sightseeing.',
    keywords: [
      'Hyderabad to Ooty Cab Service',
      'Hyderabad to Ooty cab',
      'Hyderabad to Ooty taxi',
      'Hyderabad to Ooty car rental',
      'Hyderabad to Ooty one way cab',
      'Hyderabad to Ooty round trip cab',
      'Hyderabad to Ooty outstation cab',
      'Ooty taxi booking from Hyderabad',
      'Hyderabad to Ooty family trip',
      'Hyderabad to Ooty holiday package',
      'Hyderabad to Ooty sightseeing cab',
      'Hyderabad to Ooty honeymoon trip',
      'Hyderabad to Coonoor cab',
    ],
    image: '/images/ooty-cab-hero-tea-hills.webp',
    imageAlt: 'Tea plantations and green hills of Ooty in the Nilgiri Hills at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Ooty', path: '/hyderabad-to-ooty-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Ooty?',
        a: 'Submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Ooty?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available from Hyderabad to Ooty?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I book a cab for a family holiday in Ooty?',
        a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
      },
      {
        q: 'Can I visit Coonoor along with Ooty?',
        a: 'You can discuss an extended sightseeing itinerary covering both destinations. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I customise my Ooty sightseeing itinerary?',
        a: 'You can share your preferred destinations and discuss a suitable itinerary with the team.',
      },
      {
        q: 'Are boating and sightseeing tickets included in the cab service?',
        a: 'Do not assume these activities or tickets are included. Check directly with the relevant attraction or activity provider.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-coorg-cab': {
    title: 'Hyderabad to Coorg Cab | Outstation Taxi – SM Travels',
    description:
      'Book a Hyderabad to Coorg cab with SM Travels. Plan a comfortable outstation journey for family holidays, sightseeing and customized Coorg trips.',
    keywords: [
      'Hyderabad to Coorg Cab Service',
      'Hyderabad to Coorg Taxi',
      'Hyderabad to Madikeri Cab',
      'Hyderabad to Kodagu Cab Service',
      'Hyderabad to Coorg Outstation Taxi',
      'Hyderabad to Coorg Round Trip Cab',
      'Hyderabad to Coorg Family Trip',
      'Coorg cab booking from Hyderabad',
      'Hyderabad to Coorg sightseeing cab',
      'Hyderabad to Kushalnagar cab',
      'Hyderabad to Bylakuppe cab',
    ],
    image: '/images/coorg-cab-hero-coffee-hills.webp',
    imageAlt: 'Coffee plantations and misty green hills of Coorg in the Western Ghats',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Coorg', path: '/hyderabad-to-coorg-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Hyderabad to Coorg?',
        a: 'Yes, you can send an enquiry for a Hyderabad to Coorg cab. Share your travel date, pickup location and passenger details with our team.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'You can enquire about a one-way journey from Hyderabad to Coorg. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Can I book a round-trip cab to Coorg?',
        a: 'You can enquire about a round trip by sharing your travel date and return date.',
      },
      {
        q: 'Can I plan Coorg sightseeing with SM Travels?',
        a: 'You can discuss sightseeing stops with the team. Entry fees, guided tours, plantation access and other activity charges are not part of the cab service.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can families and groups book outstation cabs?',
        a: 'You can enquire about a suitable vehicle category based on your passenger count and luggage.',
      },
      {
        q: 'Can I customize my Coorg itinerary?',
        a: 'You can share your preferred places in Madikeri, Kushalnagar or other parts of Kodagu and discuss a suitable plan with the team.',
      },
      {
        q: 'How can I enquire about cab fares?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'Can I include Madikeri and Kushalnagar in my trip?',
        a: 'You can discuss a plan that covers both places. Confirm the route, travel schedule and applicable charges with the team.',
      },
      {
        q: 'How do I book a Hyderabad to Coorg cab?',
        a: 'Fill in the enquiry form on this page or send a message on WhatsApp. Our team replies with the available options and next steps.',
      },
    ],
  },
  '/hyderabad-to-kodaikanal-cab': {
    title: 'Hyderabad to Kodaikanal Cab | Outstation Taxi – SM Travels',
    description:
      'Planning a Kodaikanal trip from Hyderabad? Enquire about outstation cabs with SM Travels for family holidays and sightseeing.',
    keywords: [
      'Hyderabad to Kodaikanal Cab Service',
      'Hyderabad to Kodaikanal Taxi',
      'Hyderabad to Kodai Cab Service',
      'Hyderabad to Kodaikanal Outstation Cab',
      'Hyderabad to Kodaikanal Round Trip Taxi',
      'Hyderabad to Kodaikanal Family Trip',
      'Hyderabad to Kodaikanal Car Rental',
      'Kodaikanal taxi booking from Hyderabad',
      'Hyderabad to Kodaikanal sightseeing cab',
      'Hyderabad to Kodaikanal hill station trip',
    ],
    image: '/images/kodaikanal-cab-hero-lake-hills.webp',
    imageAlt: 'Kodaikanal Lake below the misty green hills of the Palani Hills in Tamil Nadu',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kodaikanal', path: '/hyderabad-to-kodaikanal-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Hyderabad to Kodaikanal?',
        a: 'Yes, you can send an enquiry for a Hyderabad to Kodaikanal cab. Share your travel date, pickup location and passenger details with our team.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'You can enquire about a one-way journey from Hyderabad to Kodaikanal. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Can I book a round-trip cab?',
        a: 'You can enquire about a round trip by sharing your travel date and return date.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'You can enquire about a suitable vehicle category based on your passenger count and luggage.',
      },
      {
        q: 'Can I customize my Kodaikanal sightseeing itinerary?',
        a: 'You can share your preferred places in Kodaikanal and discuss a suitable plan with the team. Entry fees and activity charges are not part of the cab service.',
      },
      {
        q: 'Can I include Mannavanur and Poombarai in my trip?',
        a: 'You can discuss a plan that covers these places. Confirm the route, travel schedule and applicable charges with the team before booking.',
      },
      {
        q: 'Is Berijam Lake open to all visitors?',
        a: 'Berijam Lake is a forest area and entry may be limited by local permissions and rules. Check the current access rules with the forest office or the local authorities before you plan this stop.',
      },
      {
        q: 'How can I enquire about cab fares?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I book a Hyderabad to Kodaikanal cab?',
        a: 'Fill in the enquiry form on this page or send a message on WhatsApp. Our team replies with the available options and next steps.',
      },
    ],
  },
  '/hyderabad-to-munnar-cab': {
    title: 'Hyderabad to Munnar Cab | Outstation Taxi – SM Travels',
    description:
      'Planning a Munnar holiday from Hyderabad? Enquire about outstation cabs with SM Travels for family holidays and tea garden visits.',
    keywords: [
      'Hyderabad to Munnar Cab Service',
      'Hyderabad to Munnar Taxi',
      'Hyderabad to Munnar Outstation Cab',
      'Hyderabad to Munnar Round Trip Cab',
      'Hyderabad to Munnar Family Trip',
      'Hyderabad to Munnar Car Rental',
      'Hyderabad to Munnar Tour Cab',
      'Munnar taxi booking from Hyderabad',
      'Hyderabad to Munnar tea garden trip',
      'Hyderabad to Munnar sightseeing cab',
    ],
    image: '/images/munnar-cab-hero-tea-hills.webp',
    imageAlt: 'Tea plantations on the misty green hills of Munnar in Kerala',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Munnar', path: '/hyderabad-to-munnar-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Hyderabad to Munnar?',
        a: 'Yes, you can send an enquiry for a Hyderabad to Munnar cab. Share your travel date, pickup location and passenger details with our team.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'You can enquire about a one-way journey from Hyderabad to Munnar. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Can I book a round-trip cab to Munnar?',
        a: 'You can enquire about a round trip by sharing your travel date and return date.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'You can enquire about a suitable vehicle category based on your passenger count and luggage.',
      },
      {
        q: 'Can I customize my Munnar sightseeing itinerary?',
        a: 'You can share your preferred places in and around Munnar and discuss a suitable plan with the team. Entry fees and activity charges are not part of the cab service.',
      },
      {
        q: 'Can I visit Mattupetty Dam and Top Station during my trip?',
        a: 'You can discuss a plan that covers both places on the same side of Munnar. Confirm the route, travel schedule and applicable charges with the team before booking.',
      },
      {
        q: 'Are Eravikulam National Park visits subject to restrictions?',
        a: 'Yes. Eravikulam National Park is a protected area, and access depends on park rules, visitor limits and the season. Check the current entry rules with the park authorities before you plan this stop.',
      },
      {
        q: 'How can I enquire about cab fares?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I book a Hyderabad to Munnar cab?',
        a: 'Fill in the enquiry form on this page or send a message on WhatsApp. Our team replies with the available options and next steps.',
      },
    ],
  },
  '/vijayawada-to-hyderabad-cab': {
    title: 'Vijayawada to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Vijayawada to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Vijayawada to Hyderabad Cab Service',
      'Vijayawada to Hyderabad Taxi',
      'Vijayawada to Hyderabad One Way Cab',
      'Vijayawada to Hyderabad Outstation Taxi',
      'Vijayawada to Hyderabad Round Trip Cab',
      'Vijayawada to Hyderabad Car Rental',
      'Vijayawada to Hyderabad Airport Cab',
      'Vijayawada to Hyderabad Family Cab',
    ],
    image: '/images/vijayawada-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a modern highway between Vijayawada and Hyderabad at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Vijayawada to Hyderabad', path: '/vijayawada-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Vijayawada to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Vijayawada to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and share your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Vijayawada and Hyderabad. Share your travel date and return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your date is confirmed by our team.',
      },
      {
        q: 'Can I request a specific pickup location in Vijayawada?',
        a: 'Yes. Add your pickup address or landmark in the enquiry form. Pickup availability and the exact pickup point are confirmed during the enquiry.',
      },
      {
        q: 'Can I travel to Hitech City or Gachibowli?',
        a: 'You can give Hitech City, Gachibowli or another Hyderabad area as your drop location. Share the address or a nearby landmark so our team can discuss the drop point.',
      },
      {
        q: 'Can I enquire about Hyderabad Airport transfers?',
        a: 'Yes. Select Yes for Airport Transfer Required in the form. Airport transfers, timings and vehicle availability are confirmed by our team before the journey.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'Can I book a cab for family or business travel?',
        a: 'Yes. Families and business travellers can send the same enquiry. Add the passenger count, luggage details and your schedule so the team can suggest a suitable category.',
      },
      {
        q: 'How do I confirm my Vijayawada to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/tirupati-to-hyderabad-cab': {
    title: 'Tirupati to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Tirupati to Hyderabad? Enquire with SM Travels for one-way and round-trip taxi options for family, pilgrimage and business travel.',
    keywords: [
      'Tirupati to Hyderabad Cab Service',
      'Tirupati to Hyderabad Taxi',
      'Tirupati to Hyderabad One Way Cab',
      'Tirupati to Hyderabad Outstation Cab',
      'Tirupati to Hyderabad Round Trip Taxi',
      'Tirupati to Hyderabad Car Rental',
      'Tirupati to Hyderabad Airport Cab',
      'Tirupati to Hyderabad Family Cab',
    ],
    image: '/images/tirupati-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a highway near Tirupati with the Tirumala hills in the distance',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Tirupati to Hyderabad', path: '/tirupati-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Tirupati to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Tirupati to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and share your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Tirupati and Hyderabad. Share your travel date and return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I arrange a cab after Tirumala darshan?',
        a: 'You can plan a return journey after your darshan and give a pickup time in the enquiry. Our team will check the vehicle availability for that time. Darshan tickets and temple arrangements are not part of the cab service.',
      },
      {
        q: 'Can I request pickup from Tirumala?',
        a: 'You can ask for a pickup point in Tirumala in your enquiry. Pickup inside restricted areas, and the vehicle access allowed there, depend on the local rules and the permissions in force. Our team will confirm what is possible.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your date is confirmed by our team.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Select Yes for Airport Transfer Required in the form and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Tirupati to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/warangal-to-hyderabad-cab': {
    title: 'Warangal to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Warangal to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Warangal to Hyderabad Cab Service',
      'Warangal to Hyderabad Taxi',
      'Warangal to Hyderabad One Way Cab',
      'Warangal to Hyderabad Outstation Cab',
      'Warangal to Hyderabad Round Trip Taxi',
      'Warangal to Hyderabad Car Rental',
      'Warangal to Hyderabad Airport Cab',
      'Warangal to Hyderabad Family Cab',
    ],
    image: '/images/warangal-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a highway near Warangal at sunrise with hills in the distance',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Warangal to Hyderabad', path: '/warangal-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Warangal to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Warangal to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Warangal and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I request pickup from Hanamkonda or Kazipet?',
        a: 'Yes. Add Hanamkonda, Kazipet or any other Warangal area as your pickup point in the form. The exact pickup point and its availability are confirmed during the enquiry.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Select Yes for Airport Transfer Required and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'Can I request a specific drop location in Hyderabad?',
        a: 'You can give Hitech City, Gachibowli, Secunderabad or another area, and add a street address or a landmark. Drop coverage is confirmed during the enquiry.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Warangal to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/srisailam-to-hyderabad-cab': {
    title: 'Srisailam to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Srisailam to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Srisailam to Hyderabad Cab Service',
      'Srisailam to Hyderabad Taxi',
      'Srisailam to Hyderabad One Way Cab',
      'Srisailam to Hyderabad Outstation Cab',
      'Srisailam to Hyderabad Round Trip Taxi',
      'Srisailam to Hyderabad Car Rental',
      'Srisailam to Hyderabad Family Cab',
      'Srisailam Temple to Hyderabad Cab',
    ],
    image: '/images/srisailam-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a forest road in the Nallamala hills near Srisailam',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Srisailam to Hyderabad', path: '/srisailam-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Srisailam to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Srisailam to Hyderabad cab. Share your pickup point, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Srisailam and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I arrange a cab after Mallikarjuna Swamy temple darshan?',
        a: 'You can plan a return journey after your darshan and give a pickup time in the enquiry. Our team will check the vehicle availability for that time. Darshan tickets, queue arrangements and special entry are managed by the temple authorities and are not part of the cab service.',
      },
      {
        q: 'Can I request pickup near Pathala Ganga?',
        a: 'You can ask for a pickup point near Pathala Ganga in your enquiry. Vehicle access, parking and the exact meeting point depend on the local rules. Our team will confirm what is possible for your date.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your date is confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'Can I include Mallela Theertham in my travel plan?',
        a: 'You can add Mallela Theertham as a stop in your enquiry. The route, the time needed and access to the location depend on the local conditions and the forest rules in force. Our team will discuss the plan with you.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Srisailam to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/mancherial-to-hyderabad-cab': {
    title: 'Mancherial to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Mancherial to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Mancherial to Hyderabad Cab Service',
      'Mancherial to Hyderabad Taxi',
      'Mancherial to Hyderabad One Way Cab',
      'Mancherial to Hyderabad Outstation Cab',
      'Mancherial to Hyderabad Round Trip Taxi',
      'Mancherial to Hyderabad Car Rental',
      'Mancherial to Hyderabad Airport Cab',
      'Mancherial to Hyderabad Family Cab',
    ],
    image: '/images/mancherial-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a highway near Mancherial with a river bridge in the distance',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Mancherial to Hyderabad', path: '/mancherial-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Mancherial to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Mancherial to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Mancherial and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I request pickup from Mancherial Railway Station?',
        a: 'Yes. Add Mancherial Railway Station as your pickup point and give your train arrival time. The exact meeting point depends on the station parking rules, and our team will confirm it during the enquiry.',
      },
      {
        q: 'Can I request pickup from Bellampalli or Mandamarri?',
        a: 'Yes. Add Bellampalli, Mandamarri or another town in the district as your pickup point. Pickup availability and the exact point are confirmed during the enquiry.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Select Yes for Airport Transfer Required and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Mancherial to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/rajahmundry-to-hyderabad-cab': {
    title: 'Rajahmundry to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Rajahmundry to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Rajahmundry to Hyderabad Cab Service',
      'Rajahmundry to Hyderabad Taxi',
      'Rajahmundry to Hyderabad One Way Cab',
      'Rajahmundry to Hyderabad Outstation Cab',
      'Rajahmundry to Hyderabad Round Trip Taxi',
      'Rajahmundry to Hyderabad Car Rental',
      'Rajahmundry to Hyderabad Airport Cab',
      'Rajahmundry to Hyderabad Family Cab',
    ],
    image: '/images/rajahmundry-hyderabad-cab-hero-godavari.webp',
    imageAlt: 'White sedan cab on a bridge over the Godavari river at Rajahmundry at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Rajahmundry to Hyderabad', path: '/rajahmundry-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Rajahmundry to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Rajahmundry to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Rajahmundry and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I request pickup from Rajahmundry Railway Station?',
        a: 'Yes. Add Rajahmundry Railway Station as your pickup point and give your train arrival time. The exact meeting point depends on the station parking rules, and our team will confirm it during the enquiry.',
      },
      {
        q: 'Can I request pickup from Dowleswaram or Morampudi?',
        a: 'Yes. Add Dowleswaram, Morampudi or another area of the city as your pickup point. Pickup availability and the exact point are confirmed during the enquiry.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Select Yes for Airport Transfer Required and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Rajahmundry to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/bangalore-to-hyderabad-cab': {
    title: 'Bangalore to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Bangalore to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Bangalore to Hyderabad Cab Service',
      'Bangalore to Hyderabad Taxi',
      'Bengaluru to Hyderabad Cab',
      'Bangalore to Hyderabad One Way Cab',
      'Bangalore to Hyderabad Outstation Taxi',
      'Bangalore to Hyderabad Round Trip Cab',
      'Bangalore to Hyderabad Car Rental',
      'Bangalore to Hyderabad Airport Cab',
      'Bangalore to Hyderabad Family Cab',
    ],
    image: '/images/bangalore-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a modern expressway leaving Bangalore at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Bangalore to Hyderabad', path: '/bangalore-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Bangalore to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Bangalore to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Bangalore and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I request pickup from Electronic City or Whitefield?',
        a: 'Yes. Add Electronic City, Whitefield or any other Bangalore area as your pickup point, with a street address or a landmark. The exact pickup point and its availability are confirmed during the enquiry.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Choose Airport as the transfer type and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can I request pickup or drop at railway stations?',
        a: 'Yes. Choose Railway Station as the transfer type and add the station name and your train number. Pickup at a station depends on the parking rules there, and our team will confirm the meeting point.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about cabs?',
        a: 'Yes. Add the passenger count and the luggage details to your enquiry. Our team will suggest a vehicle category that suits the group.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Bangalore to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/kurnool-to-hyderabad-cab': {
    title: 'Kurnool to Hyderabad Cab | Outstation Taxi – SM Travels',
    description:
      'Looking for a cab from Kurnool to Hyderabad? Enquire with SM Travels for one-way and round-trip outstation taxis.',
    keywords: [
      'Kurnool to Hyderabad Cab Service',
      'Kurnool to Hyderabad Taxi',
      'Kurnool to Hyderabad One Way Cab',
      'Kurnool to Hyderabad Outstation Cab',
      'Kurnool to Hyderabad Round Trip Taxi',
      'Kurnool to Hyderabad Car Rental',
      'Kurnool to Hyderabad Airport Cab',
      'Kurnool to Hyderabad Family Cab',
    ],
    image: '/images/kurnool-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a highway through the rocky hills near Kurnool at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Kurnool to Hyderabad', path: '/kurnool-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Kurnool to Hyderabad?',
        a: 'Yes. You can send an enquiry for a Kurnool to Hyderabad cab. Share your pickup area, drop area, travel date and passenger count with our team. The team replies with the available options.',
      },
      {
        q: 'Do you provide one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type and give your pickup and drop details. Our team will confirm the fare and the availability for your date.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Kurnool and Hyderabad. Share your travel date and your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can I request pickup from Kurnool Railway Station?',
        a: 'Yes. Add Kurnool Railway Station as your pickup point and give your train arrival time. The exact meeting point depends on the station parking rules, and our team will confirm it during the enquiry.',
      },
      {
        q: 'Can I request pickup from Kurnool Bus Stand?',
        a: 'Yes. Add Kurnool Bus Stand or another area of the city as your pickup point. Pickup availability and the exact point are confirmed during the enquiry.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I travel directly to Hyderabad Airport?',
        a: 'Yes. Choose Airport as the transfer type and add your flight number if you have it. Airport transfers, pickup timings and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can I request pickup or drop at Hyderabad railway stations?',
        a: 'Yes. Choose Railway Station as the transfer type and add the station name and your train number. A drop at Hyderabad, Secunderabad or Kacheguda railway station can be discussed with our team.',
      },
      {
        q: 'How can I check the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. The team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How do I confirm my Kurnool to Hyderabad cab booking?',
        a: 'Send the enquiry form on this page or message us on WhatsApp. Our team replies with the fare and the availability. The booking is confirmed only after the team accepts your enquiry.',
      },
    ],
  },
  '/khammam-to-hyderabad-cab': {
    title: 'Khammam to Hyderabad Cab Service | SM Travels',
    description:
      'Book a cab from Khammam to Hyderabad with SM Travels. Enquire about one-way trips, round trips, family travel and convenient pickup options.',
    keywords: [
      'Khammam to Hyderabad Cab Service',
      'Khammam to Hyderabad Taxi',
      'Khammam to Hyderabad One Way Cab',
      'Khammam to Hyderabad Car Rental',
      'Khammam to Hyderabad Outstation Taxi',
      'Khammam to Hyderabad Round Trip Cab',
      'Cab Booking from Khammam to Hyderabad',
    ],
    image: '/images/khammam-hyderabad-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on a highway through green fields near Khammam in the morning light',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Khammam to Hyderabad', path: '/khammam-to-hyderabad-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Khammam to Hyderabad?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Do you accept one-way cab enquiries from Khammam to Hyderabad?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I book a round-trip cab?',
        a: 'You can enquire about a round trip between Khammam and Hyderabad. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I request pickup from Khammam Railway Station?',
        a: 'Yes. Add Khammam Railway Station as your pickup location and give your train arrival time. The exact meeting point depends on the station parking rules, and our team will confirm it during the enquiry.',
      },
      {
        q: 'Can I get a cab to Hyderabad Airport?',
        a: 'You can enquire about a drop at Rajiv Gandhi International Airport, Shamshabad. Choose the airport drop in the form and add your flight details. Airport drops and timings are confirmed by our team.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I select my preferred drop location in Hyderabad?',
        a: 'Yes. Add the area, the street or a landmark in the enquiry form. Drop coverage and the exact point are confirmed during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'Can I enquire about a cab for family travel?',
        a: 'Yes. Add the passenger count and the luggage details. Our team will help you discuss a suitable vehicle category for your family.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-warangal-cab': {
    title: 'Hyderabad to Warangal Cab Service | Warangal Sightseeing Tour',
    description:
      'Book a cab from Hyderabad to Warangal with SM Travels. Enquire about one-way trips, round trips, family travel and Warangal sightseeing.',
    keywords: [
      'Hyderabad to Warangal Cab Service',
      'Hyderabad to Warangal Taxi',
      'Hyderabad to Warangal One Way Cab',
      'Hyderabad to Warangal Round Trip',
      'Hyderabad to Warangal Car Rental',
      'Warangal Sightseeing Cab',
      'Hyderabad to Warangal Tour Package',
      'Warangal Temple Tour from Hyderabad',
    ],
    image: '/images/hyderabad-warangal-cab-hero-kakatiya-gateway.webp',
    imageAlt: 'Carved stone gateways at Warangal Fort in Telangana at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Warangal', path: '/hyderabad-to-warangal-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Warangal?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the places you want to visit. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Warangal?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Warangal. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'What are the popular places to visit in Warangal?',
        a: 'Travellers usually ask about Thousand Pillar Temple in Hanamkonda, Bhadrakali Temple, Warangal Fort and Kush Mahal. These places can be grouped in one plan, and our team will discuss the time needed.',
      },
      {
        q: 'Can I visit Thousand Pillar Temple and Warangal Fort in one trip?',
        a: 'You can add both places in the enquiry form. The temple is in Hanamkonda and the fort is in Warangal, so the route can be planned in one journey. The time at each stop is confirmed with our team.',
      },
      {
        q: 'Can I include Bhadrakali Temple in my sightseeing plan?',
        a: 'Yes. Select Bhadrakali Temple in the places to visit field. The temple is in the Warangal region, and our team will confirm the stop and the route with you.',
      },
      {
        q: 'Is Kush Mahal part of the Warangal heritage sightseeing area?',
        a: 'Kush Mahal is inside the Warangal Fort area and is usually visited along with the fort. Add it to your places to visit, and our team will plan the stop with the other heritage places.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-rajahmundry-cab': {
    title: 'Hyderabad to Rajahmundry Cab Service | SM Travels',
    description:
      'Book a cab from Hyderabad to Rajahmundry with SM Travels. Enquire about one-way trips, round trips, family travel and convenient pickup options.',
    keywords: [
      'Hyderabad to Rajahmundry Cab Service',
      'Hyderabad to Rajahmundry Taxi',
      'Hyderabad to Rajahmundry One Way Cab',
      'Hyderabad to Rajahmundry Car Rental',
      'Hyderabad to Rajahmundry Outstation Cab',
      'Hyderabad to Rajahmundry Round Trip Taxi',
      'Cab Booking from Hyderabad to Rajahmundry',
    ],
    image: '/images/hyderabad-rajahmundry-cab-hero-godavari.webp',
    imageAlt: 'White sedan cab on a bridge over the Godavari river near Rajahmundry at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Rajahmundry', path: '/hyderabad-to-rajahmundry-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Rajahmundry?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Rajahmundry. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I request pickup from Hyderabad Airport?',
        a: 'Yes. Choose the airport transfer in the form and add your flight details. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can I book a cab to Rajahmundry Railway Station?',
        a: 'Yes. Add Rajahmundry Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I visit Papi Hills during my journey?',
        a: 'You can ask about a route that includes the Papi Hills area. Tell our team your plan and the time you need. Extended routes, boat services and any permissions are discussed and confirmed separately.',
      },
      {
        q: 'Can I include Annavaram Temple as an additional stop?',
        a: 'You can add Annavaram Temple to your enquiry. The stop adds time to the journey, so the route and the arrangement must be discussed with our team before the trip.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-bangalore-cab': {
    title: 'Hyderabad to Bangalore Cab Service | SM Travels',
    description:
      'Book a cab from Hyderabad to Bangalore with SM Travels. Enquire about one-way trips, round trips, airport transfers and convenient intercity travel.',
    keywords: [
      'Hyderabad to Bangalore Cab Service',
      'Hyderabad to Bangalore Taxi',
      'Hyderabad to Bangalore One Way Cab',
      'Hyderabad to Bangalore Car Rental',
      'Hyderabad to Bangalore Outstation Cab',
      'Hyderabad to Bangalore Round Trip Taxi',
      'Hyderabad to Bengaluru Cab Service',
      'Cab Booking from Hyderabad to Bangalore',
    ],
    image: '/images/hyderabad-bangalore-cab-hero-skyline.webp',
    imageAlt:
      'White cab on an intercity highway with the Bengaluru city skyline ahead at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Bangalore', path: '/hyderabad-to-bangalore-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Bangalore?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Bengaluru?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Bangalore. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I book a cab to Kempegowda International Airport?',
        a: 'Yes. Choose the airport transfer in the form and add your flight details. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team.',
      },
      {
        q: 'Can I request a drop at Bengaluru City Railway Station?',
        a: 'Yes. Add Bengaluru City Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I request pickup from different locations in Hyderabad?',
        a: 'Yes. Give your street, your colony or a nearby landmark in Hyderabad. The exact pickup point and the pickup timing are confirmed during the enquiry.',
      },
      {
        q: 'Can I include sightseeing stops in Bangalore?',
        a: 'You can tell our team which places you want to see. Sightseeing stops, entry tickets and extended routes need a separate discussion, and they are not part of a point-to-point cab by default.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-kurnool-cab': {
    title: 'Hyderabad to Kurnool Cab Service | SM Travels',
    description:
      'Looking for a cab from Hyderabad to Kurnool? Enquire with SM Travels for one-way trips, round trips, family travel and convenient pickup options.',
    keywords: [
      'Hyderabad to Kurnool Cab Service',
      'Hyderabad to Kurnool Taxi',
      'Hyderabad to Kurnool One Way Cab',
      'Hyderabad to Kurnool Car Rental',
      'Hyderabad to Kurnool Outstation Cab',
      'Hyderabad to Kurnool Round Trip Taxi',
      'Cab Booking from Hyderabad to Kurnool',
    ],
    image: '/images/hyderabad-kurnool-cab-hero-highway.webp',
    imageAlt:
      'White cab on the intercity highway towards Kurnool with rocky hills in the distance at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kurnool', path: '/hyderabad-to-kurnool-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Kurnool?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Kurnool?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Kurnool. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I request pickup from Hyderabad Airport?',
        a: 'Yes. Add Rajiv Gandhi International Airport at Shamshabad as your pickup location and give your flight time. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team. You can also call +91 80082 38450.',
      },
      {
        q: 'Can I book a cab to Kurnool Railway Station?',
        a: 'Yes. Add Kurnool Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I visit Belum Caves during my Kurnool trip?',
        a: 'You can add Belum Caves to your enquiry. The caves are outside Kurnool city, so the route and the time needed must be discussed with our team. Entry tickets and cave timings are separate.',
      },
      {
        q: 'Can I include Yaganti or Mahanandi Temple as additional stops?',
        a: 'You can ask about both temples. They add time to the journey, so the route and the arrangement must be discussed with our team before the trip. Temple timings and any local arrangements are confirmed separately.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-khammam-cab': {
    title: 'Hyderabad to Khammam Cab Service | SM Travels',
    description:
      'Looking for a cab from Hyderabad to Khammam? Enquire with SM Travels for one-way trips, round trips, family travel and convenient pickup options.',
    keywords: [
      'Hyderabad to Khammam Cab Service',
      'Hyderabad to Khammam Taxi',
      'Hyderabad to Khammam One Way Cab',
      'Hyderabad to Khammam Car Rental',
      'Hyderabad to Khammam Outstation Cab',
      'Hyderabad to Khammam Round Trip Taxi',
      'Cab Booking from Hyderabad to Khammam',
    ],
    image: '/images/hyderabad-khammam-cab-hero-highway.webp',
    imageAlt:
      'White cab on the Hyderabad to Khammam highway with green fields and palm trees at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Khammam', path: '/hyderabad-to-khammam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Khammam?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Khammam?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Khammam. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I request pickup from Hyderabad Airport?',
        a: 'Yes. Add Rajiv Gandhi International Airport at Shamshabad as your pickup location and give your flight time. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team. You can also call +91 80082 38450.',
      },
      {
        q: 'Can I book a cab to Khammam Railway Station?',
        a: 'Yes. Add Khammam Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle available for your dates is confirmed by our team.',
      },
      {
        q: 'Can I include Khammam sightseeing in my journey?',
        a: 'You can tell our team which places you want to see, such as Khammam Fort, Lakaram Lake or the Kinnerasani area. Sightseeing stops add time to the journey and are not part of a point-to-point cab by default. Entry tickets and forest permissions are separate.',
      },
      {
        q: 'Can I visit Bhadrachalam as an additional destination?',
        a: 'You can add Bhadrachalam to your enquiry. It is further along the Godavari from Khammam, so the route and the time must be discussed with our team before the trip. Temple timings and local arrangements are confirmed separately.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-mancherial-cab': {
    title: 'Hyderabad to Mancherial Cab Service | SM Travels',
    description:
      'Looking for a cab from Hyderabad to Mancherial? Enquire with SM Travels for one-way trips, round trips, family travel and convenient pickup options.',
    keywords: [
      'Hyderabad to Mancherial Cab Service',
      'Hyderabad to Mancherial Taxi',
      'Hyderabad to Mancherial One Way Cab',
      'Hyderabad to Mancherial Car Rental',
      'Hyderabad to Mancherial Outstation Cab',
      'Hyderabad to Mancherial Round Trip Taxi',
      'Cab Booking from Hyderabad to Mancherial',
    ],
    image: '/images/hyderabad-mancherial-cab-hero-highway.webp',
    imageAlt: 'White sedan cab on the Hyderabad to Mancherial highway in the early morning',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Mancherial', path: '/hyderabad-to-mancherial-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Mancherial?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your drop area, the travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Mancherial?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Mancherial. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'Can I request pickup from Hyderabad Airport?',
        a: 'Yes. Add Rajiv Gandhi International Airport at Shamshabad as your pickup location and give your flight time. Pickup timing, waiting arrangements and vehicle availability are confirmed by our team. You can also call +91 80082 38450.',
      },
      {
        q: 'Can I book a cab to Mancherial Railway Station?',
        a: 'Yes. Add Mancherial Railway Station as your drop location and give your train time. The exact drop point depends on the station parking rules, and our team will confirm it.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'Can I request a drop at Bellampalli or Mandamarri?',
        a: 'You can add Bellampalli, Mandamarri, Naspur, Srirampur or another nearby town as your drop location. Travel to these towns is a separate arrangement, and our team will confirm the drop point and the fare with you.',
      },
      {
        q: 'Can I include nearby sightseeing locations in my trip?',
        a: 'You can tell our team which places you want to see, such as Kawal Tiger Reserve, a local temple or a river-side spot. Sightseeing stops add time to the journey and are not part of a point-to-point cab by default. Forest access, entry tickets and other activities must be confirmed separately.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-yaganti-cab': {
    title: 'Hyderabad to Yaganti Cab Service | Yaganti Temple Tour',
    description:
      'Plan your Hyderabad to Yaganti trip with SM Travels. Enquire about one-way cabs, round trips and sightseeing visits to Yaganti and nearby attractions.',
    keywords: [
      'Hyderabad to Yaganti Cab Service',
      'Hyderabad to Yaganti Taxi',
      'Hyderabad to Yaganti One Way Cab',
      'Hyderabad to Yaganti Round Trip',
      'Yaganti Temple Tour from Hyderabad',
      'Hyderabad to Yaganti Car Rental',
      'Yaganti Sightseeing Cab',
      'Hyderabad to Mahanandi Cab',
    ],
    image: '/images/hyderabad-yaganti-cab-hero-temple.webp',
    imageAlt: 'Stone temple and granite boulders at Yaganti in Andhra Pradesh at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Yaganti', path: '/hyderabad-to-yaganti-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Yaganti?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date and the passenger count. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Yaganti?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Yaganti. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'What are the main attractions in Yaganti?',
        a: 'Travellers usually ask about Sri Yaganti Uma Maheswara Temple, the Pushkarani, Venkateswara Cave and the Agastya Cave area. Mahanandi is a separate pilgrimage centre near Nandyal and needs its own travel plan.',
      },
      {
        q: 'Can I visit Venkateswara Cave during my Yaganti trip?',
        a: 'You can ask about it. The cave is in the rocky hill near the temple area, and access depends on the temple authorities and the condition of the path. Cave access is not guaranteed and is not part of a point-to-point cab enquiry.',
      },
      {
        q: 'Can I include Mahanandi in the same journey?',
        a: 'You can add Mahanandi to your places to visit. It is a separate destination near Nandyal, not inside the Yaganti temple complex, so the route, the time and the fare must be confirmed by our team.',
      },
      {
        q: 'Can I customise my Yaganti sightseeing itinerary?',
        a: 'Yes. Add the places you want to see and any stops in the additional requirements field. Sightseeing stops add time to the journey and are not automatically included in a point-to-point cab enquiry.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-sightseeing-cab': {
    title: 'Hyderabad Sightseeing Cab Service | SM Travels',
    description:
      'Explore Hyderabad’s famous temples, monuments, parks and attractions with SM Travels. Enquire about local sightseeing and family cab trips.',
    keywords: [
      'Hyderabad Sightseeing Cab Service',
      'Hyderabad Local Sightseeing Taxi',
      'Hyderabad City Tour Cab',
      'Hyderabad One Day Sightseeing Cab',
      'Hyderabad Local Cab Booking',
      'Hyderabad Temple Tour Cab',
      'Hyderabad Tourist Places Cab',
      'Hyderabad Family Tour Cab',
    ],
    image: '/images/hyderabad-sightseeing-cab-hero-city.webp',
    imageAlt: 'Charminar and the Hyderabad skyline at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad Sightseeing', path: '/hyderabad-sightseeing-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a Hyderabad sightseeing cab?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup location, travel date, passenger count and the places you want to visit. Our team replies with the available options.',
      },
      {
        q: 'Can I customise my Hyderabad sightseeing itinerary?',
        a: 'Yes. Select the places you want in the form and add any stops in the additional requirements field. Our team will discuss the route and the time needed for your plan.',
      },
      {
        q: 'Can I visit Charminar and Golconda Fort in one trip?',
        a: 'You can add both places. They are in different parts of the city, so the route and the time at each stop are planned with our team before the trip.',
      },
      {
        q: 'Can I book a temple tour around Hyderabad?',
        a: 'Yes. Birla Mandir and Chilkur Balaji Temple are in and near the city, while Yadagirigutta, Swarnagiri and Surendrapuri need extra travel. Add the temples you want and the team will plan the route.',
      },
      {
        q: 'Can I include Yadagirigutta in my sightseeing plan?',
        a: 'You can include Yadagirigutta, which is also called Yadadri. It is outside Hyderabad and needs a planned half-day or full-day journey, so the travel time is confirmed with our team.',
      },
      {
        q: 'Can I visit Ramoji Film City by cab?',
        a: 'You can book a cab to Ramoji Film City. The park is outside the city and the visit takes most of a day. Entry tickets, timings and studio tour rules are managed by the park.',
      },
      {
        q: 'Can I enquire about a family trip to Wonderla?',
        a: 'Yes. Add Wonderla to your places to visit and share the passenger count. Entry tickets, ride rules and timings are managed by the park, and our team will confirm the cab arrangement.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your date are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup location, travel date, passenger count, tour type and the places you want to visit. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-vikarabad-cab': {
    title: 'Hyderabad to Vikarabad Cab Service | Ananthagiri Hills Tour',
    description:
      'Plan your Hyderabad to Vikarabad trip with SM Travels. Enquire about one-way cabs, round trips, Ananthagiri Hills sightseeing and family travel.',
    keywords: [
      'Hyderabad to Vikarabad Cab Service',
      'Hyderabad to Vikarabad Taxi',
      'Hyderabad to Vikarabad One Way Cab',
      'Hyderabad to Vikarabad Round Trip',
      'Hyderabad to Vikarabad Car Rental',
      'Ananthagiri Hills Cab Service',
      'Vikarabad Sightseeing Cab',
      'Hyderabad to Kotepally Reservoir Cab',
    ],
    image: '/images/hyderabad-vikarabad-cab-hero-hills.webp',
    imageAlt: 'Forested hills and mist at Ananthagiri near Vikarabad in Telangana at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Vikarabad', path: '/hyderabad-to-vikarabad-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Vikarabad?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the places you want to visit. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Vikarabad?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Are round-trip cab enquiries available?',
        a: 'You can enquire about a round trip between Hyderabad and Vikarabad. Add your travel date and your return date, and our team will discuss the arrangement.',
      },
      {
        q: 'What are the popular places to visit in Vikarabad?',
        a: 'Travellers usually ask about Ananthagiri Hills, the Anantha Padmanabha Swamy temple and Kotepally Reservoir. The team will discuss the route and the time needed for your plan.',
      },
      {
        q: 'Can I visit Ananthagiri Hills by cab?',
        a: 'You can book a cab to Ananthagiri Hills. Access to the trails and viewpoints depends on the season and local conditions, so please check the arrangements with our team before your trip.',
      },
      {
        q: 'Can I include Kotepally Reservoir in my itinerary?',
        a: 'You can add Kotepally Reservoir to your plan. It is a separate stop near Vikarabad town, and the road and the time must be included. Boating and water activities are not part of the cab service.',
      },
      {
        q: 'Can I include Padmanabha Swamy Temple in my trip?',
        a: 'Yes. The Anantha Padmanabha Swamy temple is on Ananthagiri Hills and can be added to the journey. Temple timings, darshan and entry arrangements are managed by the temple authorities.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-jogulamba-cab': {
    title: 'Hyderabad to Jogulamba Cab Service | Alampur Temple Taxi',
    description:
      'Enquire about a Hyderabad to Jogulamba cab with SM Travels. Plan your pilgrimage to Jogulamba Devi Temple and the ancient Navabrahma temples at Alampur.',
    keywords: [
      'Hyderabad to Jogulamba Cab',
      'Hyderabad to Jogulamba Temple taxi',
      'Hyderabad to Alampur cab service',
      'Hyderabad to Alampur taxi booking',
      'Jogulamba Devi Temple trip from Hyderabad',
      'Hyderabad to Alampur one way cab',
      'Hyderabad to Alampur round trip taxi',
      'Alampur Navabrahma temples cab',
    ],
    image: '/images/jogulamba-devi-temple-alampur.webp',
    imageAlt: 'Jogulamba Devi Temple with a carved stone tower beside the river at Alampur',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Jogulamba', path: '/hyderabad-to-jogulamba-cab' },
    ],
    faqs: [
      {
        q: 'Where is Jogulamba Temple located?',
        a: 'The Jogulamba Devi Temple is at Alampur, a temple town in Jogulamba Gadwal district, Telangana, beside the Tungabhadra river. Alampur is the town, the temple is the shrine of Goddess Jogulamba, and Jogulamba Gadwal is the district.',
      },
      {
        q: 'How can I book a cab from Hyderabad to Jogulamba Temple?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Alampur?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Alampur. Add your return date, and our team will discuss the arrangement and the time needed for the temple and heritage visits.',
      },
      {
        q: 'What are the main attractions at Alampur?',
        a: 'The Jogulamba Devi Temple and the Bala Brahmeshwara shrine are the main pilgrimage places. The Navabrahma temple group, the Alampur Site Museum and the Tungabhadra river are close by, and the Papanasi temple group is a short drive from the town.',
      },
      {
        q: 'Are the Navabrahma temples near Jogulamba Temple?',
        a: 'Yes. The Navabrahma group stands in a walled courtyard in Alampur, close to the Jogulamba temple. The nine Shiva temples are protected monuments, so ask our team about the current access before you plan a visit to each one.',
      },
      {
        q: 'Can I include Papanasi temples in my trip enquiry?',
        a: 'You can ask our team to add the Papanasi temple group to your Alampur trip. It is a separate group of temples outside the main complex, so the route and the time needed are discussed during the enquiry. Please check the current visiting arrangements before you depend on the stop.',
      },
      {
        q: 'Can I select my Hyderabad pickup location?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-visakhapatnam-cab': {
    title: 'Hyderabad to Visakhapatnam Cab | One Way & Round Trip',
    description:
      'Planning a trip from Hyderabad to Vizag? Enquire about one-way and round-trip cabs with SM Travels for family holidays and sightseeing.',
    keywords: [
      'Hyderabad to Visakhapatnam Cab Service',
      'Hyderabad to Visakhapatnam cab',
      'Hyderabad to Vizag cab',
      'Hyderabad to Visakhapatnam taxi',
      'Hyderabad to Vizag car rental',
      'Hyderabad to Vizag one way cab',
      'Hyderabad to Vizag round trip cab',
      'Hyderabad to Visakhapatnam outstation cab',
      'Vizag taxi booking from Hyderabad',
      'Hyderabad to Vizag family trip',
      'Hyderabad to Vizag sightseeing cab',
      'Hyderabad to RK Beach cab',
      'Hyderabad to Araku and Vizag cab',
    ],
    image: '/images/visakhapatnam-cab-hero-rk-beach.webp',
    imageAlt: 'RK Beach and the Bay of Bengal coastline at Visakhapatnam',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Visakhapatnam', path: '/hyderabad-to-visakhapatnam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Visakhapatnam?',
        a: 'Submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'Is Vizag also known as Visakhapatnam?',
        a: 'Yes. Vizag is a commonly used short name for Visakhapatnam.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Vizag?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available from Hyderabad to Visakhapatnam?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I visit RK Beach and Kailasagiri using this cab service?',
        a: 'You can discuss including these destinations in your sightseeing itinerary. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Can I combine Vizag and Araku Valley in one trip?',
        a: 'You can discuss an extended itinerary covering both destinations. Confirm route feasibility, travel dates and additional charges with the team.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can families and groups travel to Vizag?',
        a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-udupi-cab': {
    title: 'Hyderabad to Udupi Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Udupi cab journey with SM Travels. Explore Sri Krishna Matha and other famous temples in Udupi with a convenient private cab.',
    keywords: [
      'Hyderabad to Udupi Cab',
      'Hyderabad to Udupi taxi',
      'Hyderabad to Udupi cab booking',
      'Udupi temple tour from Hyderabad',
      'Hyderabad to Sri Krishna Matha cab',
      'Hyderabad to Udupi one way cab',
      'Hyderabad to Udupi round trip taxi',
      'Udupi sightseeing cab service',
    ],
    image: '/images/udupi-cab-hero-krishna-matha.webp',
    imageAlt: 'Coastal temple with a tiled roof, gold flagstaff and brass lamps in Udupi, Karnataka',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Udupi', path: '/hyderabad-to-udupi-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Udupi?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Udupi?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Udupi. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Udupi famous for?',
        a: 'Udupi is a coastal temple town in Karnataka. It is known for the Sri Krishna Matha, the Dvaita tradition of Madhvacharya, the temples around the town and the vegetarian food of the region.',
      },
      {
        q: 'What are the main temples to visit in Udupi?',
        a: 'The Udupi Sri Krishna Matha is the main shrine. The Sri Anantheswara Temple stands on the same temple street, the Kadiyali Shri Mahishamardini Temple is in the Kadiyali area of the town, and the Shri Indrani Panchadurga Temple is on a hill near Indrali on the Udupi to Manipal road.',
      },
      {
        q: 'Can I include multiple temples in my Udupi trip?',
        a: 'Yes. Select the temples you want in the Preferred Attractions part of the form. Our team will discuss the plan and the travel time with you. Temple timings and access are set by the temple authorities.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-murudeshwara-cab': {
    title: 'Hyderabad to Murudeshwara Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Murudeshwara cab journey with SM Travels. Visit the Murudeshwara Temple, the giant Shiva statue and coastal attractions.',
    keywords: [
      'Hyderabad to Murudeshwara Cab',
      'Hyderabad to Murudeshwara taxi',
      'Hyderabad to Murudeshwara cab booking',
      'Murudeshwara temple trip from Hyderabad',
      'Hyderabad to Murudeshwara one way cab',
      'Hyderabad to Murudeshwara round trip taxi',
      'Murudeshwara sightseeing cab',
      'Murudeshwara Shiva statue trip',
    ],
    image: '/images/murudeshwara-cab-hero-temple-shiva-statue.webp',
    imageAlt: 'Murudeshwara temple tower and the giant Shiva statue above the Arabian Sea in Karnataka',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Murudeshwara', path: '/hyderabad-to-murudeshwara-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Murudeshwara?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Murudeshwara?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Murudeshwara. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Murudeshwara famous for?',
        a: 'Murudeshwara is a coastal temple town in Uttara Kannada district, Karnataka. It is known for the Murudeshwara Temple, the giant Shiva statue, the tall Raja Gopura and its setting beside the Arabian Sea.',
      },
      {
        q: 'Where is the giant Shiva statue located?',
        a: 'The Shiva statue stands on Kanduka Hill beside the Murudeshwara Temple, facing the Arabian Sea. It is part of the temple area and not a separate site outside the town.',
      },
      {
        q: 'Can I visit Murudeshwara Beach during my trip?',
        a: 'Yes, the beach is beside the temple and the town, and it can be added to the plan. We do not arrange or promise any water activity. The sea is open water with rocks, so please take care and follow the local notices.',
      },
      {
        q: 'Is Netrani Island part of the Murudeshwara Temple complex?',
        a: 'No. Netrani Island is a separate offshore island in the Arabian Sea and it is not part of the temple complex. Any visit needs the current operators, boats, permissions and sea conditions to be checked. Our team does not arrange boat transfers, diving or permits.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-gokarna-cab': {
    title: 'Hyderabad to Gokarna Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Gokarna cab journey with SM Travels. Visit Mahabaleshwar Temple, Om Beach, Kudle Beach and other famous attractions.',
    keywords: [
      'Hyderabad to Gokarna Cab',
      'Hyderabad to Gokarna taxi',
      'Hyderabad to Gokarna cab booking',
      'Gokarna beach trip from Hyderabad',
      'Hyderabad to Mahabaleshwar Temple Gokarna cab',
      'Hyderabad to Gokarna one way cab',
      'Hyderabad to Gokarna round trip taxi',
      'Gokarna sightseeing cab service',
    ],
    image: '/images/gokarna-cab-hero-om-beach.webp',
    imageAlt: 'Curved beach with clear water, rocks and green hills on the Gokarna coast in Karnataka',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Gokarna', path: '/hyderabad-to-gokarna-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Gokarna?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Gokarna?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Gokarna. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Gokarna famous for?',
        a: 'Gokarna is a coastal town in Uttara Kannada district, Karnataka. It is known for the Mahabaleshwar Temple and its Atmalinga tradition, for the town temples and for the beaches along its coast.',
      },
      {
        q: 'Which beaches can I visit in Gokarna?',
        a: 'The well-known beaches are Kudle Beach and Om Beach close to the town, and Half Moon Beach and Paradise Beach further south. Access and local conditions differ at each beach, so please check on the day.',
      },
      {
        q: 'Can I visit Mahabaleshwar Temple and the beaches in one trip?',
        a: 'Yes. The temple is in the town and the beaches are a short drive or walk from it, so one trip can cover both. Tell our team what you want to see, and the plan and the time needed can be discussed.',
      },
      {
        q: 'Are all Gokarna beaches accessible by road?',
        a: 'No. Kudle Beach and Om Beach are close to the town and easier to reach. Half Moon Beach and Paradise Beach are reached by walking routes over the headlands or by local transport and boats, depending on the current conditions. We cannot promise a boat service or road access to every beach.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-karkala-cab': {
    title: 'Hyderabad to Karkala Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Karkala cab journey with SM Travels. Explore the famous Gomateshwara statue, Chaturmukha Basadi and historic attractions of Karkala.',
    keywords: [
      'Hyderabad to Karkala Cab',
      'Hyderabad to Karkala taxi',
      'Hyderabad to Karkala cab booking',
      'Karkala sightseeing cab service',
      'Karkala Gomateshwara statue trip',
      'Hyderabad to Karkala one way cab',
      'Hyderabad to Karkala round trip taxi',
      'Karkala Jain heritage tour',
    ],
    image: '/images/karkala-cab-hero-gomateshwara-statue.webp',
    imageAlt: 'Granite Bahubali statue on a rocky hill with palms and green hills at Karkala in Karnataka',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Karkala', path: '/hyderabad-to-karkala-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Karkala?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Karkala?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Karkala. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Karkala famous for?',
        a: 'Karkala is a historic town in Udupi district, Karnataka. It is known for its Jain heritage, the Gomateshwara Bahubali statue, the Chaturmukha Basadi and its old temples and basadis.',
      },
      {
        q: 'Where is the Gomateshwara statue located?',
        a: 'The statue stands on a rocky hill in Karkala town, inside a temple enclosure. It is about 42 feet high and was installed in 1432. The hill is in the town, so it fits easily into a day trip.',
      },
      {
        q: 'What is Chaturmukha Basadi famous for?',
        a: 'The Chaturmukha Basadi is a Jain temple with four identical faces. Each side has its own entrance and pillared porch, and all four lead to the same central shrine. It was built in 1586 and is one of the best known monuments of Karkala.',
      },
      {
        q: 'Can I include Attur in my Karkala trip?',
        a: 'Yes. The St. Lawrence Shrine is at Attur, a short drive from Karkala town, and it can be added to the plan. It is outside the temple area of the town, so it needs its own stop. Our team will discuss the route with you.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-kotilingeshwara-cab': {
    title: 'Hyderabad to Kotilingeshwara Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Kotilingeshwara cab journey with SM Travels. Visit the Kotilingeshwara Temple in Kolar, Karnataka, and its Shiva Linga complex.',
    keywords: [
      'Hyderabad to Kotilingeshwara Cab',
      'Hyderabad to Kotilingeshwara taxi',
      'Hyderabad to Kotilingeshwara cab booking',
      'Kotilingeshwara Temple trip from Hyderabad',
      'Hyderabad to Kammasandra cab',
      'Hyderabad to Kolar temple taxi',
      'Hyderabad to Kotilingeshwara one way cab',
      'Hyderabad to Kotilingeshwara round trip taxi',
    ],
    image: '/images/kotilingeshwara-cab-hero-linga-nandi.webp',
    imageAlt:
      'Giant Shiva linga and Nandi statue surrounded by rows of small lingas at Kotilingeshwara Temple in Karnataka',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kotilingeshwara', path: '/hyderabad-to-kotilingeshwara-cab' },
    ],
    faqs: [
      {
        q: 'Where is Kotilingeshwara Temple located?',
        a: 'The temple is in Kammasandra village in Kolar district, Karnataka. It is a long-distance destination from Hyderabad, so the route and the travel time depend on your pickup point and the stops you plan.',
      },
      {
        q: 'How can I book a cab from Hyderabad to Kotilingeshwara?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'What is Kotilingeshwara Temple famous for?',
        a: 'The temple is known for its large collection of Shiva Lingas and for the giant Shiva Linga and Nandi statue in the main courtyard. The name comes from the aim of installing one crore lingas, and the grounds today hold lakhs of them.',
      },
      {
        q: 'How tall is the main Shiva Linga?',
        a: 'Karnataka tourism information describes the main Shiva Linga as about 108 feet (33 metres) tall. It stands on a tiered platform in the main courtyard of the temple complex.',
      },
      {
        q: 'Is there a large Nandi statue at the temple?',
        a: 'Yes. A large Nandi statue faces the main Shiva Linga from the same courtyard. Karnataka tourism information describes it as about 35 feet (11 metres) tall, and it rests on a raised stone platform.',
      },
      {
        q: 'Can I book a one-way cab to Kotilingeshwara?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Kotilingeshwara Temple. Add your return date, and our team will discuss the arrangement and the time needed at the temple.',
      },
      {
        q: 'Can I include Kolar sightseeing in my trip?',
        a: 'You can ask about it. The Kolaramma Temple, the Someshwara Temple, Antaragange and Kolar Gold Fields are separate places in Kolar district, not part of the temple complex. Tell our team which places you want, and the plan and the time needed can be discussed.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-hampi-cab': {
    title: 'Hyderabad to Hampi Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Hampi cab journey with SM Travels. Explore Virupaksha Temple, Vittala Temple, the Stone Chariot and heritage sites.',
    keywords: [
      'Hyderabad to Hampi Cab',
      'Hyderabad to Hampi taxi',
      'Hyderabad to Hampi cab booking',
      'Hampi sightseeing cab service',
      'Hyderabad to Virupaksha Temple cab',
      'Hyderabad to Hampi one way cab',
      'Hyderabad to Hampi round trip taxi',
      'Hampi heritage tour from Hyderabad',
    ],
    image: '/images/hampi-cab-hero-stone-chariot.webp',
    imageAlt:
      'Granite Stone Chariot with carved wheels in front of the pillared hall at Vittala Temple in Hampi',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Hampi', path: '/hyderabad-to-hampi-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Hampi?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Hampi?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Hampi. Add your return date, and our team will discuss the arrangement and the time needed at the monuments.',
      },
      {
        q: 'What is Hampi famous for?',
        a: 'Hampi is famous as the capital of the Vijayanagara Empire and for the ruins of that city. The area holds temples, royal buildings, bazaars and other monuments, set among granite boulders on the bank of the Tungabhadra river.',
      },
      {
        q: 'Is Hampi a UNESCO World Heritage Site?',
        a: 'Yes. The Group of Monuments at Hampi was inscribed on the UNESCO World Heritage List in 1986. The protected area covers the temples and the royal structures of the former Vijayanagara capital.',
      },
      {
        q: 'What are the main attractions in Hampi?',
        a: 'The well-known places include Virupaksha Temple, Vittala Temple with the Stone Chariot, Hampi Bazaar, Hemakuta Hill, Lotus Mahal, the Elephant Stables, Queen’s Bath, Matanga Hill and Achyutaraya Temple. They are separate monuments spread across the heritage area, not one temple complex.',
      },
      {
        q: 'Can I visit Vittala Temple and Virupaksha Temple in one trip?',
        a: 'Yes. Both temples are inside the Hampi heritage area, so one trip can cover both. They are at different ends of the site, so tell our team your plan and the time needed can be discussed.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-madurai-cab': {
    title: 'Hyderabad to Madurai Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Madurai cab journey with SM Travels. Visit Meenakshi Amman Temple, Thirumalai Nayakkar Mahal and Koodal Azhagar Temple.',
    keywords: [
      'Hyderabad to Madurai Cab',
      'Hyderabad to Madurai taxi',
      'Hyderabad to Madurai cab booking',
      'Madurai temple tour from Hyderabad',
      'Hyderabad to Meenakshi Amman Temple cab',
      'Hyderabad to Madurai one way cab',
      'Hyderabad to Madurai round trip taxi',
      'Madurai sightseeing cab service',
    ],
    image: '/images/madurai-cab-hero-meenakshi-gopurams.webp',
    imageAlt:
      'Colourful gopuram of Meenakshi Amman Temple with the golden lotus tank in front at Madurai',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Madurai', path: '/hyderabad-to-madurai-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Madurai?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Madurai?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Madurai. Add your return date, and our team will discuss the arrangement and the time needed in the city.',
      },
      {
        q: 'What is Madurai famous for?',
        a: 'Madurai is famous for the Meenakshi Amman Temple and for its long history as a temple city. It is one of the oldest continuously settled cities in Tamil Nadu, and the old city is built in rings around the temple.',
      },
      {
        q: 'What are the main attractions in Madurai?',
        a: 'The places on this page are the Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, the Gandhi Memorial Museum and Koodal Azhagar Temple. They are separate places in the city, so each one needs its own time.',
      },
      {
        q: 'Can I visit Meenakshi Amman Temple and Thirumalai Nayakkar Mahal in one trip?',
        a: 'Yes. Both are in the city, so one trip can cover both. Tell our team your plan, and the order and the time needed can be discussed.',
      },
      {
        q: 'Can I include Koodal Azhagar Temple in my sightseeing plan?',
        a: 'Yes. The Koodal Azhagar Temple is in central Madurai and can be added to the plan. It is an active temple, so please check its timings with the temple authorities.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-kanyakumari-cab': {
    title: 'Hyderabad to Kanyakumari Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Kanyakumari cab journey with SM Travels. Visit Vivekananda Rock Memorial, Thiruvalluvar Statue and Kanyakumari Amman Temple.',
    keywords: [
      'Hyderabad to Kanyakumari Cab',
      'Hyderabad to Kanyakumari taxi',
      'Hyderabad to Kanyakumari cab booking',
      'Kanyakumari sightseeing cab service',
      'Hyderabad to Vivekananda Rock Memorial cab',
      'Hyderabad to Kanyakumari one way cab',
      'Hyderabad to Kanyakumari round trip taxi',
      'Kanyakumari tour from Hyderabad',
    ],
    image: '/images/kanyakumari-cab-hero-rock-memorial-statue.webp',
    imageAlt:
      'Vivekananda Rock Memorial and the Thiruvalluvar Statue on two rocky islands surrounded by the sea at Kanyakumari',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kanyakumari', path: '/hyderabad-to-kanyakumari-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Kanyakumari?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Kanyakumari?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Kanyakumari. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Kanyakumari famous for?',
        a: 'Kanyakumari is the southern tip of mainland India, where the Arabian Sea, the Bay of Bengal and the Indian Ocean meet. It is known for the Vivekananda Rock Memorial, the Thiruvalluvar Statue, the Kanyakumari Amman Temple, its sunrise and sunset views and its coastal setting.',
      },
      {
        q: 'How can I visit Vivekananda Rock Memorial?',
        a: 'The memorial is on a rocky island near the shore, so visitors reach it by boat. Boat operations depend on the weather, the sea conditions and the local arrangements. Our team arranges the cab travel only, so please check the boat service on the day.',
      },
      {
        q: 'Is a boat service required to visit the Thiruvalluvar Statue?',
        a: 'Yes. The statue stands on its own rock next to the Vivekananda Rock Memorial, so a boat crossing is needed. We do not arrange or promise boats, and the service depends on the sea conditions and the local operators.',
      },
      {
        q: 'Can I visit Kanyakumari Amman Temple during my trip?',
        a: 'Yes. The Amman Temple is in the town, close to the shore, so it fits easily into the plan. It is an active temple, so please check the darshan timings and the dress customs with the temple authorities.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-kanchipuram-cab': {
    title: 'Hyderabad to Kanchipuram Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Kanchipuram cab journey with SM Travels. Visit Kamakshi Amman Temple, Ekambaranathar Temple and Varadaraja Perumal Temple.',
    keywords: [
      'Hyderabad to Kanchipuram Cab',
      'Hyderabad to Kanchipuram taxi',
      'Hyderabad to Kanchipuram cab booking',
      'Kanchipuram temple tour from Hyderabad',
      'Hyderabad to Kamakshi Amman Temple cab',
      'Hyderabad to Kanchipuram one way cab',
      'Hyderabad to Kanchipuram round trip taxi',
      'Kanchipuram sightseeing cab service',
    ],
    image: '/images/kanchipuram-cab-hero-kamakshi-temple.webp',
    imageAlt:
      'Colourful gopuram and stone courtyard of Sri Kanchi Kamakshi Amman Temple in Kanchipuram',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kanchipuram', path: '/hyderabad-to-kanchipuram-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Kanchipuram?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Kanchipuram?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Kanchipuram. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'What is Kanchipuram famous for?',
        a: 'Kanchipuram is a historic temple city in Tamil Nadu, and it is one of India’s seven sacred cities. It is known for its Shiva and Vishnu temples, its Pallava and later architecture, and its traditional silk weaving.',
      },
      {
        q: 'What are the major temples in Kanchipuram?',
        a: 'The main temples in this plan are Sri Kanchi Kamakshi Amman Temple, Ekambaranathar Temple, Varadaraja Perumal Temple and Kailasanathar Temple. The town also has other well known temples, and the four here are separate places, so each one needs its own time.',
      },
      {
        q: 'Can I visit Kamakshi Amman Temple and Ekambaranathar Temple in one trip?',
        a: 'Yes. Both temples are in the town, so one trip can cover both. Tell our team your plan, and the order and the time needed can be discussed.',
      },
      {
        q: 'What can visitors explore at Kanchi Kudil?',
        a: 'Kanchi Kudil is a heritage house museum in an old Tamil home. Visitors can see the courtyard, the verandah, the rooms, the worship room and the old furniture, utensils, costumes and photographs that show how a family lived in the town.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-tiruvannamalai-cab': {
    title: 'Hyderabad to Tiruvannamalai Cab Service | SM Travels',
    description:
      'Book a cab from Hyderabad to Tiruvannamalai with SM Travels for temple visits and sightseeing. Call or WhatsApp +91 80082 38450.',
    keywords: [
      'Hyderabad to Tiruvannamalai cab',
      'Hyderabad to Tiruvannamalai taxi',
      'Hyderabad to Tiruvannamalai car rental',
      'Tiruvannamalai cab service',
      'Tiruvannamalai temple tour from Hyderabad',
      'Hyderabad to Arunachaleswarar Temple cab',
      'Tiruvannamalai sightseeing cab',
      'Hyderabad outstation taxi',
    ],
    image: '/images/tiruvannamalai-cab-hero-arunachala-hill.webp',
    imageAlt:
      'Arunachaleswarar Temple gopuram beside the bare rocky Arunachala hill at Tiruvannamalai at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Tiruvannamalai', path: '/hyderabad-to-tiruvannamalai-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Tiruvannamalai?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Tiruvannamalai?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Tiruvannamalai. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'Can I visit Arunachaleswarar Temple by cab?',
        a: 'Yes. The cab can drop you near the temple, and our team will agree the drop point with you. Darshan timings, dress rules and entry to the inner shrines are managed by the temple authorities, so please confirm those details with them.',
      },
      {
        q: 'Can I enquire about local sightseeing in Tiruvannamalai?',
        a: 'Yes. Choose Local Sightseeing as the journey type. Tell our team which places you want, such as the temple and the ashrams, and the local plan can be discussed.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
      },
      {
        q: 'Does submitting the enquiry form confirm my cab booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-kumbakonam-cab': {
    title: 'Hyderabad to Kumbakonam Cab Service | SM Travels',
    description:
      'Plan your journey from Hyderabad to Kumbakonam with SM Travels. Enquire about one-way, round-trip and local sightseeing cab services. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Kumbakonam cab',
      'Hyderabad to Kumbakonam taxi',
      'Hyderabad to Kumbakonam car rental',
      'Kumbakonam cab service',
      'Kumbakonam sightseeing cab',
      'Kumbakonam temple tour',
      'Hyderabad to Kumbakonam outstation taxi',
      'Kumbakonam travel packages by cab',
    ],
    image: '/images/kumbakonam-cab-hero-temple-town.webp',
    imageAlt:
      'Temple gopuram and temple tank in the Kumbakonam temple town at golden hour with palm trees',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kumbakonam', path: '/hyderabad-to-kumbakonam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Kumbakonam?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Kumbakonam?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Kumbakonam. Add your return date, and our team will discuss the arrangement and the time needed in the town.',
      },
      {
        q: 'Can I enquire about Kumbakonam temple sightseeing?',
        a: 'Yes. Tell our team which temples you want, such as Adi Kumbeswarar Temple, Sarangapani Temple and Ramaswamy Temple. The route inside the town and the time needed can be discussed with you.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'Can I arrange local sightseeing by cab?',
        a: 'Yes. Choose Local Sightseeing as the journey type. Tell our team the places you want in and around the town, and the local plan can be discussed.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-kottayam-cab': {
    title: 'Hyderabad to Kottayam Cab Service | SM Travels',
    description:
      'Plan your journey from Hyderabad to Kottayam with SM Travels. Enquire about one-way, round-trip and local sightseeing cab services. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Kottayam cab',
      'Hyderabad to Kottayam taxi',
      'Hyderabad to Kottayam car rental',
      'Kottayam cab service',
      'Kottayam sightseeing cab',
      'Kumarakom cab service',
      'Malarikkal tourism cab',
      'Hyderabad to Kottayam outstation taxi',
    ],
    image: '/images/kottayam-cab-hero-kumarakom-backwaters.webp',
    imageAlt:
      'Country boat on the Kumarakom backwaters at sunrise with coconut palms and paddy fields in Kerala',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Kottayam', path: '/hyderabad-to-kottayam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Kottayam?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Kottayam?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Kottayam. Add your return date, and our team will discuss the arrangement and the time needed in the area.',
      },
      {
        q: 'Can I visit Kumarakom from Kottayam by cab?',
        a: 'Yes. Kumarakom is near Kottayam town, so it can be part of a local sightseeing plan. Tell our team the places you want there, and the plan and the time needed can be discussed.',
      },
      {
        q: 'Can I enquire about Malarikkal sightseeing?',
        a: 'Yes. Malarikkal can be added to a local sightseeing enquiry. The water lilies are seasonal, so please ask about the bloom and the boat arrangements before you plan the stop.',
      },
      {
        q: 'Can I visit the temples and heritage attractions around Kottayam?',
        a: 'You can ask for the Thirunakkara Shree Mahadeva Temple, the Juma Masjid at Thazhathangady, the Bay Island Driftwood Museum and Poonjar Palace in the plan. Each place is separate, and the order and the time needed can be discussed with our team.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-thrissur-cab': {
    title: 'Hyderabad to Thrissur Cab Service | SM Travels',
    description:
      'Travel from Hyderabad to Thrissur with SM Travels. Enquire about one-way, round-trip and sightseeing cab services. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Thrissur cab',
      'Hyderabad to Thrissur taxi',
      'Hyderabad to Thrissur car rental',
      'Thrissur cab service',
      'Thrissur sightseeing cab',
      'Vadakkumnathan Temple cab',
      'Guruvayur Temple taxi',
      'Athirappilly Waterfalls cab',
      'Hyderabad to Thrissur outstation taxi',
    ],
    image: '/images/thrissur-cab-hero-vadakkumnathan-temple.webp',
    imageAlt:
      'Ancient Kerala style Shiva temple in Thrissur with copper tiled roofs and a stone lamp tower at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Thrissur', path: '/hyderabad-to-thrissur-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Thrissur?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Thrissur?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Thrissur. Add your return date, and our team will discuss the arrangement and the time needed in the area.',
      },
      {
        q: 'Can I visit Vadakkumnathan Temple by cab?',
        a: 'Yes. Vadakkumnathan Temple is in the centre of Thrissur, so the cab can drop you near the temple. The temple timings and the entry rules are set by the temple authorities.',
      },
      {
        q: 'Can I travel from Thrissur to Guruvayur Temple?',
        a: 'Yes. Guruvayur is a separate town in Thrissur district, and the drive can be added to your plan. Tell our team the date and the time you want, and the arrangement can be discussed.',
      },
      {
        q: 'Can I enquire about a cab to Athirappilly Waterfalls?',
        a: 'Yes. Athirappilly is outside Thrissur city, so it needs its own time in the plan. Please ask about the forest entry and the current conditions before you plan the stop.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-sabarimala-cab': {
    title: 'Hyderabad to Sabarimala Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Sabarimala pilgrimage journey with SM Travels. Enquire about outstation cab and travel arrangements. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Sabarimala cab',
      'Hyderabad to Sabarimala taxi',
      'Hyderabad to Sabarimala car rental',
      'Sabarimala cab service',
      'Sabarimala pilgrimage cab',
      'Hyderabad to Pamba cab',
      'Sabarimala Ayyappa Temple travel',
      'Hyderabad to Sabarimala outstation taxi',
    ],
    image: '/images/sabarimala-cab-hero-temple-forest.webp',
    imageAlt:
      'Hilltop Kerala temple surrounded by forest and misty hills near Sabarimala at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Sabarimala', path: '/hyderabad-to-sabarimala-cab' },
    ],
    faqs: [
      {
        q: 'How can I enquire about a cab from Hyderabad to Sabarimala?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel dates, the number of pilgrims and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Sabarimala?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and the Sabarimala region. Add your return date, and our team will discuss the arrangement with you.',
      },
      {
        q: 'Can a private cab travel directly to Sabarimala Temple?',
        a: 'No. The road journey ends at the permitted drop-off point, and the last part of the pilgrimage is on foot. Access rules change with the season and the official instructions, so please check them before you travel.',
      },
      {
        q: 'Where can a cab drop passengers for the Sabarimala pilgrimage?',
        a: 'The drop-off point depends on the access rules of the season and the instructions of the authorities. Pamba and the Nilakkal base area are common points. Our team confirms the drop-off point with you during the enquiry.',
      },
      {
        q: 'Can I enquire about a vehicle for group travel?',
        a: 'Yes. Tell our team the number of pilgrims and the luggage, and we can discuss the vehicle categories for a group journey.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-ananthapadmanabha-cab': {
    title: 'Hyderabad to Ananthapadmanabha Cab Service | SM Travels',
    description:
      'Plan your journey from Hyderabad to Ananthapadmanabha with SM Travels. Enquire about one-way, round-trip and sightseeing cabs. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Ananthapadmanabha cab',
      'Hyderabad to Ananthapadmanabha taxi',
      'Hyderabad to Ananthapadmanabha car rental',
      'Ananthapadmanabha cab service',
      'Ananthapadmanabha sightseeing cab',
      'Hyderabad outstation cab service',
      'Hyderabad pilgrimage taxi',
    ],
    image: '/images/ananthapura-lake-temple-cab-hero.webp',
    imageAlt:
      'Ananthapura Lake Temple in Kasaragod on a small island in a still lake with coconut palms on the bank',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Ananthapadmanabha', path: '/hyderabad-to-ananthapadmanabha-cab' },
    ],
    faqs: [
      {
        q: 'How can I enquire about a cab from Hyderabad to Ananthapadmanabha?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Kasaragod. Add your return date, and our team will discuss the arrangement and the time needed in the area.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'Can I enquire about local sightseeing?',
        a: 'Yes. Bekal Fort, Chandragiri Fort and Madhur Temple are in the district and can be part of the plan. Tell our team the places you want, and the order and the time needed can be discussed.',
      },
      {
        q: 'Can I request a pickup from my preferred Hyderabad location?',
        a: 'Yes. Give your area, your street or a nearby landmark, and our team will confirm the pickup point with you.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-thanjavur-cab': {
    title: 'Hyderabad to Thanjavur Cab Service | SM Travels',
    description:
      'Book a cab from Hyderabad to Thanjavur with SM Travels. Enquire about one-way, round-trip and local sightseeing cab services. Call +91 80082 38450.',
    keywords: [
      'Hyderabad to Thanjavur cab',
      'Hyderabad to Thanjavur taxi',
      'Hyderabad to Thanjavur car rental',
      'Thanjavur cab service',
      'Thanjavur sightseeing cab',
      'Brihadeeswara Temple cab service',
      'Thanjavur Palace taxi',
      'Hyderabad to Thanjavur outstation cab',
      'Thanjavur temple tour',
    ],
    image: '/images/thanjavur-cab-hero-brihadeeswara-temple.webp',
    imageAlt: 'Brihadeeswara Temple in Thanjavur, Tamil Nadu.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Thanjavur', path: '/hyderabad-to-thanjavur-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Thanjavur?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Thanjavur?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Thanjavur. Add your return date, and our team will discuss the arrangement and the time needed in the area.',
      },
      {
        q: 'Can I visit Brihadeeswara Temple by cab?',
        a: 'Yes. The temple is in the city, so the cab can take you to the temple area. Timings, entry and the rules for photography are set by the temple authorities.',
      },
      {
        q: 'Can I enquire about Thanjavur Palace sightseeing?',
        a: 'Yes. The palace is close to the temple, and it can be added to the plan. The palace and its museums are managed by the state departments, so please ask them about entry and opening days.',
      },
      {
        q: 'Can I arrange local sightseeing in Thanjavur?',
        a: 'Yes. Choose Local Sightseeing as the journey type. Tell our team the places you want in the city, and the order and the time needed can be discussed.',
      },
      {
        q: 'Can I choose my preferred vehicle?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. You can also fill the enquiry form on this page and send your details to our team.',
      },
      {
        q: 'Does submitting the enquiry form confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/destinations/telangana': {
    title: 'Telangana Tour Packages & Cabs from Hyderabad | SM Travels',
    description:
      'Explore Telangana with SM Travels. Discover popular destinations and enquire about Hyderabad cab services to temples, heritage sites and scenic locations.',
    keywords: [
      'Telangana tour packages from Hyderabad',
      'Telangana tourist places',
      'Telangana cab services',
      'Hyderabad to Telangana tourist places',
      'Telangana sightseeing cab',
      'Hyderabad outstation cab service',
      'Telangana temple tour',
      'Telangana travel destinations',
    ],
    image: '/images/telangana-destinations-cab-hero.webp',
    imageAlt:
      'Kakatiya stone gateway and fort wall on a rocky hill above green fields in Telangana at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Telangana', path: '/destinations/telangana' },
    ],
    faqs: [
      {
        q: 'What are the popular destinations to visit in Telangana?',
        a: 'Travellers often ask about Basara, Bhadrachalam, Jogulamba at Alampur, Vemulawada, Medaram, Warangal, Khammam, Vikarabad and Hyderabad city. Our team can discuss the route and the time needed for each one.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Basara?',
        a: 'You can send an enquiry for a Hyderabad to Basara cab. Add your pickup area, your travel date and the number of passengers, and our team will reply with the options.',
      },
      {
        q: 'Can I arrange a cab to Bhadrachalam?',
        a: 'Yes. Bhadrachalam is one of the destinations listed on this page. Send an enquiry with your date and pickup point to start the discussion.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type in the enquiry form. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip journey?',
        a: 'You can enquire about a round trip from Hyderabad. Tell our team the places you want to cover and the time you need, and the arrangement can be discussed.',
      },
      {
        q: 'Can I book local sightseeing in Hyderabad?',
        a: 'Yes. Local sightseeing enquiries for Hyderabad can be sent through this page or the Hyderabad sightseeing page. Our team will discuss the places and the time needed.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I book a Telangana cab through WhatsApp?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. The form opens WhatsApp with your details filled in.',
      },
      {
        q: 'Does submitting an enquiry confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/destinations/goa': {
    title: 'Goa Tour Places & Packages from Hyderabad | SM Travels',
    description:
      "Explore Goa's popular beaches, forts, churches, scenic viewpoints and cultural attractions with SM Travels. Enquire about cab services from Hyderabad.",
    keywords: [
      'Goa tour packages from Hyderabad',
      'Goa tourist places',
      'Hyderabad to Goa cab',
      'Goa cab service',
      'Goa sightseeing places',
      'Goa beach destinations',
      'Places to visit in North Goa',
      'Places to visit in South Goa',
      'Goa sightseeing cab',
      'Hyderabad outstation taxi',
    ],
    image: '/images/goa-destinations-cab-hero.webp',
    imageAlt:
      'Goa coastline at golden hour with a long beach, red cliffs, palm trees and the Arabian Sea',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Goa', path: '/destinations/goa' },
    ],
    faqs: [
      {
        q: 'Can I book a cab from Hyderabad to Goa?',
        a: 'You can send an enquiry for a Hyderabad to Goa cab. Add your pickup area, your travel date and the number of travellers, and our team will reply with the options.',
      },
      {
        q: 'Which are the popular tourist places in North Goa?',
        a: 'Travellers often ask about Baga, Calangute, Candolim, Anjuna, Vagator, Arambol and Morjim beaches, and about Chapora Fort, Fort Aguada and Sinquerim Beach.',
      },
      {
        q: 'Which are the best places to visit in South Goa?',
        a: 'Colva, Benaulim, Palolem and Agonda beaches are common choices, along with Cabo de Rama Fort, Dudhsagar Waterfalls, the Old Goa churches and Miramar Beach.',
      },
      {
        q: 'What are the famous beaches in Goa?',
        a: 'Baga, Calangute, Candolim, Anjuna, Vagator, Arambol and Morjim are well known in the north. Colva, Benaulim, Palolem, Agonda and Miramar are well known in the south.',
      },
      {
        q: 'Can I include multiple Goa sightseeing places in my travel plan?',
        a: 'Yes. Tell our team the places you want to cover and the days you have. The places you can cover depend on your available time, the route, local access conditions and your travel preferences.',
      },
      {
        q: 'Can I enquire about a family trip to Goa?',
        a: 'Yes. Add the number of travellers and any luggage details in the enquiry, and our team will discuss a suitable vehicle category with you.',
      },
      {
        q: 'How can I book a Hyderabad to Goa cab?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. You can also open the Hyderabad to Goa cab service page and send your details from there.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'Call +91 80082 38450 or send a WhatsApp message to the same number. Our team replies with the available options for your journey.',
      },
    ],
  },
  '/destinations/kerala': {
    title: 'Kerala Tour Packages & Cabs from Hyderabad | SM Travels',
    description:
      'Explore Kerala with SM Travels. Discover hill stations, backwaters, cultural attractions and pilgrimage places. Enquire about cabs from Hyderabad.',
    keywords: [
      'Kerala tour packages from Hyderabad',
      'Kerala tourist places',
      'Kerala cab services',
      'Hyderabad to Kerala tourist places',
      'Kerala sightseeing cab',
      'Kerala hill station tour',
      'Kerala pilgrimage tour',
      'Hyderabad outstation cab service',
      'Kerala travel destinations',
    ],
    image: '/images/kerala-destinations-cab-hero.webp',
    imageAlt:
      'Traditional houseboat on the Kerala backwaters at sunrise with coconut palms along the bank',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Kerala', path: '/destinations/kerala' },
    ],
    faqs: [
      {
        q: 'What are the popular tourist destinations in Kerala?',
        a: 'Travellers often ask about Kottayam and the Kumarakom backwaters, Thrissur, Sabarimala and Munnar. Our team can discuss the route and the time needed for each one.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Kottayam?',
        a: 'You can send an enquiry for a Hyderabad to Kottayam cab. Add your pickup area, your travel date and the number of passengers, and our team will reply with the options.',
      },
      {
        q: 'Can I arrange a cab to Thrissur?',
        a: 'Yes. Thrissur is one of the destinations listed on this page. Send an enquiry with your date and pickup point to start the discussion.',
      },
      {
        q: 'Can I plan a Sabarimala pilgrimage journey by cab?',
        a: 'You can enquire about cab travel for the Sabarimala journey. The drop-off point and the last part of the route depend on the current official pilgrimage and local transport rules, and a private cab cannot go directly to the temple. Check the current Devaswom and government instructions before you travel, and our team will explain the arrangement for your date.',
      },
      {
        q: 'Can I book a cab to Munnar?',
        a: 'Yes. Munnar is on this page. Tell our team your travel date and the places you want to see in the hills, and the plan can be discussed.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type in the enquiry form. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip journey?',
        a: 'You can enquire about a round trip from Hyderabad. Tell our team the places you want to cover and the time you need, and the arrangement can be discussed.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I book a Kerala cab through WhatsApp?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. The form opens WhatsApp with your details filled in.',
      },
      {
        q: 'Does submitting an enquiry confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/destinations/tamil-nadu': {
    title: 'Tamil Nadu Tour Packages & Cabs from Hyderabad | SM Travels',
    description:
      'Explore Tamil Nadu with SM Travels. Discover famous temples, heritage cities, hill stations and scenic places. Enquire about cabs from Hyderabad.',
    keywords: [
      'Tamil Nadu tour packages from Hyderabad',
      'Tamil Nadu tourist places',
      'Tamil Nadu cab services',
      'Hyderabad to Tamil Nadu tourist places',
      'Tamil Nadu sightseeing cab',
      'Tamil Nadu temple tour',
      'Tamil Nadu hill stations',
      'Hyderabad outstation cab service',
      'Tamil Nadu travel destinations',
    ],
    image: '/images/tamil-nadu-destinations-cab-hero.webp',
    imageAlt: 'Colourful Dravidian temple gopuram in Madurai, Tamil Nadu, at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Tamil Nadu', path: '/destinations/tamil-nadu' },
    ],
    faqs: [
      {
        q: 'What are the popular tourist destinations in Tamil Nadu?',
        a: 'Travellers often ask about Madurai, Kanyakumari, Kanchipuram, Tiruvannamalai, Kumbakonam, Ooty, Kodaikanal and Thanjavur. Our team can discuss the route and the time needed for each one.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Madurai?',
        a: 'You can send an enquiry for a Hyderabad to Madurai cab. Add your pickup area, your travel date and the number of passengers, and our team will reply with the options.',
      },
      {
        q: 'Can I arrange a cab to Kanyakumari?',
        a: 'Yes. Kanyakumari is one of the destinations listed on this page. Send an enquiry with your date and pickup point to start the discussion.',
      },
      {
        q: 'Can I plan a temple tour to Kanchipuram or Tiruvannamalai?',
        a: 'Yes. Both places are on this page. Tell our team the temples you want to visit and the days you have, and the plan can be discussed.',
      },
      {
        q: 'Can I book a cab to Ooty or Kodaikanal?',
        a: 'You can enquire about a cab to either hill station. Add your travel date and pickup area, and our team will discuss the route and the vehicle with you.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type in the enquiry form. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip journey?',
        a: 'You can enquire about a round trip from Hyderabad. Tell our team the places you want to cover and the time you need, and the arrangement can be discussed.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I book a Tamil Nadu cab through WhatsApp?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. The form opens WhatsApp with your details filled in.',
      },
      {
        q: 'Does submitting an enquiry confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/destinations/karnataka': {
    title: 'Karnataka Tour Packages & Cabs from Hyderabad | SM Travels',
    description:
      'Explore Karnataka with SM Travels. Discover temples, beaches, heritage destinations and scenic hill stations. Enquire about cab services from Hyderabad.',
    keywords: [
      'Karnataka tour packages from Hyderabad',
      'Karnataka tourist places',
      'Karnataka cab services',
      'Hyderabad to Karnataka tourist places',
      'Karnataka sightseeing cab',
      'Karnataka temple tour',
      'Karnataka beach destinations',
      'Hyderabad outstation cab service',
      'Karnataka travel destinations',
    ],
    image: '/images/karnataka-destinations-cab-hero.webp',
    imageAlt: 'Ancient stone temple ruins at Hampi in Karnataka at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Karnataka', path: '/destinations/karnataka' },
    ],
    faqs: [
      {
        q: 'What are the popular tourist destinations in Karnataka?',
        a: 'Travellers often ask about Udupi, Murudeshwara, Gokarna, Karkala, Kotilingeshwara, Hampi, Mantralayam, Bengaluru and Coorg. Our team can discuss the route and the time needed for each one.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Udupi?',
        a: 'You can send an enquiry for a Hyderabad to Udupi cab. Add your pickup area, your travel date and the number of passengers, and our team will reply with the options.',
      },
      {
        q: 'Can I arrange a cab to Murudeshwara?',
        a: 'Yes. Murudeshwara is one of the destinations listed on this page. Send an enquiry with your date and pickup point to start the discussion.',
      },
      {
        q: 'Can I plan a Gokarna beach trip by cab?',
        a: 'Yes. Gokarna is on this page. Tell our team the beaches and temples you want to see, and the plan and the time needed can be discussed.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type in the enquiry form. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip journey?',
        a: 'You can enquire about a round trip from Hyderabad. Tell our team the places you want to cover and the time you need, and the arrangement can be discussed.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I book a Karnataka cab through WhatsApp?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. The form opens WhatsApp with your details filled in.',
      },
      {
        q: 'Does submitting an enquiry confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/destinations/andhra-pradesh': {
    title: 'Andhra Pradesh Tour Destinations & Cab Services | SM Travels',
    description:
      'Explore Andhra Pradesh with SM Travels. Discover temples, beaches, hill stations and tourist places. Enquire about cab services from Hyderabad.',
    keywords: [
      'Andhra Pradesh tour packages from Hyderabad',
      'Andhra Pradesh tourist places',
      'Andhra Pradesh cab services',
      'Hyderabad to Andhra Pradesh tourist places',
      'Andhra Pradesh sightseeing cab',
      'Andhra Pradesh temple tour',
      'Hyderabad outstation taxi',
      'Andhra Pradesh travel destinations',
    ],
    image: '/images/andhra-pradesh-destinations-cab-hero.webp',
    imageAlt:
      'Long beach on the Andhra Pradesh coast with fishing boats, palm trees and green hills at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Andhra Pradesh', path: '/destinations/andhra-pradesh' },
    ],
    faqs: [
      {
        q: 'What are the popular tourist destinations in Andhra Pradesh?',
        a: 'Travellers often ask about Tirupati and Tirumala, Srikalahasti, Annavaram, Vijayawada, Visakhapatnam, Araku Valley, Srisailam, Rajahmundry and Kurnool. Our team can discuss the route and the time needed for each one.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Tirupati?',
        a: 'You can send an enquiry for a Hyderabad to Tirupati cab. Add your pickup area, your travel date and the number of passengers, and our team will reply with the options.',
      },
      {
        q: 'Can I arrange a cab to Srikalahasti?',
        a: 'Yes. Srikalahasti is one of the destinations listed on this page. Send an enquiry with your date and pickup point to start the discussion.',
      },
      {
        q: 'Can I enquire about a trip to Araku Valley?',
        a: 'Yes. Araku Valley is on this page. Tell our team the places you want to see there, and the plan and the time needed can be discussed.',
      },
      {
        q: 'Do you accept one-way cab enquiries?',
        a: 'Yes. Choose One Way as the journey type in the enquiry form. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I arrange a round-trip journey?',
        a: 'You can enquire about a round trip from Hyderabad. Tell our team the places you want to cover and the time you need, and the arrangement can be discussed.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I book an Andhra Pradesh cab through WhatsApp?',
        a: 'Fill the enquiry form on this page, or send a WhatsApp message to +91 80082 38450. The form opens WhatsApp with your details filled in.',
      },
      {
        q: 'Does submitting an enquiry confirm my booking?',
        a: 'No. Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you.',
      },
    ],
  },
  '/hyderabad-to-vijayawada-cab': {
    title: 'Hyderabad to Vijayawada Cab | One Way & Round Trip',
    description:
      'Looking for a Hyderabad to Vijayawada cab? Enquire about one-way and round-trip taxi services with SM Travels for comfortable outstation travel.',
    keywords: [
      'Hyderabad to Vijayawada Cab Service',
      'Hyderabad to Vijayawada cab',
      'Hyderabad to Vijayawada taxi',
      'Hyderabad to Vijayawada car rental',
      'Hyderabad to Vijayawada one way cab',
      'Hyderabad to Vijayawada round trip cab',
      'Hyderabad to Vijayawada outstation cab',
      'Vijayawada taxi booking from Hyderabad',
      'Hyderabad to Vijayawada family trip',
      'Hyderabad to Kanaka Durga Temple cab',
      'Hyderabad to Vijayawada airport cab',
    ],
    image: '/images/vijayawada-cab-hero-prakasam-barrage.webp',
    imageAlt: 'Prakasam Barrage across the Krishna River at Vijayawada at sunset',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Vijayawada', path: '/hyderabad-to-vijayawada-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Vijayawada?',
        a: 'Submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Vijayawada?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available from Hyderabad to Vijayawada?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I visit Kanaka Durga Temple using this cab service?',
        a: 'You can discuss including Kanaka Durga Temple in your travel itinerary. Temple arrangements and darshan should be checked independently.',
      },
      {
        q: 'Can I include Undavalli Caves and Bhavani Island in my trip?',
        a: 'You can discuss adding these attractions to your itinerary. Confirm route planning, access and applicable charges with the team.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I book a cab for business travel?',
        a: 'You can share your business travel requirements and enquire about suitable outstation cab options.',
      },
      {
        q: 'Can families travel to Vijayawada?',
        a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-medaram-cab': {
    title: 'Hyderabad to Medaram Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Medaram cab journey with SM Travels. Enquire about private taxis to the Sammakka Saralamma shrine in Medaram, Telangana.',
    keywords: [
      'Hyderabad to Medaram Cab',
      'Hyderabad to Medaram taxi',
      'Hyderabad to Medaram cab booking',
      'Sammakka Saralamma Temple cab',
      'Medaram Jatara travel from Hyderabad',
      'Hyderabad to Medaram one way cab',
      'Hyderabad to Medaram round trip taxi',
      'Medaram pilgrimage cab service',
    ],
    image: '/images/medaram-cab-hero-jatara-shrine-ground.webp',
    imageAlt: 'Open-air pilgrimage shrine ground under forest trees at Medaram in Telangana',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Medaram', path: '/hyderabad-to-medaram-cab' },
    ],
    faqs: [
      {
        q: 'Where is Medaram located?',
        a: 'Medaram is a small village in Mulugu district, Telangana, in a forest region to the north-east of Warangal. The Sammakka Saralamma shrine stands in the village, and the Jatara grounds are around the shrine.',
      },
      {
        q: 'How can I book a cab from Hyderabad to Medaram?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Medaram?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Medaram. Add your return date, and our team will discuss the arrangement and the time needed at the shrine.',
      },
      {
        q: 'What is Sammakka Saralamma Jatara?',
        a: 'It is a large tribal religious gathering held at Medaram in honour of Sammakka and Saralamma, a mother and daughter revered as goddesses. Devotees from Telangana, Andhra Pradesh and other states attend the event. The Jatara is held periodically, not as a daily or annual festival.',
      },
      {
        q: 'Can I travel to Medaram outside the Jatara period?',
        a: 'Yes. The shrine can be visited on ordinary days, and those days are usually quieter. Shrine timings and local access can change, so please check the current position before you travel.',
      },
      {
        q: 'Are travel arrangements different during Jatara?',
        a: 'Yes. Crowd levels, traffic restrictions, parking arrangements and vehicle access change significantly during Jatara periods. The district administration manages these arrangements, and they can change at short notice. Please check the current official announcements and confirm the pickup and drop points with our team before you travel.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-vemulawada-cab': {
    title: 'Hyderabad to Vemulawada Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Vemulawada cab journey with SM Travels. Enquire about a private taxi for visiting the famous Sri Raja Rajeshwara Swamy Temple.',
    keywords: [
      'Hyderabad to Vemulawada Cab',
      'Hyderabad to Vemulawada taxi',
      'Hyderabad to Vemulawada cab booking',
      'Vemulawada temple trip from Hyderabad',
      'Hyderabad to Raja Rajeshwara Temple cab',
      'Hyderabad to Vemulawada one way cab',
      'Hyderabad to Vemulawada round trip taxi',
      'Vemulawada pilgrimage cab service',
    ],
    image: '/images/vemulawada-cab-hero-raja-rajeshwara-temple.webp',
    imageAlt:
      'Carved temple tower of the Sri Raja Rajeshwara Swamy Temple at Vemulawada beside the temple tank',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Vemulawada', path: '/hyderabad-to-vemulawada-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Vemulawada?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Vemulawada?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip taxi?',
        a: 'You can enquire about a round trip between Hyderabad and Vemulawada. Add your return date, and our team will discuss the arrangement and the time needed for the temple visit.',
      },
      {
        q: 'Where is Sri Raja Rajeshwara Swamy Temple located?',
        a: 'The Sri Raja Rajeshwara Swamy Temple is in Vemulawada, a temple town in Rajanna Sircilla district, Telangana. The temple stands in the middle of the town, beside the Dharmagundam temple tank.',
      },
      {
        q: 'What are the main attractions in Vemulawada?',
        a: 'The Sri Raja Rajeshwara Swamy Temple is the main attraction. The Bheemeshwara Swamy Temple and the Dharmagundam temple tank are in the town, and the Kondagattu Anjaneya Swamy Temple is a nearby shrine that needs separate travel.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-mantralayam-cab': {
    title: 'Hyderabad to Mantralayam Cab | One Way & Round Trip',
    description:
      'Looking for a Hyderabad to Mantralayam cab? Enquire about one-way and round-trip taxi services with SM Travels for your Mantralayam pilgrimage.',
    keywords: [
      'Hyderabad to Mantralayam Cab Service',
      'Hyderabad to Mantralayam cab',
      'Hyderabad to Mantralayam taxi',
      'Hyderabad to Mantralayam car rental',
      'Hyderabad to Mantralayam one way cab',
      'Hyderabad to Mantralayam round trip cab',
      'Mantralayam temple cab service',
      'Hyderabad to Raghavendra Swamy Mutt cab',
      'Hyderabad to Mantralayam pilgrimage tour',
      'Hyderabad to Mantralayam family trip',
    ],
    image: '/images/mantralayam-cab-hero-tungabhadra-mutt.webp',
    imageAlt:
      'Mutt and temple buildings beside the Tungabhadra river at Mantralayam',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Mantralayam', path: '/hyderabad-to-mantralayam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Mantralayam?',
        a: 'You can submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'What is Mantralayam famous for?',
        a: 'Mantralayam is famous for Sri Raghavendra Swamy Mutt, an important pilgrimage centre associated with Sri Raghavendra Swamy.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Mantralayam?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Mantralayam?',
        a: 'You can enquire about round-trip arrangements by sharing your travel and return dates.',
      },
      {
        q: 'Can I travel to Mantralayam with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories for family travel based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I visit Panchamukhi Anjaneya Temple during my trip?',
        a: 'You can discuss adding the temple to your itinerary. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Are seva and darshan bookings included in cab services?',
        a: 'Seva, darshan and temple arrangements are separate from the cab enquiry. Check the mutt official channels for current information.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-annavaram-cab': {
    title: 'Hyderabad to Annavaram Cab | One Way & Round Trip',
    description:
      'Looking for a Hyderabad to Annavaram cab? Enquire about one-way and round-trip taxi services with SM Travels for your Annavaram temple pilgrimage.',
    keywords: [
      'Hyderabad to Annavaram Cab Service',
      'Hyderabad to Annavaram cab',
      'Hyderabad to Annavaram taxi',
      'Hyderabad to Annavaram car rental',
      'Hyderabad to Annavaram one way cab',
      'Hyderabad to Annavaram round trip cab',
      'Annavaram temple cab service',
      'Hyderabad to Satyanarayana Swamy Temple cab',
      'Hyderabad to Annavaram pilgrimage tour',
      'Hyderabad to Annavaram family trip',
    ],
    image: '/images/annavaram-cab-hero-template-hill.webp',
    imageAlt:
      'Hill temple with a tall white gopuram above steps and palm trees at Annavaram',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Annavaram', path: '/hyderabad-to-annavaram-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Annavaram?',
        a: 'You can submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'What is Annavaram famous for?',
        a: 'Annavaram is famous for Sri Veera Venkata Satyanarayana Swamy Temple, located on Ratnagiri Hill.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Annavaram?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Annavaram?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I travel to Annavaram with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories for family travel based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I include Pithapuram in my Annavaram trip?',
        a: 'You can discuss adding Pithapuram to your itinerary. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Are Satyanarayana Vratam arrangements included in cab booking?',
        a: 'Ritual bookings and temple arrangements are separate from the cab service. Please check directly with the temple authorities.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-bhadrachalam-cab': {
    title: 'Hyderabad to Bhadrachalam Cab Service | SM Travels',
    description:
      'Plan your Hyderabad to Bhadrachalam cab journey with SM Travels. Enquire about private taxis for Sri Sita Ramachandra Swamy Temple and Bhadrachalam.',
    keywords: [
      'Hyderabad to Bhadrachalam Cab',
      'Hyderabad to Bhadrachalam taxi',
      'Hyderabad to Bhadrachalam cab booking',
      'Bhadrachalam temple tour from Hyderabad',
      'Hyderabad to Sri Sita Ramachandra Swamy Temple cab',
      'Hyderabad to Bhadrachalam one way cab',
      'Hyderabad to Bhadrachalam round trip taxi',
      'Bhadrachalam pilgrimage cab service',
    ],
    image: '/images/bhadrachalam-temple-destination.webp',
    imageAlt: 'Sri Sita Ramachandra Swamy Temple beside the Godavari river at Bhadrachalam',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Bhadrachalam', path: '/hyderabad-to-bhadrachalam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Bhadrachalam?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way taxi to Bhadrachalam?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Bhadrachalam. Add your return date, and our team will discuss the arrangement and the time needed for the temple visit.',
      },
      {
        q: 'Can I select my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'What are the main attractions in Bhadrachalam?',
        a: 'The Sri Sita Ramachandra Swamy Temple is the principal attraction, and the Godavari river flows beside the town. Parnasala is a nearby excursion associated with the Ramayana tradition. Add the places you want to visit in the sightseeing field, and our team will discuss the plan.',
      },
      {
        q: 'Can I include Parnasala in my travel plan?',
        a: 'You can ask our team to add Parnasala to your Bhadrachalam trip. It is a separate excursion outside the town, so the route and the time needed are discussed during the enquiry. Please check the current visiting arrangements before you depend on the stop.',
      },
      {
        q: 'How can I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-basara-cab': {
    title: 'Hyderabad to Basara Cab Service | SM Travels',
    description:
      'Book a Hyderabad to Basara cab with SM Travels for a convenient journey to Gnana Saraswati Temple. Send your travel enquiry through WhatsApp.',
    keywords: [
      'Hyderabad to Basara Cab',
      'Hyderabad to Basara taxi',
      'Hyderabad to Basara cab booking',
      'Basara Saraswati Temple trip',
      'Hyderabad to Gnana Saraswati Temple cab',
      'Basara temple tour from Hyderabad',
      'Hyderabad to Basara one way cab',
      'Hyderabad to Basara round trip taxi',
    ],
    image: '/images/basara-cab-hero-godavari-temple.webp',
    imageAlt: 'Gnana Saraswati Temple at Basara near the Godavari river in Telangana',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Basara', path: '/hyderabad-to-basara-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Basara?',
        a: 'Fill the enquiry form on this page or send a WhatsApp message. Add your pickup area, your travel date, the passenger count and the vehicle category you prefer. Our team replies with the available options.',
      },
      {
        q: 'Can I book a one-way cab to Basara?',
        a: 'Yes. Choose One Way as the journey type. Our team will discuss the fare and the availability for your date with you.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'You can enquire about a round trip between Hyderabad and Basara. Add your return date, and our team will discuss the arrangement and the time needed for the temple visit.',
      },
      {
        q: 'Can I choose my pickup location in Hyderabad?',
        a: 'Yes. Give your preferred area, address or landmark in the form. Pickup arrangements are subject to confirmation by our team before the journey.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can ask about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'Can families plan a Basara temple visit?',
        a: 'Yes. Families with children and elders can share their plan in the form. Add the passenger count and any extra requirements, and our team will discuss a suitable vehicle category.',
      },
      {
        q: 'How can I enquire about Aksharabhyasam?',
        a: 'Aksharabhyasam and other temple ceremonies are handled by the temple authorities and the priests. Please contact the temple for the ceremony, its schedule and any related arrangements. Our team can arrange the cab travel only.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-yadagirigutta-cab': {
    title: 'Hyderabad to Yadagirigutta Cab | One Way & Round Trip',
    description:
      'Book a cab from Hyderabad to Yadagirigutta with SM Travels. Enquire about one-way and round-trip taxi options for your Yadadri temple visit.',
    keywords: [
      'Hyderabad to Yadagirigutta Cab Service',
      'Hyderabad to Yadagirigutta cab',
      'Hyderabad to Yadadri cab service',
      'Hyderabad to Yadagirigutta taxi',
      'Hyderabad to Yadadri temple taxi',
      'Hyderabad to Yadagirigutta one way cab',
      'Hyderabad to Yadagirigutta round trip cab',
      'Hyderabad to Yadagirigutta car rental',
      'Yadadri temple cab booking',
      'Hyderabad to Yadadri pilgrimage tour',
    ],
    image: '/images/yadagirigutta-cab-hero-yadadri-temple.webp',
    imageAlt:
      'Yadadri hill temple complex above steps and palms near Yadagirigutta at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Yadagirigutta', path: '/hyderabad-to-yadagirigutta-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Yadagirigutta?',
        a: 'You can submit your journey details through the enquiry form or contact SM Travels on WhatsApp to discuss cab options.',
      },
      {
        q: 'Is Yadagirigutta also called Yadadri?',
        a: 'Yes. Yadadri is the commonly used name for Yadagirigutta, which is known for the Sri Lakshmi Narasimha Swamy Temple.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Yadagirigutta?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cab options available?',
        a: 'You can enquire about round-trip arrangements by sharing your travel and return dates.',
      },
      {
        q: 'Can I travel to Yadadri with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories based on your family size and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I visit Surendrapuri or Bhongir Fort during the trip?',
        a: 'You can discuss adding these destinations to your itinerary. The route, schedule and additional charges should be confirmed with the team.',
      },
      {
        q: 'Are temple darshan tickets included in the cab booking?',
        a: 'Temple darshan tickets and entry arrangements are separate from the cab enquiry. Check the temple official channels for current information.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup point, journey type, passenger count and preferred vehicle. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-srikalahasti-cab': {
    title: 'Hyderabad to Srikalahasti Cab | One Way & Round Trip',
    description:
      'Looking for a Hyderabad to Srikalahasti cab? Enquire about one-way and round-trip taxi services with SM Travels. Contact us for your temple trip.',
    keywords: [
      'Hyderabad to Srikalahasti Cab Service',
      'Hyderabad to Srikalahasti cab',
      'Hyderabad to Srikalahasti taxi',
      'Hyderabad to Srikalahasti car rental',
      'Hyderabad to Srikalahasti one way cab',
      'Hyderabad to Srikalahasti round trip cab',
      'Srikalahasti temple cab service',
      'Hyderabad to Srikalahasti car booking',
      'Hyderabad to Srikalahasti pilgrimage tour',
      'Srikalahasti taxi booking from Hyderabad',
    ],
    image: '/images/srikalahasti-cab-hero-temple-gopuram.webp',
    imageAlt:
      'Srikalahasti temple gopuram above palm trees and low hills at golden sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Srikalahasti', path: '/hyderabad-to-srikalahasti-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Srikalahasti?',
        a: 'You can submit your travel details through the enquiry form or contact SM Travels on WhatsApp to discuss your cab requirements.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Srikalahasti?',
        a: 'You can enquire about one-way travel arrangements. Confirm the availability and applicable fare with the team.',
      },
      {
        q: 'Are round-trip cabs available for Srikalahasti?',
        a: 'You can enquire about round-trip options by sharing your planned travel date and return date.',
      },
      {
        q: 'Can I book a family cab for Srikalahasti Temple?',
        a: 'Yes, you can enquire about suitable vehicle categories for your family based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability.',
      },
      {
        q: 'Can I visit Tirupati along with Srikalahasti?',
        a: 'You can discuss combining both destinations in your travel itinerary. The route, schedule and applicable charges should be confirmed with the team.',
      },
      {
        q: 'Are temple darshan tickets included in the cab booking?',
        a: 'Temple entry and darshan arrangements are separate from the cab enquiry. Please check with the relevant temple authorities for ticket and entry information.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements.',
      },
      {
        q: 'Can I contact SM Travels through WhatsApp?',
        a: 'Yes. Use the WhatsApp button on this page to send your enquiry directly to the team, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-tirupati-cab': {
    title: 'Hyderabad to Tirupati Cab | One Way & Round Trip',
    description:
      'Book a cab from Hyderabad to Tirupati with SM Travels. Enquire about one-way, round-trip and family travel options. Contact us on WhatsApp.',
    keywords: [
      'Hyderabad to Tirupati Cab Service',
      'Hyderabad to Tirupati cab',
      'Hyderabad to Tirupati taxi',
      'Hyderabad to Tirupati car rental',
      'Hyderabad to Tirumala cab service',
      'Hyderabad to Tirupati one way cab',
      'Hyderabad to Tirupati round trip cab',
      'Hyderabad to Tirupati car booking',
      'Hyderabad to Tirupati family trip cab',
      'Hyderabad to Tirupati pilgrimage tour',
    ],
    image: '/images/tirupati-cab-hero-tirumala-hills.webp',
    imageAlt:
      'Green Tirumala hills with a winding road and a temple gopuram near Tirupati at sunrise',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Tirupati', path: '/hyderabad-to-tirupati-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Tirupati?',
        a: 'You can send your travel details through the enquiry form or WhatsApp. The team can discuss vehicle options, availability and pricing with you.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Tirupati?',
        a: 'You can enquire about one-way travel options. Confirm availability and the applicable charges with the team before you travel.',
      },
      {
        q: 'Are round-trip cabs available for Tirupati?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date with our team.',
      },
      {
        q: 'Can I book a cab for my family pilgrimage to Tirupati?',
        a: 'Yes, you can enquire about suitable vehicle categories for family travel based on your group size and luggage requirements.',
      },
      {
        q: 'Can we visit Tirumala after reaching Tirupati?',
        a: 'You can plan a Tirumala visit as part of your itinerary. Temple entry, darshan tickets and related arrangements should be checked separately with the temple authorities.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories, subject to availability for your travel dates.',
      },
      {
        q: 'Can I include Srikalahasti in my Tirupati trip?',
        a: 'You can discuss adding Srikalahasti to your itinerary. The route, schedule and additional charges should be confirmed before booking.',
      },
      {
        q: 'How can I get the cab fare?',
        a: 'Share your journey date, pickup point, destination, trip type and preferred vehicle. The team can provide a quote after checking the details.',
      },
      {
        q: 'Can I book through WhatsApp?',
        a: 'Yes. Use the WhatsApp booking button to send your trip enquiry directly to SM Travels, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-araku-cab': {
    title: 'Hyderabad to Araku Valley Cab | Round Trip & Travel',
    description:
      'Plan your Hyderabad to Araku Valley trip with SM Travels. Enquire about one-way and round-trip cabs for family holidays and sightseeing.',
    keywords: [
      'Hyderabad to Araku Valley Cab Service',
      'Hyderabad to Araku Valley Taxi',
      'Hyderabad to Araku Cab Booking',
      'Hyderabad to Araku Valley One Way Cab',
      'Hyderabad to Araku Round Trip Taxi',
      'Araku Valley Tour Package from Hyderabad',
      'Hyderabad to Araku Valley Car Rental',
      'Hyderabad to Araku Family Trip',
      'Araku Valley Holiday Packages',
      'Hyderabad to Araku Tempo Traveller',
    ],
    image: '/images/araku-cab-hero-coffee-hills.webp',
    imageAlt:
      'Green coffee plantation hills and a valley road near Araku Valley in the Eastern Ghats',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Araku Valley', path: '/hyderabad-to-araku-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Araku Valley?',
        a: 'Send your pickup location in Hyderabad, travel dates, traveller count and preferred vehicle through WhatsApp. Our team will discuss availability and the fare with you before you confirm.',
      },
      {
        q: 'Can I enquire about a one-way cab to Araku Valley?',
        a: 'Yes. Share your pickup point, travel date and drop location in Araku Valley to enquire about a one-way journey.',
      },
      {
        q: 'Can I book a round-trip cab from Hyderabad?',
        a: 'Yes. Share your travel date and return date. Our team will discuss the round-trip arrangement and the fare with you.',
      },
      {
        q: 'Can I plan a family holiday to Araku Valley?',
        a: 'Yes. Share your traveller count, luggage needs and the places you want to visit so the team can discuss a suitable vehicle category.',
      },
      {
        q: 'Can I include Borra Caves in my Araku trip?',
        a: 'You can list Borra Caves as a stop in your enquiry. Entry, timings and access are managed by the site authorities, and our team will discuss the route with you.',
      },
      {
        q: 'Can I visit Katiki Waterfalls during my journey?',
        a: 'You can include Katiki Waterfalls in your plan. The approach includes a walk over uneven ground, and access depends on the local conditions.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your travel dates is confirmed by our team.',
      },
      {
        q: 'Can I plan a multi-day Araku Valley trip?',
        a: 'Yes. You can enquire about a multi-day journey. Share your dates, the places you want to cover and your stay plan to discuss the arrangement.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Send your pickup location, travel dates, trip type and preferred vehicle through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'You can message us on WhatsApp or call +91 80082 38450. Our team will help you with your Hyderabad to Araku Valley travel enquiry.',
      },
    ],
  },
  '/hyderabad-to-srisailam-cab': {
    title: 'Hyderabad to Srisailam Cab | One Way & Round Trip',
    description:
      'Book a cab from Hyderabad to Srisailam with SM Travels. Enquire about one-way and round-trip taxis for family and pilgrimage journeys.',
    keywords: [
      'Hyderabad to Srisailam Cab Service',
      'Hyderabad to Srisailam Taxi',
      'Hyderabad to Srisailam Cab Booking',
      'Hyderabad to Srisailam One Way Cab',
      'Hyderabad to Srisailam Round Trip Taxi',
      'Srisailam Tour Package from Hyderabad',
      'Hyderabad to Srisailam Car Rental',
      'Srisailam Temple Trip from Hyderabad',
      'Hyderabad to Srisailam Family Trip',
      'Srisailam Cab Booking',
    ],
    image: '/images/srisailam-hero-krishna-river-temple.webp',
    imageAlt:
      'Temple tower above the wooded hills and the Krishna river near Srisailam at golden hour',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Srisailam', path: '/hyderabad-to-srisailam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Srisailam?',
        a: 'Send your pickup location in Hyderabad, travel date, passenger count and preferred vehicle through WhatsApp. Our team will discuss availability and the fare with you before you confirm.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Srisailam?',
        a: 'Yes. You can enquire about a one-way journey by sharing your pickup point, travel date and drop location in Srisailam.',
      },
      {
        q: 'Can I enquire about a round-trip cab?',
        a: 'Yes. Share your travel date and return date. Our team will discuss the round-trip arrangement and the fare with you.',
      },
      {
        q: 'Can I visit Mallikarjuna Swamy Temple by cab?',
        a: 'Our team accepts transportation enquiries for a Srisailam temple visit. Darshan timings, tickets and queue arrangements are handled by the temple authorities.',
      },
      {
        q: 'Can I include Pathala Ganga in my Srisailam trip?',
        a: 'You can share the places you want to visit, including Pathala Ganga, while sending your enquiry. Our team will discuss the route and timings with you. Access and local arrangements depend on the site authorities.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller and Bus categories. Availability for your travel date is confirmed by our team.',
      },
      {
        q: 'Can families and groups enquire about Srisailam trips?',
        a: 'Yes. Share your passenger count and luggage requirements so the team can discuss a suitable vehicle category for your family or group.',
      },
      {
        q: 'Can I plan a multi-day Srisailam journey?',
        a: 'You can enquire about a multi-day journey. Share your travel dates, the places you want to cover and your stay plan to discuss the arrangement.',
      },
      {
        q: 'How can I get the Hyderabad to Srisailam cab fare?',
        a: 'Send your pickup location, travel date, trip type and preferred vehicle through WhatsApp to enquire about the applicable fare.',
      },
      {
        q: 'How do I contact SM Travels?',
        a: 'You can message us on WhatsApp or call +91 80082 38450. Our team will help you with your Hyderabad to Srisailam travel enquiry.',
      },
    ],
  },
}

for (const area of corporateAreas) {
  pages[area.path] = {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    image: area.image,
    imageAlt: area.imageAlt,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Corporate Cab Services', path: '/corporate-cab-services-hyderabad' },
      { name: area.name, path: area.path },
    ],
    faqs: area.faqs,
  }
}

for (const area of airportAreas) {
  pages[area.path] = {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    image: area.image,
    imageAlt: area.imageAlt,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Airport Cabs', path: '/airport-cab-services-hyderabad' },
      { name: area.name, path: area.path },
    ],
    faqs: area.faqs,
  }
}

for (const area of localCabAreas) {
  pages[area.path] = {
    title: area.title,
    description: area.description,
    keywords: area.keywords,
    image: area.image,
    imageAlt: area.imageAlt,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Local Cab Services', path: '/local-cab-services-hyderabad' },
      { name: area.name, path: area.path },
    ],
    faqs: area.faqs,
  }
}

for (const vehicle of vehiclePages) {
  pages[`/${vehicle.slug}`] = {
    title: vehicle.title,
    description: vehicle.description,
    keywords: vehicle.keywords,
    image: vehicle.image,
    imageAlt: vehicle.imageAlt,
    service: vehicle.service,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: vehicle.name, path: `/${vehicle.slug}` },
    ],
    faqs: vehicle.faqs,
  }
}

for (const page of vehicleLocationPages) {
  pages[page.path] = {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    image: page.image,
    imageAlt: page.imageAlt,
    service: page.service,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: page.parentName, path: page.parentPath },
      { name: page.locality, path: page.path },
    ],
    faqs: page.faqs,
  }
}

pages['/blogs'] = {
  title: 'Hyderabad Cab Services & Travel Guides | SM Travels Blog',
  description:
    'Explore travel guides, cab booking tips, pilgrimage travel information and destination guides from SM Travels. Plan your journey from Hyderabad to popular destinations.',
  keywords: [
    'Hyderabad travel blog',
    'Hyderabad cab services',
    'Best cab service in Hyderabad',
    'Hyderabad airport taxi service',
    'Outstation cab service Hyderabad',
    'Hyderabad travel guide',
    'Hyderabad to Srisailam cab',
  ],
  image: blogPosts[0].featuredImage,
  imageAlt: blogPosts[0].imageAlt,
  breadcrumb: [
    { name: 'Home', path: '/' },
    { name: 'Blogs', path: '/blogs' },
  ],
}

for (const post of blogPosts) {
  pages[`/blogs/${post.slug}`] = {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    image: post.featuredImage,
    imageAlt: post.imageAlt,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blogs', path: '/blogs' },
      { name: post.title, path: `/blogs/${post.slug}` },
    ],
    faqs: post.faqs,
    article: {
      headline: post.title,
      description: post.seoDescription,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: post.author,
      section: post.category,
    },
  }
}

// The 404 page is not indexed and is not in the sitemap.
pages['/404'] = {
  title: 'Page Not Found | SM Travels',
  description:
    'This address is not part of the SM Travels website. Use the links to reach cab services, destinations or the contact page.',
  keywords: ['SM Travels'],
  image: '/images/sm-travels-hyderabad-outstation-cab.webp',
  imageAlt: 'White SUV cab on a highway through green hills at sunrise',
  noindex: true,
}

export const seoForPath = (path) => pages[path] || pages['/']

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export function buildSeo(path = '/') {
  const page = seoForPath(path)
  const url = `${company.baseUrl}${path}`
  const image = `${company.baseUrl}${page.image}`

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${company.baseUrl}/#organization`,
    name: company.name,
    url: `${company.baseUrl}/`,
    logo: `${company.baseUrl}/favicon.svg`,
    description:
      'SM Travels helps travellers enquire about outstation cabs, pilgrimage journeys, local sightseeing and tour travel from Hyderabad across Telangana, Andhra Pradesh and South India.',
    telephone: '+918008238450',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+918008238450',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'te', 'hi'],
      },
    ],
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${company.baseUrl}/#website`,
    url: `${company.baseUrl}/`,
    name: company.name,
    description: page.description,
    inLanguage: 'en-IN',
    publisher: { '@id': `${company.baseUrl}/#organization` },
  }

  // The business itself, so search engines can read the type, phone and area.
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://schema.org/TaxiService',
    '@id': `${company.baseUrl}/#localbusiness`,
    name: company.name,
    url: `${company.baseUrl}/`,
    image: `${company.baseUrl}/images/sm-travels-hyderabad-outstation-cab.webp`,
    logo: `${company.baseUrl}/favicon.svg`,
    telephone: '+918008238450',
    description:
      'Cab and tour enquiry service that plans local rides, airport transfers, outstation trips, pilgrimage journeys and holiday travel from Hyderabad.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    areaServed: [
      { '@type': 'City', name: 'Hyderabad' },
      { '@type': 'State', name: 'Telangana' },
      { '@type': 'State', name: 'Andhra Pradesh' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'State', name: 'Tamil Nadu' },
      { '@type': 'State', name: 'Kerala' },
    ],
    parentOrganization: { '@id': `${company.baseUrl}/#organization` },
  }

  const faqPage = page.faqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: page.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }
    : null

  // A service page names its own service, with the same phone number as WhatsApp.
  const serviceNode =
    page.service || page.services
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: page.service?.name || 'Cab and Travel Services in Hyderabad',
          serviceType: page.service?.type || 'Cab booking and travel enquiry services',
          description: page.service?.description || page.description,
          url,
          // Point at the one LocalBusiness node in the head. Do not repeat it here.
          provider: { '@id': `${company.baseUrl}/#localbusiness` },
          areaServed: [
            { '@type': 'City', name: 'Hyderabad' },
            { '@type': 'State', name: 'Telangana' },
            { '@type': 'State', name: 'Andhra Pradesh' },
            { '@type': 'Place', name: 'South India' },
          ],
          ...(page.services
            ? {
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'SM Travels Services',
                  itemListElement: page.services.map((item) => ({
                    '@type': 'Offer',
                    itemOffered: {
                      '@type': 'Service',
                      name: item.name,
                      description: item.description,
                      provider: { '@id': `${company.baseUrl}/#organization` },
                    },
                  })),
                },
              }
            : {}),
        }
      : null

  const articleNode = page.article
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: page.article.headline,
        description: page.article.description,
        image: [image],
        datePublished: page.article.datePublished,
        dateModified: page.article.dateModified,
        author: {
          '@type': 'Organization',
          name: page.article.author,
          url: `${company.baseUrl}/`,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${company.baseUrl}/#organization`,
          name: company.name,
          url: `${company.baseUrl}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${company.baseUrl}/favicon.svg`,
          },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        articleSection: page.article.section,
        keywords: page.keywords.join(', '),
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${company.baseUrl}/#website` },
      }
    : null

  const tags = [
    `<title>${escapeAttr(page.title)}</title>`,
    `<meta name="description" content="${escapeAttr(page.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(page.keywords.join(', '))}" />`,
    `<meta name="robots" content="${
      page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
    }" />`,
    ...(page.noindex ? [] : [`<link rel="canonical" href="${escapeAttr(url)}" />`]),
    `<meta property="og:type" content="${page.article ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${escapeAttr(company.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(page.imageAlt)}" />`,
    ...(page.article
      ? [
          `<meta property="article:published_time" content="${escapeAttr(page.article.datePublished)}" />`,
          `<meta property="article:modified_time" content="${escapeAttr(page.article.dateModified)}" />`,
          `<meta property="article:author" content="${escapeAttr(page.article.author)}" />`,
          `<meta property="article:section" content="${escapeAttr(page.article.section)}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    `<meta name="theme-color" content="#02225A" />`,
    `<meta name="google-site-verification" content="byNI7a57p2fbIiImRdHafKn53AdKmNyTE4dhLnSO4Vg" />`,
    `<script type="application/ld+json">${JSON.stringify(organization)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(localBusiness)}</script>`,
    `<script type="application/ld+json">${JSON.stringify(website)}</script>`,
    ...(page.faqs
      ? [`<script type="application/ld+json">${JSON.stringify(faqPage)}</script>`]
      : []),
    ...(page.breadcrumb
      ? [
          `<script type="application/ld+json">${JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            itemListElement: page.breadcrumb.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: crumb.name,
              item: `${company.baseUrl}${crumb.path}`,
            })),
          })}</script>`,
        ]
      : []),
    ...(serviceNode
      ? [`<script type="application/ld+json">${JSON.stringify(serviceNode)}</script>`]
      : []),
    ...(articleNode
      ? [`<script type="application/ld+json">${JSON.stringify(articleNode)}</script>`]
      : []),
    ...(page.aboutPage
      ? [
          `<script type="application/ld+json">${JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            '@id': `${url}#about`,
            url,
            name: page.title,
            description: page.description,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${company.baseUrl}/#website` },
            about: { '@id': `${company.baseUrl}/#organization` },
            primaryImageOfPage: { '@type': 'ImageObject', url: image },
            breadcrumb: { '@id': `${url}#breadcrumb` },
          })}</script>`,
        ]
      : []),
  ]

  return tags.join('\n    ')
}
