const londonWeekday = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  weekday: "short"
});
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const nextCategories = {
  food: ["odd", "art", "pub", "vintage"],
  art: ["pub", "food", "cafe", "odd"],
  odd: ["cafe", "pub", "food", "art"],
  cafe: ["odd", "vintage", "art", "cinema"],
  vintage: ["cafe", "food", "odd", "pub"],
  cinema: ["pub", "food", "cafe"],
  music: ["food", "pub", "nightlife"],
  pub: ["music", "food", "cinema", "odd"],
  nightlife: ["food", "music", "pub"]
};

function fitsDay(venue, date) {
  const day = weekdays.indexOf(londonWeekday.format(date));
  return !venue.scheduleOnly && (!venue.days || venue.days.includes(day));
}

function distanceKm(first, second) {
  const radians = Math.PI / 180;
  const latDifference = (second.lat - first.lat) * radians;
  const lngDifference = (second.lng - first.lng) * radians;
  const distance =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(first.lat * radians) * Math.cos(second.lat * radians) *
    Math.sin(lngDifference / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(distance));
}

function shortlist(items, random) {
  const ranked = items.sort((first, second) => second.score - first.score);
  const ceiling = ranked[0]?.score;
  const options = ranked.filter(item => item.score >= ceiling - 2).slice(0, 6);
  return options[Math.floor(random() * options.length)];
}

function pairingOptions(first, venues, criteria, date) {
  const preferences = nextCategories[first.category] ?? [];
  return venues.flatMap(second => {
    const categoryRank = preferences.indexOf(second.category);
    if (categoryRank < 0 || !fitsDay(second, date)) return [];

    const distance = distanceKm(first, second);
    const walk = Math.max(5, Math.ceil(distance * 1.35 / 4.5 * 60 / 5) * 5);
    const priceMax = first.priceMax + second.priceMax;
    const duration = first.duration + walk + second.duration;
    if (walk > 25 || priceMax > criteria.budget || duration > criteria.time) return [];

    return [{
      second,
      walk,
      score: 10 - categoryRank * 3 - walk / 10 + (second.moods.includes(criteria.mood) ? 1 : 0)
    }];
  });
}

export function findFollowUp(first, venues, criteria, date = new Date(), random = Math.random) {
  if (!fitsDay(first, date)) return null;
  return shortlist(pairingOptions(first, venues, criteria, date), random) ?? null;
}

export function rollQuest(venues, criteria, previousId, date = new Date(), random = Math.random) {
  const matches = venues.filter(venue =>
    criteria.categories.has(venue.category) &&
    fitsDay(venue, date) &&
    (criteria.mood === "any" || venue.moods.includes(criteria.mood)) &&
    venue.priceMax <= criteria.budget &&
    venue.duration <= criteria.time
  );
  if (matches.length === 0) return null;

  const alternatives = matches.filter(venue => venue.id !== previousId);
  const venueScore = venue => Math.min(3, (criteria.budget - venue.priceMax) / 5) +
    (criteria.mood === "foodie" && venue.category === "food" ? 2 : 0);
  const wantedPair = criteria.stops === 2;

  if (wantedPair) {
    const pairings = matches.flatMap(first =>
      pairingOptions(first, venues, criteria, date).map(pair => ({
        ...pair,
        first,
        score: pair.score + venueScore(first)
      }))
    );
    const fresh = pairings.filter(pair => pair.first.id !== previousId);
    const pairing = shortlist(fresh.length ? fresh : pairings, random);
    if (pairing) return pairing;
  }

  const options = (alternatives.length ? alternatives : matches).map(first => ({
    first,
    second: null,
    score: venueScore(first),
    wantedPair
  }));
  return shortlist(options, random);
}
