import { googleMapsBrowserKey } from "./config.js";

export const liveEnabled = Boolean(googleMapsBrowserKey);

let mapsLoad;
const placeIds = new Map();

function loadPlaces() {
  if (mapsLoad) return mapsLoad;
  mapsLoad = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const url = new URL("https://maps.googleapis.com/maps/api/js");
    url.search = new URLSearchParams({
      key: googleMapsBrowserKey,
      v: "weekly",
      language: "en-GB",
      region: "GB",
      loading: "async",
      callback: "__sideQuestsLoadPlaces"
    });
    window.__sideQuestsLoadPlaces = () => {
      delete window.__sideQuestsLoadPlaces;
      window.google.maps.importLibrary("places").then(resolve, reject);
    };
    script.src = url.href;
    script.async = true;
    script.onerror = () => {
      delete window.__sideQuestsLoadPlaces;
      script.remove();
      reject(new Error("Google Maps could not load"));
    };
    document.head.append(script);
  }).catch(error => {
    mapsLoad = null;
    throw error;
  });
  return mapsLoad;
}

export async function showLivePlace(venue, container) {
  const { Place } = await loadPlaces();
  let id = venue.googlePlaceId ?? placeIds.get(venue.id);

  if (!id) {
    const { places } = await Place.searchByText({
      textQuery: venue.mapQuery,
      fields: ["id", "location"],
      locationBias: { lat: venue.lat, lng: venue.lng },
      region: "gb",
      maxResultCount: 3
    });
    const place = places.find(({ location }) => location &&
      Math.abs(location.lat() - venue.lat) < 0.004 &&
      Math.abs(location.lng() - venue.lng) < 0.006);
    if (!place) throw new Error("Place could not be matched");
    id = place.id;
    placeIds.set(venue.id, id);
  }

  const detail = document.createElement("gmp-place-details-compact");
  detail.setAttribute("orientation", "vertical");
  detail.style.colorScheme = "dark";
  const request = document.createElement("gmp-place-details-place-request");
  request.setAttribute("place", id);
  detail.append(request, document.createElement("gmp-place-name"), document.createElement("gmp-place-open-now-status"));
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Place details timed out")), 12000);
    detail.addEventListener("gmp-load", () => {
      clearTimeout(timeout);
      resolve();
    }, { once: true });
    detail.addEventListener("gmp-error", () => {
      clearTimeout(timeout);
      reject(new Error("Place details are unavailable"));
    }, { once: true });
    container.replaceChildren(detail);
  });
}
