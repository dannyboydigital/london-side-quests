export const MAX_STOPS = 5;

const londonWeekday = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  weekday: "short"
});
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const nextCategories = {
  food: ["culture", "listening", "pub", "cinema", "vintage"],
  culture: ["pub", "food", "cafe", "listening", "cinema"],
  cafe: ["culture", "vintage", "cinema", "listening"],
  vintage: ["cafe", "food", "culture", "pub"],
  cinema: ["pub", "food", "cafe", "listening"],
  music: ["food", "pub", "listening", "nightlife", "culture"],
  listening: ["food", "culture", "nightlife", "music", "pub"],
  pub: ["music", "food", "cinema", "culture", "listening"],
  nightlife: ["food", "music", "listening", "pub"]
};

function availableOn(date, venues) {
  const day = weekdays.indexOf(londonWeekday.format(date));
  return venues.filter(venue => !venue.scheduleOnly && (!venue.days || venue.days.includes(day)));
}

function walkingMinutes(first, second) {
  const radians = Math.PI / 180;
  const latDifference = (second.lat - first.lat) * radians;
  const lngDifference = (second.lng - first.lng) * radians;
  const distance =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(first.lat * radians) * Math.cos(second.lat * radians) *
    Math.sin(lngDifference / 2) ** 2;
  const directKm = 12742 * Math.asin(Math.sqrt(distance));
  return Math.max(5, Math.ceil(directKm * 1.35 / 4.5 * 60 / 5) * 5);
}

function nearbyStops(venues) {
  const cache = new Map();
  return function nearby(venue) {
    if (!cache.has(venue.id)) {
      const options = [];
      for (const candidate of venues) {
        if (candidate.id === venue.id) continue;
        const walk = walkingMinutes(venue, candidate);
        if (walk <= 25) options.push({ venue: candidate, walk });
      }
      cache.set(venue.id, options);
    }
    return cache.get(venue.id);
  };
}

function pickWeighted(items, random) {
  if (items.length === 0) return null;
  const ceiling = items.reduce((highest, item) => Math.max(highest, item.score), -Infinity);
  const weights = items.map(item => Math.exp((item.score - ceiling) / 2.4));
  let draw = random() * weights.reduce((sum, weight) => sum + weight, 0);
  for (const [index, weight] of weights.entries()) {
    draw -= weight;
    if (draw < 0) return items[index];
  }
  return items.at(-1);
}

function addPrice(first, second) {
  return Math.round((first + second) * 100) / 100;
}

export function startQuest(venue) {
  return { stops: [{ venue, walk: 0 }], priceMin: venue.priceMin, priceMax: venue.priceMax, duration: venue.duration, score: 0 };
}

function nextPlans(plan, criteria, nearby) {
  const last = plan.stops.at(-1).venue;
  const preferences = nextCategories[last.category] ?? [];
  const options = [];
  for (const stop of nearby(last)) {
    const { venue, walk } = stop;
    const priceMax = addPrice(plan.priceMax, venue.priceMax);
    const duration = plan.duration + walk + venue.duration;
    if (priceMax > criteria.budget || duration > criteria.time ||
        plan.stops.some(previous => previous.venue.id === venue.id)) continue;

    const rank = preferences.indexOf(venue.category);
    const variety = plan.stops.filter(({ venue: previous }) => previous.category === venue.category &&
      (venue.category !== "culture" || previous.kind === venue.kind)).length;
    const preference = rank < 0 ? 1 : 9 - rank * 1.6;
    const moodFit = venue.moods.includes(criteria.mood) ? (criteria.mood === "date" ? 2 : 0.5) : 0;
    const score = plan.score + preference - variety * 3 - walk / 6 +
      (venue.area === last.area ? 1 : 0) + moodFit;
    options.push({
      stops: [...plan.stops, stop],
      priceMin: addPrice(plan.priceMin, venue.priceMin),
      priceMax,
      duration,
      score
    });
  }
  return options;
}

// Leave headroom for another stop, including the cheapest and shortest paths.
function keepPaths(options, criteria, continuing) {
  if (!continuing) return options.sort((first, second) => second.score - first.score).slice(0, 6);

  const rank = plan => plan.score - 4 * plan.priceMax / criteria.budget - 4 * plan.duration / criteria.time;
  options.sort((first, second) => rank(second) - rank(first));
  const top = new Set(options.slice(0, 4));
  top.add(options.reduce((cheapest, option) => option.priceMax < cheapest.priceMax ? option : cheapest));
  top.add(options.reduce((shortest, option) => option.duration < shortest.duration ? option : shortest));
  return [...top];
}

function routesFrom(first, criteria, target, nearby) {
  const restaurant = first.category === "food";
  const splurge = criteria.budget >= 80 && restaurant ? 3 * (first.priceMax / criteria.budget) : 0;
  const value = criteria.budget < 80 ? (criteria.budget - first.priceMax) / criteria.budget : 0;
  const anchor = startQuest(first);
  anchor.score = value + splurge + (criteria.mood === "foodie" && restaurant ? 3 : 0);

  let plans = [anchor];
  for (let count = 2; count <= target; count++) {
    const options = plans.flatMap(plan => nextPlans(plan, criteria, nearby));
    if (options.length === 0) break;
    plans = keepPaths(options, criteria, count < target);
  }
  return plans;
}

export function extendQuest(plan, venues, criteria, date = new Date(), random = Math.random) {
  if (plan.stops.length >= MAX_STOPS) return null;
  const available = availableOn(date, venues);
  const availableIds = new Set(available.map(venue => venue.id));
  if (plan.stops.some(({ venue }) => !availableIds.has(venue.id))) return null;
  return pickWeighted(nextPlans(plan, criteria, nearbyStops(available)), random);
}

export function rollQuest(venues, criteria, previousId, date = new Date(), random = Math.random) {
  const available = availableOn(date, venues);
  const matches = available.filter(venue =>
    criteria.categories.has(venue.category) &&
    (criteria.mood === "any" || venue.moods.includes(criteria.mood)) &&
    (!criteria.matchesPlace || criteria.matchesPlace(venue)) &&
    venue.priceMax <= criteria.budget &&
    venue.duration <= criteria.time
  );
  if (matches.length === 0) return null;

  const target = Math.min(MAX_STOPS, Math.max(1, criteria.stops));
  const nearby = nearbyStops(available);
  let longest = 1;
  let options = [];
  for (const venue of matches) {
    const plans = routesFrom(venue, criteria, target, nearby);
    const length = plans[0].stops.length;
    if (length < longest) continue;
    if (length > longest) {
      options = [];
      longest = length;
    }
    options.push(...plans);
  }

  const fresh = options.filter(plan => plan.stops[0].venue.id !== previousId);
  return pickWeighted(fresh.length ? fresh : options, random);
}
