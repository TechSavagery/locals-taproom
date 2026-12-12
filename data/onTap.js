/**
 * Recent pours checked in at Locals Taproom (Untappd venue).
 * ABV / style from brewery pages or Untappd beer entries.
 * Taps rotate — confirm at the bar.
 */
const bodyFromAbv = (abv) =>
  Math.round(Math.min(92, Math.max(40, abv * 9.2)));

export const onTapContent = [
  {
    id: 1,
    anchor: "atascadero-beach",
    subTitle: "BEER",
    brewery: "Wild Fields Brewhouse",
    title: "Atascadero Beach",
    styleLabel: "Mexican Lager",
    abv: 4.8,
    body: bodyFromAbv(4.8),
    liquid: "gold",
    descriptions:
      "World Beer Cup gold–winning Mexican lager — light and crisp with a touch of pilsner sweetness and flaked corn. Low residual sugar and high carbonation for a beach-day pour.",
    source: "Wild Fields distro · Untappd check-in at Locals",
    delayAnimation: "0",
  },
  {
    id: 2,
    anchor: "gute-zeit",
    subTitle: "BEER",
    brewery: "Kulturhaus Brewing Company",
    title: "Gute Zeit",
    styleLabel: "Belgian Blonde",
    abv: 5.3,
    body: bodyFromAbv(5.3),
    liquid: "honey",
    descriptions:
      "Belgian blonde with thyme — lightly sweet, bright citrus, and a clean finish. Logged as a draft pour at Locals.",
    source: "Untappd · checked in at Locals Taproom",
    delayAnimation: "100",
  },
  {
    id: 3,
    anchor: "hello-were-here",
    subTitle: "BEER",
    brewery: "There Does Not Exist",
    title: "Hello, We're Here",
    styleLabel: "Hazy IPA",
    abv: 6.6,
    body: bodyFromAbv(6.6),
    liquid: "copper",
    descriptions:
      "Hazy IPA built with over 35% oats for a soft mouthfeel and opalescent haze. Citra whirlpool plus a DDH of Citra, Mosaic, Idaho 7, and Simcoe — papaya, peach gummies, kumquat zest.",
    source: "There Does Not Exist beer library · Untappd at Locals",
    delayAnimation: "200",
  },
  {
    id: 4,
    anchor: "fields-trip",
    subTitle: "BEER",
    brewery: "Wild Fields Brewhouse",
    title: "Fields Trip",
    styleLabel: "West Coast IPA",
    abv: 7.0,
    body: bodyFromAbv(7.0),
    liquid: "amber",
    descriptions:
      "West Coast IPA hopped with Mosaic, Galaxy, Motueka, and Mandarina Bavaria — fruity hop aroma, resin and dank notes, crisp malt so the hops stay in front.",
    source: "Wild Fields distro · Untappd check-in at Locals",
    delayAnimation: "300",
  },
  {
    id: 5,
    anchor: "the-sleeper",
    subTitle: "BEER",
    brewery: "Shrine Brewing",
    title: "The Sleeper",
    styleLabel: "American IPA",
    abv: 7.5,
    body: bodyFromAbv(7.5),
    liquid: "copper",
    descriptions:
      "American IPA from San Luis Obispo’s Shrine Brewing — checked in on draft at Locals Taproom.",
    source: "TapHunter / Untappd · checked in at Locals",
    delayAnimation: "400",
  },
  {
    id: 6,
    anchor: "peach-cider",
    subTitle: "CIDER",
    brewery: "Kelsey See Canyon Vineyards",
    title: "Peach Cider",
    styleLabel: "Fruit Cider",
    abv: 8.0,
    body: bodyFromAbv(8.0),
    liquid: "cider",
    descriptions:
      "Light, dry, and tangy peach cider with gentle fruit and lively carbonation. A recent Locals draft favorite from See Canyon.",
    source:
      "Untappd check-ins at Locals · ABV matches Kelsey’s fruit cider line (8%)",
    delayAnimation: "500",
  },
  {
    id: 7,
    anchor: "r2j2",
    subTitle: "BEER",
    brewery: "Wild Fields Brewhouse",
    title: "R2J2",
    styleLabel: "Fruited DIPA",
    abv: 8.5,
    body: bodyFromAbv(8.5),
    liquid: "mahogany",
    descriptions:
      "Double IPA with Huell Melon and Citra, finished with pineapple in the fermenter — big hop aroma, balanced and approachable for the strength.",
    source: "Untappd · checked in at Locals Taproom",
    delayAnimation: "600",
  },
];
