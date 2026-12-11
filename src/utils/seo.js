import { company } from '../config/company.js'
import { corporateAreas } from '../data/corporateAreas.js'
import { localCabAreas } from '../data/localCabAreas.js'
import { airportAreas } from '../data/airportAreas.js'

export const pages = {
  '/': {
    title: 'SM Cabs and Tours | Outstation Cabs & Tour Packages from Hyderabad',
    description:
      'Book outstation cabs from Hyderabad with SM Cabs and Tours. Explore Tirupati, Srisailam, Araku, Vijayawada and South India with convenient cab booking.',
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
    image: '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp',
    imageAlt: 'White SUV cab on a highway through green hills at sunrise',
    faqs: [
      {
        q: 'Does SM Cabs and Tours provide outstation cab services from Hyderabad?',
        a: 'SM Cabs and Tours accepts enquiries for outstation journeys from Hyderabad to popular destinations across Telangana, Andhra Pradesh and other parts of South India. Contact us through WhatsApp to discuss your travel requirements.',
      },
      {
        q: 'Can I book a cab from Hyderabad to Tirupati?',
        a: 'You can enquire about a cab journey from Hyderabad to Tirupati and Tirumala. Share your travel date, pickup location, passenger count and trip type through WhatsApp.',
      },
      {
        q: 'Do you provide Hyderabad to Srisailam cab services?',
        a: 'You can contact SM Cabs and Tours to enquire about travel arrangements from Hyderabad to Srisailam, including your preferred travel schedule.',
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
        a: 'You can specify Hatchback, Sedan, SUV, Innova or Tempo Traveller as your preferred vehicle category. Availability will need to be confirmed.',
      },
      {
        q: 'How can I book a cab with SM Cabs and Tours?',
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
    title: 'About SM Cabs & Tours | Travel & Cab Services in Hyderabad',
    description:
      'Discover SM Cabs & Tours, offering local cab enquiries, outstation trips, airport transfers, pilgrimage tours and holiday travel services from Hyderabad.',
    keywords: [
      'SM Cabs & Tours',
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
    title: 'Cab Services in Hyderabad | Local, Airport & Outstation Cabs – SM Cabs & Tours',
    description:
      'Looking for cab services in Hyderabad? Enquire about local cabs, airport transfers, outstation trips, pilgrimage tours and holiday travel with SM Cabs & Tours.',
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
        q: 'How can I book a cab with SM Cabs & Tours?',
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
        a: 'You can specify Hatchback, Sedan, SUV, Innova or Tempo Traveller as your preferred vehicle category, subject to availability.',
      },
      {
        q: 'How can I check the fare?',
        a: 'Share your journey details through WhatsApp to discuss the estimated fare.',
      },
    ],
  },
  '/destinations': {
    title: 'Tourist Places & Pilgrimage Tours from Hyderabad | SM Cabs & Tours',
    description:
      'Explore popular tourist destinations and pilgrimage places from Hyderabad with SM Cabs & Tours. Enquire about comfortable cab services to Tirupati, Srisailam, Araku, Vijayawada and more.',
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
        q: 'How can I book a cab with SM Cabs & Tours?',
        a: 'Send your pickup location, destination, travel date and passenger details through the enquiry form on this page or message us directly on WhatsApp.',
      },
    ],
  },
  '/local-cab-services-hyderabad': {
    title: 'Local Cab Services in Hyderabad | Hourly & Full-Day Rentals – SM Cabs & Tours',
    description:
      'Book local cab services in Hyderabad and surrounding areas with SM Cabs & Tours. Enquire about point-to-point rides, hourly rentals, full-day cabs and corporate travel.',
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
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Local Cab Services', path: '/local-cab-services-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide local cab services in Hyderabad?',
        a: 'SM Cabs & Tours accepts enquiries for local cab transportation across Hyderabad and surrounding areas.',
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
        a: 'You can contact SM Cabs & Tours to discuss corporate and business transportation requirements.',
      },
      {
        q: 'Which vehicle options are available?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability is subject to confirmation.',
      },
      {
        q: 'Do you provide cab services outside Hyderabad?',
        a: 'SM Cabs & Tours accepts enquiries for Hyderabad and surrounding areas. Share your locations to confirm service coverage.',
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
  '/outstation-cabs-hyderabad': {
    title: 'Outstation Cabs from Hyderabad | One Way & Round Trip Taxi – SM Cabs & Tours',
    description:
      'Book outstation cabs from Hyderabad with SM Cabs & Tours. Enquire about one-way trips, round-trip journeys, family travel and comfortable outstation transportation.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller options, subject to availability.',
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
        a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/airport-cab-services-hyderabad': {
    title: 'Airport Cab Services in Hyderabad | Airport Pickup & Drop – SM Cabs & Tours',
    description:
      'Looking for airport cab services in Hyderabad? Enquire about airport pickup and drop, city transfers and convenient taxi bookings with SM Cabs & Tours.',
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
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Airport Cabs', path: '/airport-cab-services-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide airport cab services in Hyderabad?',
        a: 'SM Cabs & Tours accepts enquiries for airport pickup and drop transportation between Hyderabad city and Rajiv Gandhi International Airport.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
        a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and applicable fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/pilgrimage-tour-packages-hyderabad': {
    title: 'Pilgrimage Tour Packages from Hyderabad | Temple Tour Cabs – SM Cabs & Tours',
    description:
      'Plan your spiritual journey with SM Cabs & Tours. Enquire about pilgrimage tour cabs from Hyderabad to Tirupati, Srisailam, Yadagirigutta and other famous temples.',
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
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Pilgrimage Tours', path: '/pilgrimage-tour-packages-hyderabad' },
    ],
    faqs: [
      {
        q: 'Do you provide pilgrimage tour cab services from Hyderabad?',
        a: 'SM Cabs & Tours accepts enquiries for pilgrimage travel from Hyderabad to popular temples and spiritual destinations across South India.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
        a: 'Contact SM Cabs & Tours through WhatsApp, discuss availability and fares, and confirm your booking after receiving the details.',
      },
    ],
  },
  '/holiday-packages-from-hyderabad': {
    title: 'Holiday Packages from Hyderabad | Family & Custom Tour Packages – SM Cabs & Tours',
    description:
      'Explore holiday packages from Hyderabad with SM Cabs & Tours. Enquire about family holidays, weekend trips, hill stations, sightseeing tours and customized travel plans.',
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
        a: 'Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability of a specific category must be confirmed with our team.',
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
    ],
  },
  '/corporate-cab-services-hyderabad': {
    title: 'Corporate Cab Services in Hyderabad | Employee Transportation – SM Cabs & Tours',
    description:
      'Looking for corporate cab services in Hyderabad? Enquire with SM Cabs & Tours for employee transportation, office pickup and drop, and business travel cab requirements.',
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
        a: 'SM Cabs & Tours accepts enquiries for employee pickup and drop travel. Share your office location, staff locations and timings so our team can discuss the requirement.',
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
        a: 'Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability for your requirement must be confirmed by our team.',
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
        q: 'How do we book corporate cab services with SM Cabs & Tours?',
        a: 'Send your company details and requirement on WhatsApp. Discuss availability and fares with our team, then confirm the arrangement after receiving the details.',
      },
    ],
  },
  '/contact-us': {
    title: 'Contact SM Cabs & Tours | Cab Booking & Tour Enquiries',
    description:
      'Contact SM Cabs & Tours for local cab bookings, outstation trips, airport transfers, pilgrimage tours, holiday packages and corporate cab services in Hyderabad.',
    keywords: [
      'Contact SM Cabs & Tours',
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
        q: 'How can I contact SM Cabs & Tours?',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability must be confirmed by our team.',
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
    title: 'Hyderabad to Goa Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Planning a Goa trip from Hyderabad? Enquire about one-way and round-trip cab services with SM Cabs & Tours for family holidays, group travel and sightseeing.',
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
        a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Ooty Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Planning an Ooty trip from Hyderabad? Enquire about one-way and round-trip cab services with SM Cabs & Tours for family holidays and hill station sightseeing.',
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
        a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Coorg Cab Service | Outstation Taxi Booking – SM Cabs & Tours',
    description:
      'Book a Hyderabad to Coorg cab with SM Cabs & Tours. Plan a comfortable outstation journey for family holidays, sightseeing and customized Coorg trips.',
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
        q: 'Can I plan Coorg sightseeing with SM Cabs & Tours?',
        a: 'You can discuss sightseeing stops with the team. Entry fees, guided tours, plantation access and other activity charges are not part of the cab service.',
      },
      {
        q: 'Which vehicle categories can I enquire about?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Kodaikanal Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Planning a Kodaikanal trip from Hyderabad? Enquire about comfortable outstation cab options with SM Cabs & Tours for family holidays, sightseeing and customized journeys.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Munnar Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Planning a Munnar holiday from Hyderabad? Enquire about outstation cab options with SM Cabs & Tours for family holidays, tea garden sightseeing and customized trips.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Vijayawada to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Vijayawada to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your date is confirmed by our team.',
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
    title: 'Tirupati to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Tirupati to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip taxi options for family, pilgrimage and business travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your date is confirmed by our team.',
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
    title: 'Warangal to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Warangal to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
    title: 'Srisailam to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Srisailam to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for pilgrimage, family and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your date is confirmed by our team.',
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
    title: 'Mancherial to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Mancherial to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
    title: 'Rajahmundry to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Rajahmundry to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
    title: 'Bangalore to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Bangalore to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
    title: 'Kurnool to Hyderabad Cab Service | Outstation Taxi – SM Cabs & Tours',
    description:
      'Looking for a cab from Kurnool to Hyderabad? Enquire with SM Cabs & Tours for one-way and round-trip outstation taxi options for family, business and personal travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
    title: 'Khammam to Hyderabad Cab Service | SM Cabs & Tours',
    description:
      'Book a cab from Khammam to Hyderabad with SM Cabs & Tours. Enquire about one-way trips, round trips, family travel and convenient pickup options.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
        q: 'How do I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-warangal-cab': {
    title: 'Hyderabad to Warangal Cab Service | Warangal Sightseeing Tour',
    description:
      'Book a cab from Hyderabad to Warangal with SM Cabs & Tours. Enquire about one-way trips, round trips, family travel and Warangal sightseeing.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-rajahmundry-cab': {
    title: 'Hyderabad to Rajahmundry Cab Service | SM Cabs & Tours',
    description:
      'Book a cab from Hyderabad to Rajahmundry with SM Cabs & Tours. Enquire about one-way trips, round trips, family travel and convenient pickup options.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-bangalore-cab': {
    title: 'Hyderabad to Bangalore Cab Service | SM Cabs & Tours',
    description:
      'Book a cab from Hyderabad to Bangalore with SM Cabs & Tours. Enquire about one-way trips, round trips, airport transfers and convenient intercity travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-kurnool-cab': {
    title: 'Hyderabad to Kurnool Cab Service | SM Cabs & Tours',
    description:
      'Looking for a cab from Hyderabad to Kurnool? Enquire with SM Cabs & Tours for one-way trips, round trips, family travel and convenient pickup options.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-khammam-cab': {
    title: 'Hyderabad to Khammam Cab Service | SM Cabs & Tours',
    description:
      'Looking for a cab from Hyderabad to Khammam? Enquire with SM Cabs & Tours for one-way trips, round trips, family travel and convenient pickup options.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle available for your dates is confirmed by our team.',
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
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-mancherial-cab': {
    title: 'Hyderabad to Mancherial Cab Service | SM Cabs & Tours',
    description:
      'Looking for a cab from Hyderabad to Mancherial? Enquire with SM Cabs & Tours for one-way trips, round trips, family travel and convenient pickup options.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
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
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-yaganti-cab': {
    title: 'Hyderabad to Yaganti Cab Service | Yaganti Temple Tour',
    description:
      'Plan your Hyderabad to Yaganti trip with SM Cabs & Tours. Enquire about one-way cabs, round trips and sightseeing visits to Yaganti and nearby attractions.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-sightseeing-cab': {
    title: 'Hyderabad Sightseeing Cab Service | SM Cabs & Tours',
    description:
      'Explore Hyderabad’s famous temples, historic monuments, parks and attractions with SM Cabs & Tours. Enquire about local sightseeing, family trips and customised cab services.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Models, seating and the vehicle available for your date are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup location, travel date, passenger count, tour type and the places you want to visit. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-vikarabad-cab': {
    title: 'Hyderabad to Vikarabad Cab Service | Ananthagiri Hills Tour',
    description:
      'Plan your Hyderabad to Vikarabad trip with SM Cabs & Tours. Enquire about one-way cabs, round trips, Ananthagiri Hills sightseeing and family travel.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Models, seating and the vehicle available for your dates are confirmed by our team during the enquiry.',
      },
      {
        q: 'How can I confirm the cab fare?',
        a: 'Share your pickup and drop locations, travel date, journey type, passenger count and vehicle preference. Our team can give a quote after checking your requirements, or call +91 80082 38450.',
      },
      {
        q: 'How can I contact SM Cabs & Tours?',
        a: 'Call +91 80082 38450 or send a WhatsApp message. You can also use the enquiry form on this page. Our team replies with the details you need.',
      },
    ],
  },
  '/hyderabad-to-jogulamba-cab': {
    title: 'Hyderabad to Jogulamba Cab Service | Alampur Temple Taxi',
    description:
      'Enquire about a Hyderabad to Jogulamba cab with SM Cabs & Tours. Plan your pilgrimage to Jogulamba Devi Temple and the ancient Navabrahma temples at Alampur.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-visakhapatnam-cab': {
    title: 'Hyderabad to Visakhapatnam Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Planning a trip from Hyderabad to Vizag? Enquire about one-way and round-trip cab services with SM Cabs & Tours for family holidays, sightseeing and business travel.',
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
        a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Udupi Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Udupi cab journey with SM Cabs & Tours. Explore Sri Krishna Matha and other famous temples in Udupi with a convenient private cab.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-murudeshwara-cab': {
    title: 'Hyderabad to Murudeshwara Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Murudeshwara cab journey with SM Cabs & Tours. Visit the famous Murudeshwara Temple, the giant Shiva statue and scenic coastal attractions.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-gokarna-cab': {
    title: 'Hyderabad to Gokarna Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Gokarna cab journey with SM Cabs & Tours. Visit Mahabaleshwar Temple, Om Beach, Kudle Beach and other famous attractions.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-vijayawada-cab': {
    title: 'Hyderabad to Vijayawada Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Vijayawada cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for comfortable outstation travel.',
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
        a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Medaram Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Medaram cab journey with SM Cabs & Tours. Enquire about private taxi travel to the sacred Sammakka Saralamma shrine in Medaram, Telangana.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-vemulawada-cab': {
    title: 'Hyderabad to Vemulawada Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Vemulawada cab journey with SM Cabs & Tours. Enquire about a private taxi for visiting the famous Sri Raja Rajeshwara Swamy Temple.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
      },
      {
        q: 'How do I confirm my cab booking?',
        a: 'Sending the enquiry does not confirm a booking. Our team will contact you to discuss the fare, the vehicle and the timing. The journey is confirmed only after our team confirms the details with you. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-mantralayam-cab': {
    title: 'Hyderabad to Mantralayam Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Mantralayam cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for your Mantralayam pilgrimage.',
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
        a: 'You can submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Annavaram Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Annavaram cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for your Annavaram temple pilgrimage.',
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
        a: 'You can submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Bhadrachalam Cab Service | SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Bhadrachalam cab journey with SM Cabs & Tours. Enquire about private taxis for visiting Sri Sita Ramachandra Swamy Temple and exploring Bhadrachalam.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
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
    title: 'Hyderabad to Basara Cab Service | SM Cabs & Tours',
    description:
      'Book a Hyderabad to Basara cab with SM Cabs & Tours for a convenient journey to Gnana Saraswati Temple. Send your travel enquiry through WhatsApp.',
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
        a: 'You can ask about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. The vehicle model and the seating are confirmed by our team during the enquiry.',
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
    title: 'Hyderabad to Yadagirigutta Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Book a cab from Hyderabad to Yadagirigutta with SM Cabs & Tours. Enquire about one-way and round-trip taxi options for your Yadadri temple visit.',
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
        a: 'You can submit your journey details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss cab options.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
    title: 'Hyderabad to Srikalahasti Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Srikalahasti cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours. Contact us for your temple trip.',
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
        a: 'You can submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss your cab requirements.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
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
        q: 'Can I contact SM Cabs & Tours through WhatsApp?',
        a: 'Yes. Use the WhatsApp button on this page to send your enquiry directly to the team, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-tirupati-cab': {
    title: 'Hyderabad to Tirupati Cab Service | One Way & Round Trip Cabs – SM Cabs & Tours',
    description:
      'Book a cab from Hyderabad to Tirupati with SM Cabs & Tours. Enquire about one-way, round-trip and family travel options. Contact us on WhatsApp.',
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
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability for your travel dates.',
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
        a: 'Yes. Use the WhatsApp booking button to send your trip enquiry directly to SM Cabs & Tours. You can also call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-araku-cab': {
    title: 'Hyderabad to Araku Valley Cab Service | Round Trip & Holiday Travel – SM Cabs & Tours',
    description:
      'Plan your Hyderabad to Araku Valley trip with SM Cabs & Tours. Enquire about one-way and round-trip cabs, family holidays, sightseeing and customized travel journeys.',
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
        a: 'Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability for your travel dates is confirmed by our team.',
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
        q: 'How do I contact SM Cabs & Tours?',
        a: 'You can message us on WhatsApp or call +91 80082 38450. Our team will help you with your Hyderabad to Araku Valley travel enquiry.',
      },
    ],
  },
  '/hyderabad-to-srisailam-cab': {
    title: 'Hyderabad to Srisailam Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Book a cab from Hyderabad to Srisailam with SM Cabs & Tours. Enquire about one-way trips, round-trip taxi services, family travel and Srisailam pilgrimage journeys.',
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
        a: 'Hatchback, Sedan, SUV, Innova and Tempo Traveller categories. Availability for your travel date is confirmed by our team.',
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
        q: 'How do I contact SM Cabs & Tours?',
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
      'SM Cabs and Tours helps travellers enquire about outstation cabs, pilgrimage journeys, local sightseeing and tour travel from Hyderabad across Telangana, Andhra Pradesh and South India.',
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

  const tags = [
    `<title>${escapeAttr(page.title)}</title>`,
    `<meta name="description" content="${escapeAttr(page.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(page.keywords.join(', '))}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(company.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${escapeAttr(page.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(page.description)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(page.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    `<meta name="theme-color" content="#02225A" />`,
    `<script type="application/ld+json">${JSON.stringify(organization)}</script>`,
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
    ...(page.services
      ? [
          `<script type="application/ld+json">${JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${url}#service`,
            name: 'Cab and Travel Services in Hyderabad',
            serviceType: 'Cab booking and travel enquiry services',
            url,
            provider: { '@id': `${company.baseUrl}/#organization` },
            areaServed: [
              { '@type': 'City', name: 'Hyderabad' },
              { '@type': 'State', name: 'Telangana' },
              { '@type': 'State', name: 'Andhra Pradesh' },
              { '@type': 'Place', name: 'South India' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'SM Cabs & Tours Services',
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
          })}</script>`,
        ]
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
