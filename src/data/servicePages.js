const vehicles = [
  {
    name: 'Mini',
    rate: 12,
    text: 'A compact category for one or two travellers with light luggage.',
    use: 'Good for a short one-way journey.',
    image: '/images/hatchback-cab-vehicle.webp',
    alt: 'White hatchback cab on a city street with shops and trees behind',
  },
  {
    name: 'Sedan',
    rate: 14,
    text: 'A comfortable category for a couple or a small family.',
    use: 'Good for a city-to-city journey with light luggage.',
    image: '/images/sedan-cab-vehicle.webp',
    alt: 'Silver sedan cab on a tree-lined road outside a glass office building',
  },
  {
    name: 'SUV Ertiga',
    rate: 18,
    text: 'More room for passengers and bags on a long highway journey.',
    use: 'Good for families with extra luggage.',
    image: '/images/suv-cab-vehicle.webp',
    alt: 'Black SUV on a road with green hills behind',
  },
  {
    name: 'Innova Crysta',
    rate: 20,
    text: 'A roomy category for a family or a small group.',
    use: 'Good for a temple visit or a family trip.',
    image: '/images/innova-cab-vehicle.webp',
    alt: 'White MPV people carrier parked outside a modern building with palm trees',
  },
  {
    name: 'Tempo Traveller',
    rate: 28,
    text: 'A larger vehicle option for group travel enquiries.',
    use: 'Good for a group journey with many bags.',
    image: '/images/tempo-traveller-cab-vehicle.webp',
    alt: 'White tempo traveller minibus parked beside a tree-lined road',
  },
  {
    name: '22 Seater Bus',
    rate: 38,
    text: 'A bus for a small group that travels together.',
    use: 'Good for a family function or a short group trip.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
  {
    name: '40 Seater Bus',
    rate: 60,
    text: 'A larger bus for a big group or an event.',
    use: 'Good for a company outing or a wedding group.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
  {
    name: '45-50 Seater Bus',
    rate: 65,
    text: 'The largest bus option for a full group.',
    use: 'Good for a large event or a long group tour.',
    image: '/images/bus-coach-vehicle.webp',
    alt: 'White tourist bus parked on a tree-lined highway with green fields behind',
  },
]

export const oneWayService = {
  slug: 'one-way-cab-services-hyderabad',
  path: '/one-way-cab-services-hyderabad',
  name: 'One-Way Cab Services',
  shortName: 'One-way cabs',
  eyebrow: 'One-Way Travel',
  h1: 'One-Way Cab Services from Hyderabad',
  heroText:
    'Travel to your destination without paying for a return journey in the same cab. Share your pickup point, destination and travel date to enquire about a one-way cab.',
  heroImage: '/images/outstation-hero-indian-highway.webp',
  heroAlt: 'White SUV travelling on a scenic Indian highway at sunrise with palm trees and hills',
  highlights: [
    'One-Direction Journeys',
    'Hyderabad Pickup',
    'Temple and City Destinations',
    'WhatsApp Enquiry',
  ],
  seoTitle:
    'One-Way Cab Services from Hyderabad | Single Journey Taxi – SM Cabs & Tours',
  seoDescription:
    'Book a one-way cab from Hyderabad with SM Cabs & Tours. Enquire about single-journey taxis to Tirupati, Srisailam, Vijayawada, Bangalore and other cities.',
  keywords: [
    'One Way Cab Services Hyderabad',
    'One Way Cab from Hyderabad',
    'One Way Taxi Hyderabad',
    'Single Journey Cab Hyderabad',
    'One Way Drop Cab Hyderabad',
    'Hyderabad to Tirupati One Way Cab',
    'Hyderabad to Vijayawada One Way Cab',
    'One Way Cab Booking Hyderabad',
    'Intercity One Way Taxi',
  ],
  introTitle: 'A Single Journey, Planned Around Your Destination',
  introParagraphs: [
    'A one-way cab suits a journey that ends in another city. You travel from your pickup point to your destination and the trip closes there, so you do not plan or pay for a return leg in the same vehicle.',
    'SM Cabs & Tours accepts enquiries for one-way journeys from Hyderabad and for journeys that end in Hyderabad. The route, the stops you want and the vehicle are discussed with our team before you confirm.',
  ],
  introHighlights: [
    'Journeys in one direction only.',
    'Pickup from your address in Hyderabad.',
    'Temple, city and hill destinations.',
    'Return journeys to Hyderabad also available.',
  ],
  introImage: '/images/outstation-highway-hills-journey.webp',
  introAlt: 'Cab driving on a highway through green hills on a one-way journey',
  destinationsTitle: 'One-Way Journeys You Can Enquire About',
  destinationsIntro:
    'These are the routes most travellers ask about. Open a route page to read the details and send your enquiry from there.',
  destinationsNote:
    'Each route has its own page. Route, travel time and fare depend on your pickup point, the stops you plan and the vehicle, so they are confirmed during the enquiry.',
  destinations: [
    {
      name: 'Hyderabad to Tirupati',
      text: 'A single journey for darshan at Tirumala and nearby temple visits.',
      image: '/images/hyderabad-to-tirupati-cab-service.webp',
      alt: 'South Indian temple gopuram against a blue sky',
      href: '/hyderabad-to-tirupati-cab',
      linkLabel: 'Hyderabad to Tirupati cab service',
    },
    {
      name: 'Hyderabad to Srisailam',
      text: 'A one-way journey to Mallikarjuna Swamy Temple and the Srisailam Dam.',
      image: '/images/srisailam-pilgrimage-tour.webp',
      alt: 'Temple and river views at Srisailam in Andhra Pradesh',
      href: '/hyderabad-to-srisailam-cab',
      linkLabel: 'Hyderabad to Srisailam cab service',
    },
    {
      name: 'Hyderabad to Vijayawada',
      text: 'A direct journey to Kanaka Durga Temple and Prakasam Barrage.',
      image: '/images/vijayawada-tour-destination.webp',
      alt: 'City and river views at Vijayawada in Andhra Pradesh',
      href: '/hyderabad-to-vijayawada-cab',
      linkLabel: 'Hyderabad to Vijayawada cab service',
    },
    {
      name: 'Hyderabad to Bangalore',
      text: 'An intercity journey to Bangalore for work, family or a city visit.',
      image: '/images/hyderabad-bangalore-highway-journey.webp',
      alt: 'Highway between Hyderabad and Bangalore with trees on both sides',
      href: '/hyderabad-to-bangalore-cab',
      linkLabel: 'Hyderabad to Bangalore cab service',
    },
    {
      name: 'Hyderabad to Visakhapatnam',
      text: 'A long single journey to the coast and the beaches of Vizag.',
      image: '/images/visakhapatnam-holiday-destination.webp',
      alt: 'Coastal city with a beach, blue sea and green hills',
      href: '/hyderabad-to-visakhapatnam-cab',
      linkLabel: 'Hyderabad to Visakhapatnam cab service',
    },
    {
      name: 'Hyderabad to Warangal',
      text: 'A one-way trip for the fort, the temple and the heritage streets.',
      image: '/images/warangal-fort-destination.webp',
      alt: 'Ancient stone fort ruins with carved pillars and arches',
      href: '/hyderabad-to-warangal-cab',
      linkLabel: 'Hyderabad to Warangal cab service',
    },
  ],
  returnLinksTitle: 'Travelling to Hyderabad Instead?',
  returnLinksIntro:
    'One-way journeys that end in Hyderabad are also accepted. These pages cover the return direction.',
  returnLinks: [
    { name: 'Tirupati to Hyderabad', href: '/tirupati-to-hyderabad-cab' },
    { name: 'Srisailam to Hyderabad', href: '/srisailam-to-hyderabad-cab' },
    { name: 'Vijayawada to Hyderabad', href: '/vijayawada-to-hyderabad-cab' },
    { name: 'Warangal to Hyderabad', href: '/warangal-to-hyderabad-cab' },
    { name: 'Bangalore to Hyderabad', href: '/bangalore-to-hyderabad-cab' },
    { name: 'Kurnool to Hyderabad', href: '/kurnool-to-hyderabad-cab' },
    { name: 'Khammam to Hyderabad', href: '/khammam-to-hyderabad-cab' },
    { name: 'Rajahmundry to Hyderabad', href: '/rajahmundry-to-hyderabad-cab' },
    { name: 'Mancherial to Hyderabad', href: '/mancherial-to-hyderabad-cab' },
  ],
  steps: [
    {
      title: 'Share the Journey',
      text: 'Send your pickup point, destination, travel date and passenger count.',
    },
    {
      title: 'Discuss the Details',
      text: 'Our team replies with the travel arrangement, the vehicle options and the fare.',
    },
    {
      title: 'Confirm the Trip',
      text: 'Confirm after the details are agreed. Sending an enquiry does not confirm a booking.',
    },
  ],
  vehicles,
  formTitle: 'Send a One-Way Enquiry',
  formIntro:
    'Fill in the journey details and send them on WhatsApp. Our team replies with the available options and the fare.',
  formPrefix: 'oneway',
  showReturnDate: false,
  destinationLabel: 'Destination City',
  faqs: [
    {
      q: 'What is a one-way cab service?',
      a: 'A one-way cab takes you from your pickup point to your destination in a single direction. You do not plan or pay for a return journey in the same vehicle.',
    },
    {
      q: 'Can I book a one-way cab from Hyderabad to Tirupati?',
      a: 'Yes. Share your pickup location, travel date and passenger count to enquire about a one-way journey from Hyderabad to Tirupati. Fare and availability are confirmed by our team.',
    },
    {
      q: 'Can I book a one-way cab to Hyderabad?',
      a: 'Yes. Journeys that end in Hyderabad are also accepted. Choose the return route page, such as Tirupati to Hyderabad or Vijayawada to Hyderabad, and send your details.',
    },
    {
      q: 'Is a one-way cab cheaper than a round trip?',
      a: 'A one-way journey usually costs less than a round trip because there is no return leg in the same cab. The actual fare depends on the route, the vehicle and your travel date, and our team confirms it.',
    },
    {
      q: 'Can I add a stop during a one-way journey?',
      a: 'Tell our team the stops you want, such as a temple or a viewpoint. Additional stops can change the route and the fare, so they are discussed before you confirm.',
    },
    {
      q: 'Which vehicles can I ask about for a one-way trip?',
      a: 'You can ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus. The available categories depend on your travel date and the route.',
    },
    {
      q: 'Does a one-way enquiry confirm my booking?',
      a: 'No. An enquiry is not a confirmed booking. Our team confirms the arrangement, the vehicle and the fare with you before the journey is booked.',
    },
  ],
  related: [
    {
      name: 'Round-Trip Cab Services',
      text: 'Plan your journey to the destination and back with the same cab.',
      href: '/round-trip-cab-services-hyderabad',
    },
    {
      name: 'Multi-Day Tour Services',
      text: 'Cover more than one place with a plan across several days.',
      href: '/multi-day-tour-packages-hyderabad',
    },
    {
      name: 'All Cab Services',
      text: 'See every cab and travel service offered from Hyderabad.',
      href: '/services',
    },
  ],
}

export const roundTripService = {
  slug: 'round-trip-cab-services-hyderabad',
  path: '/round-trip-cab-services-hyderabad',
  name: 'Round-Trip Cab Services',
  shortName: 'Round-trip cabs',
  eyebrow: 'Round-Trip Travel',
  h1: 'Round-Trip Cab Services from Hyderabad',
  heroText:
    'Travel to your destination and return to Hyderabad with the same cab and driver. Share your travel date and return date to enquire about a round trip.',
  heroImage: '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp',
  heroAlt: 'White SUV cab on a highway through green hills at sunrise',
  highlights: [
    'Onward and Return Journey',
    'Same Cab Both Ways',
    'Temple and Hill Trips',
    'WhatsApp Enquiry',
  ],
  seoTitle:
    'Round-Trip Cab Services from Hyderabad | Return Journey Taxi – SM Cabs & Tours',
  seoDescription:
    'Book a round-trip cab from Hyderabad with SM Cabs & Tours. Enquire about return journeys to Tirupati, Srisailam, Goa, Ooty and other destinations.',
  keywords: [
    'Round Trip Cab Services Hyderabad',
    'Round Trip Cab from Hyderabad',
    'Return Journey Cab Hyderabad',
    'Two Way Taxi Hyderabad',
    'Hyderabad to Tirupati Round Trip Cab',
    'Hyderabad to Goa Round Trip Cab',
    'Round Trip Taxi Booking Hyderabad',
    'Outstation Round Trip Cab',
  ],
  introTitle: 'One Cab for the Journey and the Return',
  introParagraphs: [
    'A round trip keeps the same cab and driver with you for the onward journey and the return. It suits temple visits, family functions and short holidays where you return to Hyderabad on a planned date.',
    'SM Cabs & Tours accepts round-trip enquiries from Hyderabad. Your starting point, the destination, the return date and the time you need at the destination are discussed with our team before you confirm.',
  ],
  introHighlights: [
    'Onward and return travel in one arrangement.',
    'Your own dates for both directions.',
    'Temple, hill station and coastal trips.',
    'Vehicle and fare confirmed during the enquiry.',
  ],
  introImage: '/images/outstation-trip-scenic-indian-highway.webp',
  introAlt: 'Cab on a scenic highway with hills in the distance on a return journey',
  destinationsTitle: 'Round-Trip Journeys You Can Enquire About',
  destinationsIntro:
    'Popular return journeys from Hyderabad. Open a route page to read the details and send your enquiry from there.',
  destinationsNote:
    'Each route has its own page. Travel time, the time needed at the destination and the fare depend on your dates and the vehicle, so they are confirmed during the enquiry.',
  destinations: [
    {
      name: 'Hyderabad to Tirupati',
      text: 'A return journey for darshan at Tirumala, with a planned return date.',
      image: '/images/hyderabad-to-tirupati-cab-service.webp',
      alt: 'South Indian temple gopuram against a blue sky',
      href: '/hyderabad-to-tirupati-cab',
      linkLabel: 'Hyderabad to Tirupati cab service',
    },
    {
      name: 'Hyderabad to Srisailam',
      text: 'A return trip to the temple and the dam on the Krishna river.',
      image: '/images/srisailam-pilgrimage-tour.webp',
      alt: 'Temple and river views at Srisailam in Andhra Pradesh',
      href: '/hyderabad-to-srisailam-cab',
      linkLabel: 'Hyderabad to Srisailam cab service',
    },
    {
      name: 'Hyderabad to Goa',
      text: 'A coastal round trip with the same cab for your return.',
      image: '/images/goa-destinations-cab-hero.webp',
      alt: 'Palm lined beach and calm sea in Goa at sunset',
      href: '/hyderabad-to-goa-cab',
      linkLabel: 'Hyderabad to Goa cab service',
    },
    {
      name: 'Hyderabad to Ooty',
      text: 'A hill station return trip with your own travel dates.',
      image: '/images/ooty-tea-gardens-destination.webp',
      alt: 'Rolling tea gardens under a blue sky in Ooty',
      href: '/hyderabad-to-ooty-cab',
      linkLabel: 'Hyderabad to Ooty cab service',
    },
    {
      name: 'Hyderabad to Kodaikanal',
      text: 'A return journey to the lake, the pine forests and the viewpoints.',
      image: '/images/kodaikanal-lake-destination.webp',
      alt: 'Misty pine forest and lake viewpoint in Kodaikanal',
      href: '/hyderabad-to-kodaikanal-cab',
      linkLabel: 'Hyderabad to Kodaikanal cab service',
    },
    {
      name: 'Hyderabad to Munnar',
      text: 'A round trip to the tea gardens and the cool hill roads of Kerala.',
      image: '/images/munnar-hill-station-destination.webp',
      alt: 'Tea plantation hills with mist in Munnar',
      href: '/hyderabad-to-munnar-cab',
      linkLabel: 'Hyderabad to Munnar cab service',
    },
  ],
  steps: [
    {
      title: 'Share Both Dates',
      text: 'Send your travel date, return date, destination and passenger count.',
    },
    {
      title: 'Discuss the Plan',
      text: 'Our team replies with the vehicle options, the time at the destination and the fare.',
    },
    {
      title: 'Confirm the Trip',
      text: 'Confirm after the arrangement is agreed. An enquiry does not confirm a booking.',
    },
  ],
  vehicles,
  formTitle: 'Send a Round-Trip Enquiry',
  formIntro:
    'Share the onward and return dates on WhatsApp. Our team replies with the available options and the fare.',
  formPrefix: 'roundtrip',
  showReturnDate: true,
  destinationLabel: 'Destination City',
  faqs: [
    {
      q: 'What is a round-trip cab service?',
      a: 'A round trip keeps the same cab and driver with you for the onward journey and the return to Hyderabad. You share both travel dates in the enquiry.',
    },
    {
      q: 'Can I choose my own return date?',
      a: 'Yes. Add your onward and return dates in the enquiry. Our team confirms the arrangement for those dates, subject to vehicle availability.',
    },
    {
      q: 'Can the cab wait at the destination?',
      a: 'Tell our team the time you need at the destination, such as a temple visit or a family function. The waiting arrangement and its effect on the fare are discussed before you confirm.',
    },
    {
      q: 'Can I book a round trip for a hill station?',
      a: 'Yes. Round-trip enquiries are accepted for hill destinations such as Ooty, Kodaikanal and Munnar. The route and travel time depend on your pickup point and the stops you plan.',
    },
    {
      q: 'What happens if my return date changes?',
      a: 'Contact our team as early as possible. A change in dates can affect the vehicle availability and the fare, so it must be agreed again before the journey.',
    },
    {
      q: 'Which vehicles can I ask about for a round trip?',
      a: 'You can ask about a Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus. A longer round trip usually needs more luggage space, so share your bag count too.',
    },
    {
      q: 'Does a round-trip enquiry confirm my booking?',
      a: 'No. An enquiry is not a confirmed booking. Our team confirms the vehicle, the dates and the fare with you before the journey is booked.',
    },
  ],
  related: [
    {
      name: 'One-Way Cab Services',
      text: 'Travel in one direction without a return journey in the same cab.',
      href: '/one-way-cab-services-hyderabad',
    },
    {
      name: 'Multi-Day Tour Services',
      text: 'Cover more than one place with a plan across several days.',
      href: '/multi-day-tour-packages-hyderabad',
    },
    {
      name: 'All Cab Services',
      text: 'See every cab and travel service offered from Hyderabad.',
      href: '/services',
    },
  ],
}

export const multiDayService = {
  slug: 'multi-day-tour-packages-hyderabad',
  path: '/multi-day-tour-packages-hyderabad',
  name: 'Multi-Day Tour Services',
  shortName: 'Multi-day tours',
  eyebrow: 'Multi-Day Travel',
  h1: 'Multi-Day Tour Services from Hyderabad',
  heroText:
    'Cover more than one place in a single trip. Share your destinations, the days you have and your group size to enquire about a multi-day cab plan.',
  heroImage: '/images/multi-city-outstation-travel.webp',
  heroAlt: 'Cab travelling on an open road between cities on a multi-day tour',
  highlights: [
    'Several Destinations',
    'Your Own Itinerary',
    'Family and Group Travel',
    'WhatsApp Enquiry',
  ],
  seoTitle:
    'Multi-Day Tour Packages from Hyderabad | Multi-City Cab Trips – SM Cabs & Tours',
  seoDescription:
    'Plan a multi-day tour from Hyderabad with SM Cabs & Tours. Enquire about multi-city cab travel for temple tours, family holidays and South India trips.',
  keywords: [
    'Multi Day Tour Packages Hyderabad',
    'Multi Day Cab from Hyderabad',
    'Multi City Cab Trip Hyderabad',
    'South India Multi Day Tour by Cab',
    'Family Multi Day Tour Hyderabad',
    'Temple Tour Multi Day Cab',
    'Customised Tour Cab Hyderabad',
    'Multi Day Sightseeing Cab',
  ],
  introTitle: 'Several Places, One Travel Plan',
  introParagraphs: [
    'A multi-day tour covers more than one destination in a single trip. The cab stays with you across the days, so you travel between places without arranging a new cab each time.',
    'SM Cabs & Tours accepts multi-day enquiries from Hyderabad. Share the places you want to cover, the number of days and your group size, and our team discusses the route and the travel plan with you.',
  ],
  introHighlights: [
    'Plans that cover several places.',
    'Your own list of destinations.',
    'Suitable for families and groups.',
    'Route and days agreed during the enquiry.',
  ],
  introImage: '/images/multi-day-pilgrimage-journey.webp',
  introAlt: 'Travellers on a multi-day pilgrimage journey beside a temple',
  destinationsTitle: 'Tour Plans You Can Build On',
  destinationsIntro:
    'Start with a tour plan or a state directory, then tell our team the places you want to add. Each card opens the related page.',
  destinationsNote:
    'These pages list the places and plans you can choose from. The final route, the days and the fare depend on your choices, so they are confirmed during the enquiry.',
  destinations: [
    {
      name: 'Pilgrimage Tours',
      text: 'Temple journeys across Telangana, Andhra Pradesh and South India.',
      image: '/images/pilgrimage-hero-south-india-temple.webp',
      alt: 'South Indian temple gopuram at golden hour with carved stone towers and pilgrims',
      href: '/pilgrimage-tour-packages-hyderabad',
      linkLabel: 'Explore pilgrimage tour packages',
    },
    {
      name: 'Holiday Packages',
      text: 'Hill stations, beaches and family holiday destinations by cab.',
      image: '/images/holiday-hero-south-india.webp',
      alt: 'Green hills, a lake and a winding road at sunrise on a South India holiday route',
      href: '/holiday-packages-from-hyderabad',
      linkLabel: 'Explore holiday packages',
    },
    {
      name: 'Goa Destinations',
      text: 'Beaches, forts and heritage churches for a coastal multi-day trip.',
      image: '/images/goa-destinations-cab-hero.webp',
      alt: 'Palm lined beach and calm sea in Goa at sunset',
      href: '/destinations/goa',
      linkLabel: 'Explore Goa destinations',
    },
    {
      name: 'Karnataka Destinations',
      text: 'Heritage ruins and coastal towns across Karnataka.',
      image: '/images/hampi-karnataka-travel-destination.webp',
      alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
      href: '/destinations/karnataka',
      linkLabel: 'Explore Karnataka destinations',
    },
    {
      name: 'Tamil Nadu Destinations',
      text: 'Temple cities and the southern coastline of Tamil Nadu.',
      image: '/images/madurai-tamil-nadu-temple.webp',
      alt: 'Tall colourful South Indian temple tower with painted sculptures',
      href: '/destinations/tamil-nadu',
      linkLabel: 'Explore Tamil Nadu destinations',
    },
    {
      name: 'Kerala Destinations',
      text: 'Backwaters, temple towns and the hill stations of Kerala.',
      image: '/images/kerala-backwaters-travel-destination.webp',
      alt: 'Traditional wooden houseboat on calm backwaters lined with palm trees',
      href: '/destinations/kerala',
      linkLabel: 'Explore Kerala destinations',
    },
  ],
  steps: [
    {
      title: 'List Your Places',
      text: 'Send the destinations you want, the number of days and your group size.',
    },
    {
      title: 'Discuss the Route',
      text: 'Our team replies with a route, the nights you may need and the vehicle options.',
    },
    {
      title: 'Confirm the Plan',
      text: 'Confirm after the plan and the fare are agreed. An enquiry does not confirm a booking.',
    },
  ],
  vehicles,
  formTitle: 'Send a Multi-Day Enquiry',
  formIntro:
    'Share your destinations, dates and group size on WhatsApp. Our team replies with a travel plan and the fare.',
  formPrefix: 'multiday',
  showReturnDate: false,
  destinationLabel: 'Main Destination',
  faqs: [
    {
      q: 'What is a multi-day tour by cab?',
      a: 'A multi-day tour keeps the same cab with you across several days, so you can cover more than one destination in a single trip.',
    },
    {
      q: 'Can I choose my own destinations?',
      a: 'Yes. Send your list of places, the number of days and your group size. Our team discusses the route and the travel plan for those places.',
    },
    {
      q: 'How many days should a multi-day tour take?',
      a: 'The number of days depends on the places you want to cover and the time you need at each one. Tell our team your plan, and they will discuss a realistic schedule with you.',
    },
    {
      q: 'Can a family or a group book a multi-day tour?',
      a: 'Yes. Families and groups can share the passenger count and the luggage details so a suitable vehicle category can be discussed.',
    },
    {
      q: 'Are hotels included in the tour?',
      a: 'This page is for cab travel enquiries. Stay, food and entry tickets are not included, and they must be arranged separately or confirmed with our team during the enquiry.',
    },
    {
      q: 'Which vehicles suit a multi-day trip?',
      a: 'A Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus is often asked about for multi-day travel. The choice depends on your group size and the luggage you carry.',
    },
    {
      q: 'Does a multi-day enquiry confirm my tour?',
      a: 'No. An enquiry is not a confirmed booking. Our team confirms the route, the dates, the vehicle and the fare with you before the tour is booked.',
    },
  ],
  related: [
    {
      name: 'One-Way Cab Services',
      text: 'Travel in one direction without a return journey in the same cab.',
      href: '/one-way-cab-services-hyderabad',
    },
    {
      name: 'Round-Trip Cab Services',
      text: 'Plan your journey to the destination and back with the same cab.',
      href: '/round-trip-cab-services-hyderabad',
    },
    {
      name: 'All Cab Services',
      text: 'See every cab and travel service offered from Hyderabad.',
      href: '/services',
    },
  ],
}

export const servicePages = {
  [oneWayService.slug]: oneWayService,
  [roundTripService.slug]: roundTripService,
  [multiDayService.slug]: multiDayService,
}

export const servicePageList = [oneWayService, roundTripService, multiDayService]
