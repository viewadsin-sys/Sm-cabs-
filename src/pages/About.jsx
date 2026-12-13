import {
  ArrowRight,
  Car,
  ChevronRight,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Route as RouteIcon,
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { company, waLink, defaultEnquiry } from '../config/company.js'
import { destinationPaths, statePaths } from '../data/links.js'

const heroImage = '/images/about-hero-indian-highway.webp'
const ctaImage = '/images/sm-cabs-and-tours-hyderabad-outstation-cab.webp'

const services = [
  {
    tag: 'Service 01',
    title: 'Local Cabs',
    text: 'Explore convenient cab booking options for local travel, city visits, appointments and everyday transportation requirements.',
    image: '/images/local-cab-service-hyderabad-city.webp',
    alt: 'White sedan cab on a city road with modern buildings behind it',
    cta: 'Enquire about local cabs',
  },
  {
    tag: 'Service 02',
    title: 'Outstation Trips',
    text: 'Plan journeys from Hyderabad to popular destinations across Telangana, Andhra Pradesh and South India.',
    image: '/images/outstation-trip-scenic-indian-highway.webp',
    alt: 'Premium white SUV on a wide scenic Indian highway with palm trees',
    cta: 'Enquire about outstation trips',
  },
  {
    tag: 'Service 03',
    title: 'Airport Transfers',
    text: 'Enquire about airport pickup and drop-off arrangements for your travel schedule and transportation requirements.',
    image: '/images/airport-transfer-premium-car.webp',
    alt: 'Black sedan parked outside a modern glass airport terminal entrance',
    cta: 'Enquire about airport transfers',
  },
  {
    tag: 'Service 04',
    title: 'Pilgrimage Tours',
    text: 'Plan spiritual journeys to popular temple destinations such as Tirupati, Srisailam, Srikalahasti, Mantralayam and Yadagirigutta.',
    image: '/images/srikalahasti-temple-tour.webp',
    alt: 'Ancient South Indian temple entrance with a tall white gopuram and lamp pillars',
    cta: 'Enquire about pilgrimage tours',
  },
  {
    tag: 'Service 05',
    title: 'Holiday Packages',
    text: 'Explore holiday travel possibilities, sightseeing destinations and multi-day journeys with your preferred itinerary.',
    image: '/images/araku-valley-tour-destination.webp',
    alt: 'Green coffee plantation hills with light mist in a South Indian valley',
    cta: 'Enquire about holiday packages',
  },
]

const whyUs = [
  {
    icon: MessageCircle,
    title: 'Convenient WhatsApp Enquiries',
    text: 'Share your travel details and discuss your requirements directly through WhatsApp.',
  },
  {
    icon: Layers,
    title: 'Multiple Travel Options',
    text: 'Enquire about local cabs, outstation trips, airport transfers, pilgrimage tours and holidays.',
  },
  {
    icon: RouteIcon,
    title: 'Flexible Journey Planning',
    text: 'Discuss your preferred destinations, dates and travel itinerary.',
  },
  {
    icon: Car,
    title: 'Vehicle Preferences',
    text: 'Specify Mini, Sedan, SUV Ertiga, Innova Crysta, Tempo Traveller or Bus as your preferred category, subject to availability.',
  },
  {
    icon: MapPin,
    title: 'Popular Destination Coverage',
    text: 'Plan journeys to destinations across Telangana, Andhra Pradesh and South India.',
  },
  {
    icon: Phone,
    title: 'Simple Booking Communication',
    text: 'Discuss fares, vehicle availability, pickup details and booking confirmation directly with our team.',
  },
]

const states = [
  {
    name: 'Andhra Pradesh',
    image: '/images/hyderabad-to-tirupati-cab-service.webp',
    alt: 'South Indian temple gopuram against a blue sky',
    places: [
      'Tirupati',
      'Srisailam',
      'Srikalahasti',
      'Araku Valley',
      'Vijayawada',
      'Mantralayam',
      'Annavaram',
      'Mahanandi',
    ],
  },
  {
    name: 'Telangana',
    image: '/images/hyderabad-sightseeing-tour.webp',
    alt: 'Historic monument with four tall minarets and large arches in Hyderabad',
    places: [
      'Hyderabad',
      'Yadagirigutta',
      'Warangal',
      'Bhadrachalam',
      'Basara',
      'Vemulawada',
      'Vikarabad',
      'Medaram',
    ],
  },
  {
    name: 'Karnataka',
    image: '/images/hampi-karnataka-travel-destination.webp',
    alt: 'Ancient stone temple ruins with carved pillars and boulders at Hampi',
    places: ['Hampi', 'Gokarna', 'Udupi', 'Murudeshwar', 'Karkala'],
  },
  {
    name: 'Tamil Nadu',
    image: '/images/madurai-tamil-nadu-temple.webp',
    alt: 'Tall colourful South Indian temple tower with painted sculptures',
    places: ['Madurai', 'Kanyakumari', 'Kanchipuram', 'Tiruvannamalai', 'Thanjavur', 'Kumbakonam'],
  },
  {
    name: 'Kerala',
    image: '/images/kerala-backwaters-travel-destination.webp',
    alt: 'Traditional wooden houseboat on calm backwaters lined with palm trees',
    places: ['Kottayam', 'Kumarakom', 'Thrissur', 'Athirappilly', 'Sabarimala', 'Ananthapadmanabha'],
  },
]

const steps = [
  {
    number: '01',
    title: 'Share Your Travel Details.',
    text: 'Tell us your pickup location, destination, travel date, passenger count and preferred vehicle.',
  },
  {
    number: '02',
    title: 'Connect Through WhatsApp.',
    text: 'Discuss your travel requirements, vehicle availability and estimated fare directly with our team.',
  },
  {
    number: '03',
    title: 'Confirm Your Journey.',
    text: 'Review your travel arrangements and confirm your booking once all details have been agreed upon.',
  },
]

function SectionHeading({ label, title, intro, light = false, className = '' }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`section-label ${light ? 'text-orange' : ''}`}>{label}</p>
      <h2 className={`mt-3 display-title ${light ? 'text-white' : ''}`}>{title}</h2>
      {intro && (
        <p className={`mt-4 text-[15px] leading-relaxed sm:text-base ${light ? 'text-white/75' : 'text-slate'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}

export default function About() {
  return (
    <>
      {/* Section 01: About hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <img
          src={heroImage}
          alt="Premium white SUV on a scenic Indian highway at golden hour"
          width="1248"
          height="832"
          fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/92 to-navy/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />

        <div className="container-x pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24">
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
              <li className="text-white/85">About Us</li>
            </ol>
          </nav>

          <div className="mt-12 max-w-2xl sm:mt-16">
            <p
              className="animate-fade-up text-[11px] font-semibold uppercase tracking-[0.22em] text-orange"
              style={{ animationDelay: '60ms' }}
            >
              About SM Cabs &amp; Tours
            </p>

            <h1
              className="animate-fade-up mt-4 font-display text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[60px]"
              style={{ animationDelay: '130ms' }}
            >
              Your Journey, Our Responsibility.
            </h1>

            <div
              className="animate-fade-up mt-6 h-[3px] w-16 rounded-full bg-orange"
              style={{ animationDelay: '200ms' }}
            />

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-[17px]"
              style={{ animationDelay: '260ms' }}
            >
              At SM Cabs &amp; Tours, we believe every journey begins with a good travel plan. From local cab
              services and outstation trips to airport transfers, pilgrimage tours and holiday packages, we
              help travellers plan journeys that matter.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '330ms' }}
            >
              <a href="/#services" className="btn-primary">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waLink(defaultEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Who we are */}
      <section id="who-we-are" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="section-label">Who We Are</p>
            <h2 className="mt-3 display-title">Making Every Journey Easier to Plan</h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate sm:text-base">
              <p>
                SM Cabs &amp; Tours is a travel and cab booking service focused on helping individuals,
                families and groups plan journeys across Hyderabad, Telangana, Andhra Pradesh and other
                popular destinations in South India.
              </p>
              <p>
                We understand that every traveller has different needs. Whether it is a local journey, an
                airport transfer, a pilgrimage visit, an outstation trip or a family holiday, we help you
                explore convenient travel arrangements.
              </p>
              <p>
                Our services cover local cabs, outstation trips, airport transfers, pilgrimage tours and
                holiday packages.
              </p>
              <p>
                With a simple enquiry process and direct WhatsApp communication, we make it easier to discuss
                your travel requirements and plan your next journey.
              </p>
            </div>

            <a href="/#services" className="btn-navy mt-8">
              Discover Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="overflow-hidden rounded-[28px] border border-navy/10">
              <img
                src="/images/about-travellers-road-trip-hyderabad.webp"
                alt="Family of four inside a car looking out at green hills during a road trip"
                width="1184"
                height="880"
                loading="lazy"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-navy px-5 py-4 shadow-xl sm:left-8 sm:right-auto sm:max-w-xs">
              <p className="font-display text-sm font-bold text-white">Your Journey, Our Responsibility.</p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/65">
                Travel enquiries across Hyderabad, Telangana, Andhra Pradesh and South India.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 03: Our services */}
      <section id="services" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="What We Do"
              title="Travel Services Designed Around Your Journey"
              intro="From everyday transportation to memorable holidays, explore travel options for different journey requirements with SM Cabs & Tours."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => (
              <Reveal
                key={service.title}
                delay={index * 60}
                className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
              >
                <article className="zoom-parent group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition duration-300 hover:shadow-[0_24px_50px_-30px_rgba(2,34,90,0.45)]">
                  <div className="overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-52 w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-56"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                      {service.tag}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy sm:text-xl">{service.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{service.text}</p>
                    <a
                      href={waLink(
                        `Hello SM Cabs and Tours, I would like to enquire about ${service.title.toLowerCase()}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition hover:gap-2.5 hover:text-navy"
                    >
                      {service.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <p className="mt-8 text-sm leading-relaxed text-slate">
              Planning a city journey? Read about our{' '}
              <a
                href="/local-cab-services-hyderabad"
                className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:text-navy"
              >
                local cab services in Hyderabad
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 04: Mission and vision */}
      <section id="mission" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <p className="section-label">Our Purpose</p>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Reveal delay={60}>
              <article className="relative h-full overflow-hidden rounded-[28px] bg-navy p-8 sm:p-10">
                <span className="absolute right-8 top-8 h-14 w-14 rounded-full border border-orange/40" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-orange">Our Mission</p>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-white sm:text-[28px]">
                  Making Travel Planning Simple and Convenient.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-white/75">
                  Our mission is to simplify the way people plan their journeys by providing convenient travel
                  enquiry options and customer-focused communication.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                  We aim to understand each traveller&apos;s requirements and help them discuss suitable
                  arrangements for their destination, schedule and preferred vehicle category.
                </p>
              </article>
            </Reveal>

            <Reveal delay={140}>
              <article className="relative h-full overflow-hidden rounded-[28px] border border-navy/10 bg-mist p-8 sm:p-10">
                <span className="absolute right-8 top-8 h-14 w-14 rounded-full border border-navy/15" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-blue">Our Vision</p>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug text-navy sm:text-[28px]">
                  Becoming a Trusted Travel Partner.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-slate">
                  Our vision is to build SM Cabs &amp; Tours into a trusted travel partner for individuals,
                  families and groups exploring destinations across South India.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-slate">
                  We aspire to make travel planning more accessible through convenient booking enquiries,
                  clear communication and travel options suited to different requirements.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 05: Why choose us */}
      <section id="why-us" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="The SM Cabs & Tours Difference"
              title="Your Travel Plans Deserve the Right Attention"
              intro="Every journey is different. We focus on understanding your travel requirements so you can discuss suitable arrangements for your next trip."
            />
          </Reveal>

          <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={index * 50}>
                  <div className="group">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-navy/12 bg-white text-orange transition group-hover:border-orange/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{item.text}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section 06: Destinations we cover */}
      <section id="destinations" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Explore With Us"
              title="Discover Beautiful Destinations Across South India"
              intro="From spiritual destinations and historical landmarks to scenic hill stations and relaxing holiday locations, explore places you can plan to visit with SM Cabs & Tours."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {states.map((state, index) => (
              <Reveal
                key={state.name}
                delay={index * 60}
                className={index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <article className="zoom-parent group relative h-72 overflow-hidden rounded-3xl sm:h-80">
                  <a
                    href={statePaths[state.name]}
                    className="block h-full"
                    aria-label={`Explore ${state.name} destinations`}
                  >
                    <img
                      src={state.image}
                      alt={state.alt}
                      width="1184"
                      height="880"
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
                  </a>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-display text-lg font-extrabold text-orange sm:text-xl">
                      <a href={statePaths[state.name]} className="transition hover:text-white">
                        {state.name}
                      </a>
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {state.places.map((place) => (
                        <li key={place}>
                          <a
                            href={destinationPaths[place]}
                            className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm transition hover:border-orange/60 hover:text-white"
                          >
                            {place}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <p className="mt-8 text-center text-[13px] leading-relaxed text-slate">
              Destinations shown are places you can enquire about. Travel arrangements are confirmed at the
              time of booking.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 07: How we help you plan */}
      <section id="how-it-works" className="scroll-mt-24 bg-mist py-16 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              label="Simple Booking Process"
              title="From Travel Enquiry to Journey Confirmation"
            />
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute left-[27px] top-0 hidden h-full w-px bg-navy/12 md:left-0 md:top-7 md:h-px md:w-full md:bg-navy/12 lg:block" />

            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <li className="relative flex gap-5 md:block">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-mist bg-orange font-display text-base font-extrabold text-white">
                      {step.number}
                    </span>
                    <div className="md:mt-6">
                      <h3 className="font-display text-lg font-bold text-navy sm:text-xl">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={120}>
            <div className="mt-12 text-center">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-navy">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Start Your Booking Enquiry
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 08: Final CTA */}
      <section id="contact" className="scroll-mt-24 relative isolate overflow-hidden bg-navy">
        <img
          src={ctaImage}
          alt="White SUV cab on a highway through green hills at sunrise"
          width="1392"
          height="752"
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-navy/88" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/70 to-navy/40" />

        <div className="container-x py-16 sm:py-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="section-label">Let&apos;s Plan Your Next Journey</p>
            <h2 className="mt-3 font-display text-[28px] font-extrabold leading-tight text-white sm:text-[36px] lg:text-[42px]">
              Your Next Journey Starts With Us.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/80 sm:text-base">
              Whether it is a local journey, airport transfer, pilgrimage visit, outstation trip or holiday,
              share your travel requirements with SM Cabs &amp; Tours.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70 sm:text-base">
              Let&apos;s make your next journey easier to plan.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={waLink(defaultEnquiry)} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Your Cab on WhatsApp
              </a>
              <a href="/#services" className="btn-light">
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <a
              href={company.phoneHref}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-orange"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
