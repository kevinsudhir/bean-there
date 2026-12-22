/**
 * Where the café map gets its background pictures ("tiles").
 *
 * OpenStreetMap's own tiles need no API key. In return its policy asks for this
 * exact address and a visible credit on the map:
 * https://operations.osmfoundation.org/policies/tiles/
 *
 * There is only one (light) style, so the warm light look and the dark look are
 * colour filters on `.map-tiles` in globals.css.
 */
export const MAP_TILES = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
};
