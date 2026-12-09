/**
 * Outstation route pages. Each direction is written separately so that the
 * return leg reads as its own journey rather than a copy of the outbound page.
 * No fares, distances or journey times are stated because they change with
 * vehicle, season and route conditions.
 */
export const routes = [
  {
    slug: 'hyderabad-to-vijayawada',
    from: 'Hyderabad',
    to: 'Vijayawada',
    state: 'andhra-pradesh',
    destinationSlug: 'vijayawada',
    title: 'Hyderabad to Vijayawada',
    summary:
      'A highway run east to the Krishna river, usually paired with a Kanaka Durga darshan and the Prakasam Barrage.',
    intro:
      'The Hyderabad to Vijayawada drive follows the Krishna corridor east across the Deccan plateau and into the Andhra delta. Most travellers make it a single comfortable day, or break it at Suryapet on the way to the coast.',
    body: [
      'Vijayawada is the largest city on the Krishna and the natural first stop for anyone heading from Hyderabad towards the Andhra coast. The drive is on national highway for almost the whole way, which makes it one of the easier long outstation runs from the city.',
      'Plan the day around the Kanaka Durga Temple on Indrakeeladri hill, then take in the Prakasam Barrage below it and the riverfront in the evening. Travellers continuing to the coast usually stay overnight in Vijayawada and go on to Suryalanka or Amaravathi the next morning.',
    ],
    tips: [
      'Temple darshan is busiest in the morning and on Fridays, so the order of stops can matter.',
      'If the trip continues to the coast, an overnight stay in Vijayawada is more comfortable than pushing on.',
      'Highway food courts are concentrated around the Suryapet stretch.',
    ],
    attractions: ['kanaka-durga-temple', 'prakasam-barrage', 'suryalanka-beach', 'amaravathi'],
    related: ['vijayawada-to-hyderabad', 'hyderabad-to-rajahmundry', 'hyderabad-to-tirupati'],
    faqs: [
      {
        q: 'Can the Hyderabad to Vijayawada trip be done as a day return?',
        a: 'It can, but the day is long. Most travellers prefer an overnight stay so the temple and the riverfront are not rushed.',
      },
      {
        q: 'Which vehicle suits this route?',
        a: 'A sedan works for up to four passengers, while an SUV or a larger vehicle is more comfortable for families and groups with luggage.',
      },
      {
        q: 'What can be added on the way?',
        a: 'Suryapet is the usual midway break, and travellers heading further can continue to Amaravathi or the coast the next day.',
      },
    ],
  },
  {
    slug: 'vijayawada-to-hyderabad',
    from: 'Vijayawada',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Vijayawada to Hyderabad',
    summary:
      'The return run west from the Krishna delta to the Deccan plateau, with the option of a Suryapet break.',
    intro:
      'The Vijayawada to Hyderabad drive heads west from the delta across the plateau. It is a straightforward highway journey, and the main planning question is how early to leave so the arrival in the city avoids the worst traffic.',
    body: [
      'Leaving Vijayawada in the morning gets you into Hyderabad before the evening peak. The route passes through the Suryapet belt, where the highway services are concentrated, and then climbs onto the Deccan plateau towards the city.',
      'Travellers arriving from the coast often use this run to finish a longer Andhra circuit, and it can be combined with a stop at Yadagirigutta before entering Hyderabad if the day starts early enough.',
    ],
    tips: [
      'Aim to reach the city outskirts before the evening rush, especially on weekdays.',
      'Yadagirigutta can be added before Hyderabad if the departure is early.',
      'Airport drops need extra buffer time once inside the city.',
    ],
    attractions: ['charminar', 'golconda-fort', 'yadagirigutta', 'hussain-sagar'],
    related: ['hyderabad-to-vijayawada', 'hyderabad-to-warangal', 'hyderabad-to-tirupati'],
    faqs: [
      {
        q: 'Is a same-day return from Vijayawada to Hyderabad practical?',
        a: 'It is a long day. A one-way drop or an overnight stay is the more usual arrangement.',
      },
      {
        q: 'Can this route end at the Hyderabad airport?',
        a: 'Yes, airport transfers are commonly requested on this route, but allow extra time for city traffic at the end of the drive.',
      },
      {
        q: 'What is the best time to leave Vijayawada?',
        a: 'Early morning departures reach Hyderabad before the evening peak and leave room for a stop along the way.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-warangal',
    from: 'Hyderabad',
    to: 'Warangal',
    state: 'telangana',
    destinationSlug: 'warangal',
    title: 'Hyderabad to Warangal',
    summary:
      'East to the old Kakatiya capital, with the Thousand Pillar Temple, the fort and Bhadrakali Temple as the core sights.',
    intro:
      'Warangal is the most straightforward heritage day trip east of Hyderabad. The road is fast, and the city\u2019s Kakatiya monuments sit close enough together to cover in a single day.',
    body: [
      'The drive east from Hyderabad crosses the flat Telangana countryside and reaches Warangal in a few hours. The Thousand Pillar Temple, the Warangal Fort with its stone gateways, and the Bhadrakali Temple beside its lake form the classic circuit.',
      'With an early start, travellers also add the Ramappa Temple at Palampet or the Kush Mahal inside the fort area. Warangal is a comfortable overnight stop if the plan includes Ramappa or the lakes outside the city.',
    ],
    tips: [
      'Start early to fit the fort, the temple and Bhadrakali into one day.',
      'The fort area involves walking over uneven stone.',
      'Ramappa Temple needs a separate drive east of the city, so plan it as an overnight trip.',
    ],
    attractions: ['thousand-pillar-temple', 'warangal-fort', 'bhadrakali-temple', 'kush-mahal'],
    related: ['warangal-to-hyderabad', 'hyderabad-to-bhadrachalam', 'hyderabad-to-vijayawada'],
    faqs: [
      {
        q: 'Can Warangal be covered in one day from Hyderabad?',
        a: 'Yes, the three main monuments fit into a long day, though adding Ramappa Temple usually means staying overnight.',
      },
      {
        q: 'Is Warangal suitable for a family day out?',
        a: 'Yes. The monuments are close together, and the Bhadrakali Temple lake area is an easy stop for children.',
      },
      {
        q: 'What should be booked in advance?',
        a: 'Nothing is compulsory for the monuments, but a vehicle for the full day is worth arranging so the circuit runs in one go.',
      },
    ],
  },
  {
    slug: 'warangal-to-hyderabad',
    from: 'Warangal',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Warangal to Hyderabad',
    summary:
      'The westward return from the Kakatiya country, with an easy option to stop at Yadagirigutta or Bhongir.',
    intro:
      'Returning west from Warangal to Hyderabad leaves room for a stop, since the drive is short by outstation standards. Many travellers break it at Bhongir fort or at Yadagirigutta.',
    body: [
      'The road west from Warangal is the same highway corridor used on the way out, which makes it easy to schedule a stop without adding much time. Bhongir\u2019s rock fort sits close to the route, and Yadagirigutta is a short detour before the city.',
      'Travellers who have spent the night in Warangal often leave after breakfast and reach Hyderabad by afternoon, leaving the evening free. Airport transfers on this route should still build in city traffic time.',
    ],
    tips: [
      'Bhongir fort is a quick stop if the day is not rushed.',
      'Yadagirigutta can be added before entering the city, but the temple queue can take time.',
      'Allow extra time for Hyderabad traffic on weekday evenings.',
    ],
    attractions: ['yadagirigutta', 'charminar', 'salar-jung-museum', 'birla-mandir'],
    related: ['hyderabad-to-warangal', 'hyderabad-to-bhadrachalam', 'hyderabad-to-vijayawada'],
    faqs: [
      {
        q: 'How early should we leave Warangal?',
        a: 'A morning departure after breakfast reaches Hyderabad comfortably by the afternoon, which leaves the evening free.',
      },
      {
        q: 'Is Yadagirigutta on the way back to Hyderabad?',
        a: 'It is a short detour from the highway corridor, and travellers often include it when the departure is early.',
      },
      {
        q: 'Can this trip end at the airport?',
        a: 'Yes. Keep extra time for the city approach, particularly on weekday evenings.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-tirupati',
    from: 'Hyderabad',
    to: 'Tirupati',
    state: 'andhra-pradesh',
    destinationSlug: 'tirupati',
    title: 'Hyderabad to Tirupati',
    summary:
      'South to the Tirumala hills, most often planned as an overnight pilgrimage with a darshan slot at the centre.',
    intro:
      'The Hyderabad to Tirupati drive runs south through Kurnool and Anantapur country into the Rayalaseema plains. Because darshan at Tirumala works around a booked slot, most travellers plan this as an overnight or two-day trip.',
    body: [
      'Tirupati is the base for Tirumala, and the drive from Hyderabad is long enough that the hill darshan is best planned for the day after arrival. Many travellers leave Hyderabad in the morning, check in at Tirupati, and go up the hill road for an evening or next-morning slot.',
      'On the way back, the temple towns around Tirupati make natural stops. Srikalahasti lies south of the city, Kanipakam is to the west, and Chandragiri fort is close enough to fit into a half-day.',
    ],
    tips: [
      'Fix the darshan slot first and build the road plan around it.',
      'Book accommodation in Tirupati rather than relying on walk-in rooms during festival periods.',
      'Keep the return day light if the darshan is early in the morning.',
    ],
    attractions: ['tirumala', 'kanipakam', 'govindaraja-temple', 'kapila-theertham'],
    related: ['tirupati-to-hyderabad', 'hyderabad-to-srisailam', 'hyderabad-to-vijayawada'],
    faqs: [
      {
        q: 'Can Hyderabad to Tirupati be done overnight?',
        a: 'Travellers do drive through the night for early slots, but most prefer a comfortable overnight stay in Tirupati before the darshan.',
      },
      {
        q: 'Which temples can be added to the trip?',
        a: 'Kanipakam, Srikalahasti, Srinivasa Mangapuram and Kapila Theertham are all within a short drive of Tirupati.',
      },
      {
        q: 'What vehicle suits a Tirupati pilgrimage?',
        a: 'A sedan for small families, an SUV for five to six passengers, and a larger vehicle for group pilgrimage travel.',
      },
    ],
  },
  {
    slug: 'tirupati-to-hyderabad',
    from: 'Tirupati',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Tirupati to Hyderabad',
    summary:
      'The return north from the Tirumala hills, often with a Srisailam or Kurnool-side stop on the way.',
    intro:
      'The drive back from Tirupati to Hyderabad follows the same Rayalaseema corridor north. If the darshan is finished early, the return can include a stop at Kanipakam or a break at Kurnool.',
    body: [
      'Most pilgrims leave Tirupati after the morning darshan and reach Hyderabad by evening, with a lunch stop on the highway. The route passes through Anantapur and Kurnool country, where the landscape is dry and open.',
      'Travellers with an extra day sometimes turn the return into a Srisailam leg, approaching the temple through the Nallamala forest from the Kurnool side. That converts a simple drop into a two-day pilgrimage circuit.',
    ],
    tips: [
      'Leaving Tirupati after the morning darshan usually means an evening arrival in Hyderabad.',
      'Highway breaks are concentrated around Anantapur and Kurnool.',
      'If Srisailam is to be added, keep a full extra day rather than squeezing it into the return.',
    ],
    attractions: ['charminar', 'golconda-fort', 'yadagirigutta', 'chilkur-balaji-temple'],
    related: ['hyderabad-to-tirupati', 'hyderabad-to-srisailam', 'tirupati-to-hyderabad'],
    faqs: [
      {
        q: 'Can the return be done after an early darshan?',
        a: 'Yes. Pilgrims who finish darshan in the morning usually reach Hyderabad by evening with a lunch stop on the way.',
      },
      {
        q: 'Is a Srisailam stop possible on the return?',
        a: 'It is, but only with an extra day, since the forest approach and the temple visit need their own time.',
      },
      {
        q: 'Are there food stops on this route?',
        a: 'Highway restaurants are concentrated around Anantapur and Kurnool, and the driver can plan a break at a convenient point.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-srisailam',
    from: 'Hyderabad',
    to: 'Srisailam',
    state: 'andhra-pradesh',
    destinationSlug: 'srisailam',
    title: 'Hyderabad to Srisailam',
    summary:
      'Into the Nallamala forest for the Mallikarjuna Jyotirlinga, the dam and Pathala Ganga.',
    intro:
      'Srisailam is reached through the Nallamala forest, either on the ghat road via Mannanur or on the longer route through Kurnool. The temple, the dam and the forest sites usually need two days.',
    body: [
      'The drive to Srisailam is as much a part of the trip as the temple. The Nallamala ghat road winds through forest, and the river appears below the temple town as you approach. Pathala Ganga leads down towards the Krishna, and the Srisailam dam sits upstream.',
      'Because the forest routes to Mallela Theertham and Akka Mahadevi Caves are slow, travellers usually stay a night in the temple town and spread the visit over two days. Yaganti and Mahanandi can be added on the Kurnool-side return.',
    ],
    tips: [
      'Forest stretches restrict night driving, so plan a daylight arrival.',
      'Keep a night in Srisailam if Mallela Theertham and Pathala Ganga are on the list.',
      'Yaganti and Mahanandi fit naturally on the Kurnool-side route.',
    ],
    attractions: [
      'mallikarjuna-swamy-temple',
      'bhramaramba-temple',
      'srisailam-dam',
      'pathala-ganga',
    ],
    related: ['srisailam-to-hyderabad', 'hyderabad-to-tirupati', 'hyderabad-to-kurnool'],
    faqs: [
      {
        q: 'Can Srisailam be visited in one day from Hyderabad?',
        a: 'It can be done, but it leaves no time for Pathala Ganga or Mallela Theertham, and the forest drive is tiring as a day return.',
      },
      {
        q: 'Is night driving allowed on the Srisailam ghat road?',
        a: 'Forest sections have restrictions at night, so arrivals should be planned in daylight.',
      },
      {
        q: 'What should be carried for the forest sections?',
        a: 'Water, snacks and any medication, since services are limited once inside the forest, and a light layer for early mornings.',
      },
    ],
  },
  {
    slug: 'srisailam-to-hyderabad',
    from: 'Srisailam',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Srisailam to Hyderabad',
    summary:
      'The forest road back to the city, with Yaganti, Mahanandi or the Kurnool route as options.',
    intro:
      'The return from Srisailam offers a choice: the direct forest ghat road back towards Hyderabad, or the longer Kurnool-side route that opens up Yaganti and Mahanandi.',
    body: [
      'Leaving Srisailam after the morning darshan, travellers usually take the forest road back with a stop at the Sakshi Ganapathi shrine on the way out. The route is scenic but slow, and the forest sections keep their own restrictions.',
      'Those with a second day often go via Kurnool instead, adding Yaganti and Mahanandi on the way. That route is longer but reaches Hyderabad through open country rather than forest.',
    ],
    tips: [
      'The Sakshi Ganapathi shrine is a traditional stop on the way out of Srisailam.',
      'The Kurnool-side route is longer but allows Yaganti and Mahanandi to be added.',
      'Start early so the forest stretch is covered well before dusk.',
    ],
    attractions: ['charminar', 'golconda-fort', 'statue-of-equality', 'ramoji-film-city'],
    related: ['hyderabad-to-srisailam', 'hyderabad-to-kurnool', 'srisailam-to-hyderabad'],
    faqs: [
      {
        q: 'Which route is better on the way back?',
        a: 'The forest ghat road is shorter, while the Kurnool route is longer but lets you add Yaganti and Mahanandi.',
      },
      {
        q: 'Can the return be done in a single day?',
        a: 'Yes, if you leave in the morning and drive through daylight hours without long stops.',
      },
      {
        q: 'Is the forest road suitable for small cars?',
        a: 'It is used by all vehicle types, but an SUV is more comfortable on the ghat sections and forest patches.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-mancherial',
    from: 'Hyderabad',
    to: 'Mancherial',
    state: 'telangana',
    destinationSlug: 'medaram',
    title: 'Hyderabad to Mancherial',
    summary:
      'North-east along the Godavari belt to the coal and forest country of Mancherial district.',
    intro:
      'Mancherial lies north-east of Hyderabad, on the road towards the Godavari and the forests of the northern districts. It is most often a corporate or family drop rather than a sightseeing trip in itself.',
    body: [
      'The drive from Hyderabad to Mancherial runs north-east through Karimnagar-side country, with the Godavari and its tributaries appearing as you approach the district. Mancherial is an industrial and administrative town, and most bookings on this route are point-to-point drops.',
      'For travellers with time, the surrounding district opens up quickly. The Kaleshwaram temples and the Medaram forest shrines lie in the wider Godavari belt, and Basara is a reasonable detour north for a temple visit.',
    ],
    tips: [
      'Most bookings on this route are one-way drops, so confirm the return plan in advance.',
      'The Godavari belt is hot for much of the year; morning departures are more comfortable.',
      'Temple and forest stops need a full extra day rather than a detour on the same drive.',
    ],
    attractions: ['kaleshwaram-temple', 'sammakka-temple', 'gnana-saraswati-temple', 'ramappa-temple'],
    related: ['mancherial-to-hyderabad', 'hyderabad-to-warangal', 'hyderabad-to-bhadrachalam'],
    faqs: [
      {
        q: 'Is this a sightseeing route?',
        a: 'Not usually. Most travellers use it for point-to-point drops, with temple and forest stops added only when there is an extra day.',
      },
      {
        q: 'Can the return be arranged on the same day?',
        a: 'It is possible for a drop and return, but the driving day is long; an overnight stay is more comfortable.',
      },
      {
        q: 'Which temples are closest to Mancherial?',
        a: 'Kaleshwaram and the Medaram shrines are in the wider Godavari belt, and Basara is a longer detour north.',
      },
    ],
  },
  {
    slug: 'mancherial-to-hyderabad',
    from: 'Mancherial',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Mancherial to Hyderabad',
    summary:
      'The south-west return from the Godavari belt to the city, typically a direct drop with a Karimnagar break.',
    intro:
      'The return from Mancherial to Hyderabad is a straightforward run south-west. Most travellers take it as a direct drop, with a break at Karimnagar or a temple stop at Vemulawada if the day allows.',
    body: [
      'Leaving Mancherial in the morning brings you into Hyderabad by afternoon. The route passes through the Karimnagar belt, where highway services are available, and then joins the main corridor into the city.',
      'Vemulawada and Kondagattu are close enough to the route to be added on a longer day, and travellers coming from the Godavari forests often combine the return with a temple visit before reaching Hyderabad.',
    ],
    tips: [
      'Morning departures avoid the Hyderabad evening peak.',
      'Vemulawada can be added if the departure is early.',
      'Airport drops need extra buffer once inside the city.',
    ],
    attractions: ['charminar', 'birla-mandir', 'chilkur-balaji-temple', 'ntr-gardens'],
    related: ['hyderabad-to-mancherial', 'hyderabad-to-warangal', 'hyderabad-to-bhadrachalam'],
    faqs: [
      {
        q: 'How early should we leave Mancherial?',
        a: 'A morning departure reaches Hyderabad by afternoon and avoids the evening traffic build-up.',
      },
      {
        q: 'Can Vemulawada be included?',
        a: 'It can be added if the day starts early, since the temple town is off the main corridor and needs its own time.',
      },
      {
        q: 'Can the drop be at the airport?',
        a: 'Yes, airport transfers are common on this route, with extra time allowed for city traffic.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-rajahmundry',
    from: 'Hyderabad',
    to: 'Rajahmundry',
    state: 'andhra-pradesh',
    destinationSlug: 'annavaram',
    title: 'Hyderabad to Rajahmundry',
    summary:
      'East to the Godavari, a long drive that pairs naturally with Annavaram and the delta temple towns.',
    intro:
      'Rajahmundry sits on the Godavari in East Godavari district, at the head of the delta. The drive from Hyderabad is long, so it is usually planned as an overnight trip.',
    body: [
      'The route east crosses the Telangana plateau and drops into the Godavari plains. Rajahmundry is the gateway to the delta, with the river ghats, the Godavari bridge and the boat routes towards Papikondalu starting from around here.',
      'Annavaram is on the way and is the most common stop, while Draksharamam and Dwaraka Tirumala sit within the wider delta. Travellers going on to the Konaseema backwaters or Antarvedi usually stay overnight in Rajahmundry.',
    ],
    tips: [
      'Plan an overnight stay; the drive is too long for a comfortable day return.',
      'Annavaram is the natural stop on the way.',
      'Boat services towards Papikondalu depend on the season and river conditions.',
    ],
    attractions: ['satyanarayana-swamy-temple', 'pampa-river', 'draksharamam', 'antarvedi'],
    related: ['rajahmundry-to-hyderabad', 'hyderabad-to-vijayawada', 'hyderabad-to-bhadrachalam'],
    faqs: [
      {
        q: 'Can Rajahmundry be done as a day trip?',
        a: 'It is too far for a comfortable day return; an overnight stay is the usual plan.',
      },
      {
        q: 'What is worth stopping for on the way?',
        a: 'Annavaram is the most common stop, and the delta temple towns can be added with an extra day.',
      },
      {
        q: 'Are Papikondalu boats booked in advance?',
        a: 'Boat services have limited seats and seasonal schedules, so confirm availability before fixing travel dates.',
      },
    ],
  },
  {
    slug: 'rajahmundry-to-hyderabad',
    from: 'Rajahmundry',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Rajahmundry to Hyderabad',
    summary:
      'The long westward return from the Godavari delta, best done after an early start.',
    intro:
      'Returning from Rajahmundry to Hyderabad is a full day on the road. An early start and a planned lunch break make the difference, and the Godavari ghats are worth a look before leaving.',
    body: [
      'The drive west leaves the delta and climbs back onto the plateau. Travellers usually leave after an early breakfast and stop around the midpoint for lunch, reaching Hyderabad in the evening.',
      'If the schedule allows, Annavaram makes a natural break on the return, and Vijayawada is an option for an overnight stop if the trip is being split.',
    ],
    tips: [
      'Leave early; this is one of the longer return runs in the region.',
      'Annavaram is the most convenient stop for a temple break.',
      'If the day runs late, Vijayawada is the sensible place to break the journey.',
    ],
    attractions: ['charminar', 'golconda-fort', 'hussain-sagar', 'salar-jung-museum'],
    related: ['hyderabad-to-rajahmundry', 'hyderabad-to-vijayawada', 'hyderabad-to-warangal'],
    faqs: [
      {
        q: 'How many breaks should be planned?',
        a: 'One proper lunch stop and a couple of short breaks is usual; the driver can plan these around highway services.',
      },
      {
        q: 'Is an overnight break recommended?',
        a: 'If the departure is late in the day, breaking at Vijayawada is more comfortable than driving through the night.',
      },
      {
        q: 'Can the drop be at the airport?',
        a: 'Yes, but allow extra time for city traffic on arrival.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-bangalore',
    from: 'Hyderabad',
    to: 'Bangalore',
    state: 'karnataka',
    destinationSlug: 'hampi',
    title: 'Hyderabad to Bangalore',
    summary:
      'South across the Deccan to Bengaluru, a long intercity run usually done as a direct drop.',
    intro:
      'The Hyderabad to Bangalore drive is one of the longest common intercity runs from the city, crossing the Deccan plateau south through Anantapur and Kurnool country and into Karnataka.',
    body: [
      'Most bookings on this route are direct drops, either to the city or to Kempegowda airport. The drive is on highway for the greater part, with services concentrated around Anantapur and Chikkaballapur.',
      'Travellers with time sometimes break the journey in Karnataka\u2019s heritage country, with Hampi and the Kolar temples as the usual additions. Those stops turn a single drive into a two or three-day trip.',
    ],
    tips: [
      'This is a long drive; plan a proper lunch break and avoid a late departure.',
      'Hampi and the Kolar belt can be added with extra days, but not as a same-drive detour.',
      'Confirm whether the drop is in the city or at the airport, since the approach differs.',
    ],
    attractions: ['vijaya-vittala-temple', 'virupaksha-temple', 'lotus-mahal', 'matanga-hill'],
    related: ['bangalore-to-hyderabad', 'hyderabad-to-tirupati', 'hyderabad-to-kurnool'],
    faqs: [
      {
        q: 'Can this be done in a single day?',
        a: 'It is a long day of driving. Many travellers prefer to break it or to travel overnight with a rested driver.',
      },
      {
        q: 'Is Hampi on the way to Bangalore?',
        a: 'Not directly. Hampi needs its own detour and at least a night, so it is a separate trip rather than a roadside stop.',
      },
      {
        q: 'Which vehicle is best for this route?',
        a: 'An SUV or a comfortable sedan is usual for the distance; larger groups should consider a bigger vehicle for legroom.',
      },
    ],
  },
  {
    slug: 'bangalore-to-hyderabad',
    from: 'Bangalore',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Bangalore to Hyderabad',
    summary:
      'The northward run back across the plateau, with Anantapur country along the way.',
    intro:
      'Driving north from Bangalore to Hyderabad crosses the Karnataka plateau and into Rayalaseema before reaching the city. It is a full-day run, and the timing of the departure matters.',
    body: [
      'Leaving Bengaluru early avoids the city\u2019s morning congestion and puts the highway miles behind before the heat builds. The route passes through Chikkaballapur and Anantapur country, with services at intervals along the way.',
      'Arrivals into Hyderabad are best planned for the afternoon, before the evening peak. Travellers continuing to Tirupati or Srisailam often break here rather than pushing on.',
    ],
    tips: [
      'Leave Bengaluru early to clear the city before the traffic builds.',
      'Plan a lunch stop around the Anantapur stretch.',
      'If continuing to Tirupati, stay overnight in Hyderabad rather than driving on.',
    ],
    attractions: ['charminar', 'golconda-fort', 'yadagirigutta', 'ramoji-film-city'],
    related: ['hyderabad-to-bangalore', 'hyderabad-to-kurnool', 'hyderabad-to-tirupati'],
    faqs: [
      {
        q: 'What time should we leave Bangalore?',
        a: 'An early morning departure clears the city and gives a comfortable arrival in Hyderabad by afternoon.',
      },
      {
        q: 'Are there places to stop on the way?',
        a: 'Highway services are available at intervals, and Anantapur is the usual midpoint for a proper break.',
      },
      {
        q: 'Can this route continue to Tirupati?',
        a: 'It can, but the combined drive is very long; an overnight halt in Hyderabad is the sensible option.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-kurnool',
    from: 'Hyderabad',
    to: 'Kurnool',
    state: 'andhra-pradesh',
    destinationSlug: 'yaganti',
    title: 'Hyderabad to Kurnool',
    summary:
      'South to the Rayalaseema gateway for Yaganti, Mahanandi, Mantralayam and Srisailam.',
    intro:
      'Kurnool is the southern gateway to Rayalaseema and the natural base for Yaganti, Mahanandi, Mantralayam and the Kurnool-side approach to Srisailam.',
    body: [
      'The drive south from Hyderabad to Kurnool crosses the open plains of the Deccan and reaches the Tungabhadra country. Kurnool itself is a busy district town, but its value for travellers is as a base for the temple circuit around it.',
      'Yaganti and Mahanandi lie to the west in the Erramala hills, Mantralayam is on the Tungabhadra to the north, and the Srisailam forest road begins south of the town. Two days in Kurnool covers the circuit comfortably.',
    ],
    tips: [
      'Plan two days if Yaganti, Mahanandi and Mantralayam are all on the list.',
      'The Erramala hills are dry and hot; early starts are more comfortable.',
      'Kurnool is a practical overnight stop before the Srisailam forest road.',
    ],
    attractions: ['uma-maheshwara-temple', 'pushkarini', 'mahanandi', 'raghavendra-swamy-matha'],
    related: ['kurnool-to-hyderabad', 'hyderabad-to-srisailam', 'hyderabad-to-tirupati'],
    faqs: [
      {
        q: 'Why travel to Kurnool?',
        a: 'It is the base for the Yaganti, Mahanandi and Mantralayam temple circuit and for the Kurnool-side approach to Srisailam.',
      },
      {
        q: 'Can the circuit be done in one day?',
        a: 'It is too much for one day. Two days allows the temples and the hill roads without rushing.',
      },
      {
        q: 'Is Kurnool on the way to Tirupati?',
        a: 'It lies on the corridor towards Anantapur and Tirupati, so it can be a break on that longer route.',
      },
    ],
  },
  {
    slug: 'kurnool-to-hyderabad',
    from: 'Kurnool',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Kurnool to Hyderabad',
    summary:
      'The northward return from Rayalaseema, with Mantralayam or Srisailam as optional additions.',
    intro:
      'The return from Kurnool to Hyderabad is a straightforward run north. Travellers coming off the temple circuit often leave after a morning darshan and reach the city by evening.',
    body: [
      'The road north crosses the same open plains, with services at intervals. Most travellers leave Kurnool after visiting the temples and reach Hyderabad in the evening, avoiding the need for an overnight stop.',
      'If Mantralayam is included, the return can start from there instead, crossing the Tungabhadra. Those coming from Srisailam usually join this route at Kurnool after the forest drive.',
    ],
    tips: [
      'Leave after the morning temple visit to reach Hyderabad by evening.',
      'Mantralayam departures cross the Tungabhadra, so plan the river crossing into the day.',
      'Allow extra time for the Hyderabad approach on weekdays.',
    ],
    attractions: ['charminar', 'chowmahalla-palace', 'golconda-fort', 'lumbini-park'],
    related: ['hyderabad-to-kurnool', 'hyderabad-to-srisailam', 'hyderabad-to-tirupati'],
    faqs: [
      {
        q: 'Can this be done after a morning temple visit?',
        a: 'Yes. Leaving Kurnool after the morning darshan usually means an evening arrival in Hyderabad.',
      },
      {
        q: 'Can we start from Mantralayam instead?',
        a: 'Yes, Mantralayam departures join the same corridor, though the river crossing should be planned into the day.',
      },
      {
        q: 'Is there anywhere to stop on the way?',
        a: 'Highway services are available at intervals, and the driver can plan a break around them.',
      },
    ],
  },
  {
    slug: 'hyderabad-to-khammam',
    from: 'Hyderabad',
    to: 'Khammam',
    state: 'telangana',
    destinationSlug: 'bhadrachalam',
    title: 'Hyderabad to Khammam',
    summary:
      'South-east to the Khammam plains, a common corporate and family drop on the Godavari side.',
    intro:
      'Khammam lies south-east of Hyderabad, on the road towards the Godavari districts. Most trips are point-to-point drops, with Bhadrachalam and the forest temples as the sightseeing extension.',
    body: [
      'The drive to Khammam crosses the Telangana plains and enters the cotton and chilli country of the south-east. The town is a district headquarters, and bookings on this route are usually direct drops for work or family visits.',
      'With an extra day, the route extends naturally to Bhadrachalam on the Godavari and to the Kaleshwaram temples. Those stops need their own time, so they work better as an overnight trip than as detours on a drop.',
    ],
    tips: [
      'Most bookings are one-way drops; confirm the return plan early.',
      'Bhadrachalam and Kaleshwaram need a separate day rather than a quick detour.',
      'The route is hot through the summer months, so morning travel is easier.',
    ],
    attractions: ['sita-ramachandra-swamy-temple', 'parnasala', 'kaleshwaram-temple', 'bogatha-waterfalls'],
    related: ['khammam-to-hyderabad', 'hyderabad-to-warangal', 'hyderabad-to-vijayawada'],
    faqs: [
      {
        q: 'Is Khammam a tourist destination?',
        a: 'It is mainly a working town, but it is a useful base for Bhadrachalam and the Godavari forest country.',
      },
      {
        q: 'Can Bhadrachalam be added to the trip?',
        a: 'Yes, with an extra day. The temple town and its riverfront deserve more than a passing stop.',
      },
      {
        q: 'Is a day return practical?',
        a: 'For a drop it is possible, but the driving day is long. An overnight stay is more comfortable.',
      },
    ],
  },
  {
    slug: 'khammam-to-hyderabad',
    from: 'Khammam',
    to: 'Hyderabad',
    state: 'telangana',
    destinationSlug: 'hyderabad',
    title: 'Khammam to Hyderabad',
    summary:
      'The north-west return from the Khammam plains to the city, usually a direct drop.',
    intro:
      'The return from Khammam to Hyderabad is a direct run north-west on the highway corridor. Leaving in the morning brings you into the city well before the evening peak.',
    body: [
      'Most travellers on this route are returning from work or family visits, so the trip is scheduled around a single departure. The highway corridor is good, with services at intervals, and the drive is straightforward outside city hours.',
      'If time allows, Warangal is close enough to be added for the Kakatiya monuments, though that turns the day into a sightseeing trip rather than a drop.',
    ],
    tips: [
      'Morning departures reach Hyderabad by afternoon.',
      'Warangal can be added for the monuments if there is a full day.',
      'Allow extra time for the city approach on weekday evenings.',
    ],
    attractions: ['charminar', 'birla-mandir', 'golconda-fort', 'ntr-gardens'],
    related: ['hyderabad-to-khammam', 'hyderabad-to-warangal', 'hyderabad-to-vijayawada'],
    faqs: [
      {
        q: 'How early should we leave Khammam?',
        a: 'A morning departure reaches Hyderabad by afternoon and avoids the worst of the city traffic.',
      },
      {
        q: 'Can Warangal be included?',
        a: 'It can be added as a stop, but the monuments need a few hours, so the day becomes a sightseeing trip rather than a drop.',
      },
      {
        q: 'Can the drop be at the airport?',
        a: 'Yes, with extra time allowed for the city approach.',
      },
    ],
  },
]

export function getRoute(slug) {
  return routes.find((route) => route.slug === slug)
}
