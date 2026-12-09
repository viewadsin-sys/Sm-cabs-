export const categories = {
  temple: { label: 'Temple', filter: 'Temples' },
  pilgrimage: { label: 'Pilgrimage', filter: 'Pilgrimage' },
  beach: { label: 'Beach', filter: 'Beaches' },
  waterfall: { label: 'Waterfall', filter: 'Waterfalls' },
  hill: { label: 'Hill Station', filter: 'Hill Stations' },
  fort: { label: 'Fort', filter: 'Forts' },
  heritage: { label: 'Heritage', filter: 'Heritage Sites' },
  lake: { label: 'Lake & River', filter: 'Lakes & Rivers' },
  cave: { label: 'Cave', filter: 'Caves' },
  museum: { label: 'Museum', filter: 'Museums' },
  city: { label: 'City', filter: 'Cities' },
  viewpoint: { label: 'Viewpoint', filter: 'Viewpoints' },
  nature: { label: 'Nature', filter: 'Nature' },
}

export function categoryLabel(category) {
  return categories[category]?.label || 'Destination'
}

export const categoryFilters = Object.entries(categories).map(([key, value]) => ({
  key,
  label: value.filter,
}))
