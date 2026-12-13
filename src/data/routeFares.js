// Starting fares from the owner for the Hyderabad to city journeys.
// The cards say "starting fare", so a visitor knows the final fare is discussed.
export const routeFares = {
  '/hyderabad-to-vijayawada-cab': 4500,
  '/hyderabad-to-warangal-cab': 3500,
  '/hyderabad-to-tirupati-cab': 8800,
  '/hyderabad-to-srisailam-cab': 4500,
  '/hyderabad-to-mancherial-cab': 4800,
  '/hyderabad-to-rajahmundry-cab': 7000,
  '/hyderabad-to-bangalore-cab': 8800,
  '/hyderabad-to-kurnool-cab': 4000,
  '/hyderabad-to-khammam-cab': 3800,
}

// Rupee amounts with Indian digit grouping, for example 8800 becomes 8,800.
export const inr = (amount) => `₹${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`

export const startingFareNote =
  'Fares shown are starting fares. The final fare depends on the vehicle and the date.'
