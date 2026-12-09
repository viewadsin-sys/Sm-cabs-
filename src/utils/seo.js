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
    title: 'Hyderabad to Medaram Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Planning a trip from Hyderabad to Medaram? Enquire about one-way and round-trip cab services with SM Cabs & Tours for your Medaram pilgrimage.',
    keywords: [
      'Hyderabad to Medaram Cab Service',
      'Hyderabad to Medaram cab',
      'Hyderabad to Medaram taxi',
      'Hyderabad to Medaram car rental',
      'Hyderabad to Medaram one way cab',
      'Hyderabad to Medaram round trip cab',
      'Sammakka Saralamma Jatara cab service',
      'Hyderabad to Medaram pilgrimage cab',
      'Medaram taxi booking from Hyderabad',
      'Hyderabad to Medaram family trip',
      'Medaram cab booking',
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
        q: 'How can I book a cab from Hyderabad to Medaram?',
        a: 'Submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'What is Medaram famous for?',
        a: 'Medaram is famous for Sammakka Saralamma Jatara, an important tribal religious gathering in Telangana.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Medaram?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Medaram?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I book a cab during Sammakka Saralamma Jatara?',
        a: 'You can contact the team to discuss travel arrangements. During Jatara periods, local traffic rules, vehicle access and pickup locations may change, so arrangements must be confirmed before travelling.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
      },
      {
        q: 'Can families and groups travel to Medaram?',
        a: 'You can enquire about suitable vehicle categories based on your passenger count and luggage requirements.',
      },
      {
        q: 'Are Jatara entry and special arrangements included in the cab booking?',
        a: 'No such arrangements should be assumed. Confirm pilgrimage-related arrangements through official sources.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-vemulawada-cab': {
    title: 'Hyderabad to Vemulawada Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Vemulawada cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for your Vemulawada pilgrimage.',
    keywords: [
      'Hyderabad to Vemulawada Cab Service',
      'Hyderabad to Vemulawada cab',
      'Hyderabad to Vemulawada taxi',
      'Hyderabad to Vemulawada car rental',
      'Hyderabad to Vemulawada one way cab',
      'Hyderabad to Vemulawada round trip cab',
      'Vemulawada temple cab service',
      'Hyderabad to Raja Rajeshwara Temple cab',
      'Hyderabad to Vemulawada pilgrimage tour',
      'Hyderabad to Vemulawada family trip',
      'Vemulawada taxi booking from Hyderabad',
    ],
    image: '/images/vemulawada-cab-hero-raja-rajeshwara-temple.webp',
    imageAlt: 'Raja Rajeshwara Swamy temple gopuram and temple tank at Vemulawada',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Vemulawada', path: '/hyderabad-to-vemulawada-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Vemulawada?',
        a: 'You can submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'What is Vemulawada famous for?',
        a: 'Vemulawada is famous for Sri Raja Rajeshwara Swamy Temple, an important pilgrimage destination dedicated to Lord Shiva.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Vemulawada?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Vemulawada?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I travel to Vemulawada with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories for family travel based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
      },
      {
        q: 'Can I include Kondagattu Anjaneya Swamy Temple in my trip?',
        a: 'You can discuss adding Kondagattu to your itinerary. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Are temple services included in the cab booking?',
        a: 'Temple darshan, rituals and other temple arrangements are separate from the cab enquiry. Please check directly with the temple authorities.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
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
    title: 'Hyderabad to Bhadrachalam Cab Service | One Way & Round Trip – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Bhadrachalam cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for your Bhadrachalam pilgrimage.',
    keywords: [
      'Hyderabad to Bhadrachalam Cab Service',
      'Hyderabad to Bhadrachalam cab',
      'Hyderabad to Bhadrachalam taxi',
      'Hyderabad to Bhadrachalam car rental',
      'Hyderabad to Bhadrachalam one way cab',
      'Hyderabad to Bhadrachalam round trip cab',
      'Bhadrachalam temple cab service',
      'Hyderabad to Sita Ramachandra Swamy Temple cab',
      'Hyderabad to Bhadrachalam family trip',
      'Bhadrachalam pilgrimage cab booking',
    ],
    image: '/images/bhadrachalam-cab-hero-temple-godavari.webp',
    imageAlt:
      'Temple town with a tall gopuram beside the Godavari river at Bhadrachalam',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Bhadrachalam', path: '/hyderabad-to-bhadrachalam-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Bhadrachalam?',
        a: 'You can submit your journey details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss suitable cab options.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Bhadrachalam?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Bhadrachalam?',
        a: 'You can enquire about round-trip arrangements by sharing your travel date and return date.',
      },
      {
        q: 'Can I travel to Bhadrachalam with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories for family travel based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
      },
      {
        q: 'Can I visit Parnasala during my Bhadrachalam trip?',
        a: 'You can discuss adding Parnasala to your itinerary. Confirm the route, schedule and applicable charges with the team.',
      },
      {
        q: 'Can I include other sightseeing places in my itinerary?',
        a: 'You can discuss additional stops with the team before confirming your travel arrangements.',
      },
      {
        q: 'Are temple darshan tickets included in the cab booking?',
        a: 'Temple darshan tickets and entry arrangements are separate from the cab enquiry. Check the temple official channels for current information.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
      },
    ],
  },
  '/hyderabad-to-basara-cab': {
    title: 'Hyderabad to Basara Cab Service | One Way & Round Trip Cabs – SM Cabs & Tours',
    description:
      'Looking for a Hyderabad to Basara cab? Enquire about one-way and round-trip taxi services with SM Cabs & Tours for your Basara Saraswathi Temple visit.',
    keywords: [
      'Hyderabad to Basara Cab Service',
      'Hyderabad to Basara cab',
      'Hyderabad to Basar taxi service',
      'Hyderabad to Basara taxi',
      'Hyderabad to Saraswathi Temple cab',
      'Hyderabad to Basara one way cab',
      'Hyderabad to Basara round trip cab',
      'Hyderabad to Basara car rental',
      'Basara pilgrimage cab service',
      'Hyderabad to Gnana Saraswathi Temple taxi',
    ],
    image: '/images/basara-cab-hero-godavari-temple.webp',
    imageAlt:
      'Riverside temple town with a white gopuram beside the Godavari river near Basara',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Destinations', path: '/destinations' },
      { name: 'Hyderabad to Basara', path: '/hyderabad-to-basara-cab' },
    ],
    faqs: [
      {
        q: 'How can I book a cab from Hyderabad to Basara?',
        a: 'You can submit your travel details through the enquiry form or contact SM Cabs & Tours on WhatsApp to discuss cab options.',
      },
      {
        q: 'Is Basara famous for Saraswathi Temple?',
        a: 'Yes. Basara is known for the Gnana Saraswathi Temple, dedicated to Goddess Saraswathi.',
      },
      {
        q: 'Can I book a one-way cab from Hyderabad to Basara?',
        a: 'You can enquire about one-way cab arrangements. Confirm availability and applicable charges with the team.',
      },
      {
        q: 'Are round-trip cabs available for Basara?',
        a: 'You can enquire about round-trip arrangements by sharing your travel and return dates.',
      },
      {
        q: 'Can I travel to Basara with my family?',
        a: 'Yes. You can enquire about suitable vehicle categories for family travel based on passenger count and luggage requirements.',
      },
      {
        q: 'Which vehicles can I enquire about?',
        a: 'You can enquire about Hatchback, Sedan, SUV, Innova and Tempo Traveller categories, subject to availability.',
      },
      {
        q: 'Can I arrange a Basara trip for Aksharabhyasam?',
        a: 'You can enquire about cab arrangements for a family visit to the temple for Aksharabhyasam. Please confirm the ceremony booking and temple arrangements directly with the temple authorities.',
      },
      {
        q: 'Can I include Nirmal in my Basara itinerary?',
        a: 'You can discuss including Nirmal as an additional stop. The route, schedule and applicable charges should be confirmed with the team.',
      },
      {
        q: 'How can I know the cab fare?',
        a: 'Share your travel date, pickup location, journey type, passenger count and vehicle preference. The team can provide a quote after checking your requirements, or call +91 80082 38450.',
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
