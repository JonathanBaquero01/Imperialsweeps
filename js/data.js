/**
 * data.js – Single source of truth for all page content that repeats.
 * (DRY: casino listings & hero features are rendered from this data,
 * never duplicated in markup.)
 */

/** Feature badges shown under the hero copy. */
const HERO_FEATURES = [
  "Expertly Reviewed",
  "Free Play",
  "Mobile Friendly",
  "No Purchase Offers",
];

/**
 * Casino listings, in display order.
 * @typedef {Object} Casino
 * @property {string}  name     Casino name
 * @property {string}  logo     Path to logo image
 * @property {string}  url      Affiliate / visit link
 * @property {string}  offer    Headline offer (with emoji)
 * @property {string}  tagline  One-line description
 * @property {string[]} perks   Four short perk bullets
 * @property {number}  score    Our score (0–10)
 * @property {number}  votes    Vote count
 * @property {string}  terms    Compliance disclaimer
 * @property {string=} badge    Optional badge label (e.g. "Top Rated")
 */
const CASINOS = [
  {
    name: "Pulsz",
    logo: "assets/img/Pulsz.webp",
    url: "https://wisekapital.scaletrk.com/click?o=707&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🎁 Get 5,000 GC + 2.3 FREE SC at Sign-Up",
    tagline: "Play 1,000+ Vegas-style slots and enjoy daily free coin rewards!",
    perks: ["5,000 Free GC", "2.3 Free SC", "1,000+ Slots & Games", "Daily Login Rewards"],
    score: 9.7,
    votes: 142,
    badge: "Most Popular",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "BigPirate",
    logo: "assets/img/BigPirate.webp",
    url: "https://wisekapital.scaletrk.com/click?o=452&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🏴‍☠️ 150% Extra Gold + 2 Free SC + 1 Rum",
    tagline: "Play over 2,800 Vegas-style slots and live social casino games!",
    perks: ["2,800+ Slots & Live Games", "2 Free Sweeps Coins", "150% Extra Gold", "Exclusive Pirate Titles"],
    score: 9.4,
    votes: 108,
    badge: "New",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "Hello Millions",
    logo: "assets/img/logo-hello-millions.webp",
    url: "https://wisekapital.scaletrk.com/click?o=700&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "💰 7,500 GC + 2.5 FREE SC on Sign-Up",
    tagline: "Start playing instantly with free Gold Coins and Sweeps Coins!",
    perks: ["7,500 Free GC", "2.5 Free SC", "Mobile Friendly", "Fast Signup"],
    score: 9.5,
    votes: 129,
    badge: "Editor's Choice",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "Spinblitz",
    logo: "assets/img/logo-spinblitz.webp",
    url: "https://wisekapital.scaletrk.com/click?o=702&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "⚡ 7,500 Gold Coins + 2.5 Sweeps Coins to Get Started",
    tagline: "Hit the ground spinning with free GC and SC!",
    perks: ["7,500 Free GC", "2.5 Free SC", "No Purchase Needed", "Mobile Friendly"],
    score: 9.3,
    votes: 101,
    badge: "Hot Offer",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "Punt",
    logo: "assets/img/Punt.webp",
    url: "https://wisekapital.scaletrk.com/click?o=458&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🎲 Get 300,000 GC & 30 SC and free spins",
    tagline: "Start playing with free Coins!",
    perks: ["300k GC", "30 SC", "Free Spins", "Mobile Friendly"],
    score: 9.1,
    votes: 84,
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "MegaBonanza",
    logo: "assets/img/MegaBonanza.webp",
    url: "https://wisekapital.scaletrk.com/click?o=703&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🔥 Get 7,500 GC + 2.5 FREE SC on Sign-Up",
    tagline: "Play 1,500+ slots and live social casino games with daily rewards!",
    perks: ["7,500 Free GC", "2.5 Free SC", "1,500+ Slots & Live Games", "Daily Login Rewards"],
    score: 9.0,
    votes: 79,
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "CardCrush",
    logo: "assets/img/CardCrush.webp",
    url: "https://wisekapital.scaletrk.com/click?o=699&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🃏 66% Off Your Mystery Box at Sign-Up",
    tagline: "Collect cards, play online slots & live table games to win!",
    perks: ["66% Off Mystery Box", "Online Slots & Live Tables", "24/7 Customer Support", "Secure Payment Options"],
    score: 9.3,
    votes: 96,
    badge: "New",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "RealPrize",
    logo: "assets/img/logo-Real_Prize.webp",
    url: "https://wisekapital.scaletrk.com/click?o=476&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "🎰 Get 100,000 GC and 2 SC",
    tagline: "Start playing with 100,000 GC and 2 SC!",
    perks: ["100k GC", "2 SC", "Mobile Friendly", "Fast Signup"],
    score: 9.6,
    votes: 115,
    badge: "Top Rated",
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },

  {
    name: "RollingRiches",
    logo: "assets/img/Rolling-Riches-logo.webp",
    url: "https://wisekapital.scaletrk.com/click?o=642&a=351&sub_id1={source}&sub_id2={src_cam}&sub_id3={click_id}",
    offer: "💎 100,000 GC + 1 SC FREE",
    tagline: "Roll in the riches with 100k free Gold Coins!",
    perks: ["100k Free GC", "1 Free SC", "Mobile Friendly", "No Purchase Needed"],
    score: 9.2,
    votes: 89,
    terms: "21+. No purchase necessary. Terms and conditions apply. Please play responsibly. #Ad",
  },
];
