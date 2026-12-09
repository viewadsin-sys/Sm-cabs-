export const imageLibrary = {
  'temple-gopuram': {
    src: '/images/temple-gopuram.jpg',
    alt: 'Dravidian temple gopuram tower lit by golden evening light',
  },
  'temple-corridor': {
    src: '/images/temple-corridor.jpg',
    alt: 'Carved stone corridor of a South Indian temple with glowing oil lamps',
  },
  'hills-misty': {
    src: '/images/hills-misty.jpg',
    alt: 'Misty layered hill ridges of the Eastern Ghats at sunrise',
  },
  'beach-coast': {
    src: '/images/beach-coast.jpg',
    alt: 'Palm-fringed southern Indian beach with calm evening surf',
  },
  'waterfall-forest': {
    src: '/images/waterfall-forest.jpg',
    alt: 'Forest waterfall cascading over dark rocks into a clear pool',
  },
  'fort-ruins': {
    src: '/images/fort-ruins.jpg',
    alt: 'Weathered granite walls and arches of a historic Indian fort',
  },
  'river-ghat': {
    src: '/images/river-ghat.jpg',
    alt: 'Wide river with stone bathing ghats at soft sunrise',
  },
  'cave-shrine': {
    src: '/images/cave-shrine.jpg',
    alt: 'Natural rock arch of a cave shrine with daylight streaming inside',
  },
  'city-street': {
    src: '/images/city-street.jpg',
    alt: 'South Indian city street at dusk with a temple tower behind',
  },
  'cab-suv': {
    src: '/images/cab-suv.jpg',
    alt: 'Clean white SUV cab parked at a scenic highway viewpoint',
  },
  'hero-highway': {
    src: '/images/hero-highway.jpg',
    alt: 'Winding highway through emerald hills of South India at sunrise',
  },
  plantation: {
    src: '/images/plantation.jpg',
    alt: 'Shaded coffee plantation rows in the misty South Indian hills',
  },
}

const CATEGORY_GALLERY = {
  temple: ['temple-gopuram', 'temple-corridor', 'river-ghat', 'city-street', 'fort-ruins'],
  pilgrimage: ['temple-gopuram', 'temple-corridor', 'river-ghat', 'hills-misty', 'city-street'],
  beach: ['beach-coast', 'plantation', 'river-ghat', 'city-street', 'waterfall-forest'],
  waterfall: ['waterfall-forest', 'hills-misty', 'plantation', 'cave-shrine', 'river-ghat'],
  hill: ['hills-misty', 'plantation', 'waterfall-forest', 'cave-shrine', 'hero-highway'],
  fort: ['fort-ruins', 'city-street', 'temple-corridor', 'hills-misty', 'temple-gopuram'],
  heritage: ['fort-ruins', 'temple-corridor', 'temple-gopuram', 'city-street', 'river-ghat'],
  lake: ['river-ghat', 'hills-misty', 'plantation', 'waterfall-forest', 'beach-coast'],
  cave: ['cave-shrine', 'hills-misty', 'waterfall-forest', 'temple-corridor', 'river-ghat'],
  museum: ['city-street', 'fort-ruins', 'temple-corridor', 'plantation', 'temple-gopuram'],
  city: ['city-street', 'temple-gopuram', 'river-ghat', 'fort-ruins', 'plantation'],
  viewpoint: ['hills-misty', 'hero-highway', 'waterfall-forest', 'river-ghat', 'plantation'],
  nature: ['plantation', 'waterfall-forest', 'hills-misty', 'cave-shrine', 'beach-coast'],
}

function hash(value) {
  let h = 0
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) % 1000003
  }
  return h
}

/**
 * Returns a deterministic gallery for a place, starting from imagery that
 * matches its category so pages do not look identical.
 */
export function galleryFor(category, seed, placeName, count = 5) {
  const pool = CATEGORY_GALLERY[category] || CATEGORY_GALLERY.city
  const offset = hash(seed || placeName || 'seed') % pool.length
  const rotated = [...pool.slice(offset), ...pool.slice(0, offset)]
  const keys = rotated.slice(0, Math.min(count, rotated.length))

  return keys.map((key) => {
    const image = imageLibrary[key]
    return {
      key,
      src: image.src,
      alt: `${image.alt} — travel guide image for ${placeName}`,
    }
  })
}
