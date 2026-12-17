# London Side Quests

A London day-out generator with up to five stops. Filter the map by category or choose one of five areas from the dropdown. Culture includes galleries, museums, gardens and unusual sights. Live music, listening bars and clubs have separate filters. Tap a group of pins to see the places in it. The generator uses your category filters for the first stop and keeps the rest of the route within walking distance and inside the selected area. It uses the upper end of the estimated spend per person and includes estimated walking time between stops.

## Run locally

```sh
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173. No build or install is required.

## Maintain the app

- Edit `dist/venues.js` or one of the `dist/venues-*.js` collections to add places or update budgets, timings and source links. Costs are indicative and the time does not include the journey to the first stop.
- The street map uses OpenFreeMap and OpenStreetMap. A simplified overview remains available if street tiles cannot load.
- The app links every result to Google Maps for current details and directions. To show on-demand live details in the app, enable Maps JavaScript API, Places API (New), and Places UI Kit in Google Cloud. Set a **browser** key in `dist/config.js` and use HTTP-referrer restrictions for the deployment domains, API restrictions, and suitable quotas. Keep unrestricted or server keys outside this repository. This uses the [Places UI Kit](https://developers.google.com/maps/documentation/javascript/places-ui-kit/get-started) on the custom basemap.
- Event schedules and special opening hours should be checked on the linked sites.

## Publish using GitHub Pages

In the repository’s **Settings → Pages**, use **GitHub Actions** as the source. Run **Publish London Side Quests** from the Actions tab whenever you want to publish the current version.

On iPhone, open the public link in Safari and use **Share → Add to Home Screen**. On Android, use your browser’s **Install app** or **Add to Home screen** option.
