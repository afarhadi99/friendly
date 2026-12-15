// Friendly catalog: plans, credit packs, feature flags, tracks, featured collection.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Connect with friends","Groups","Marketplace browse"]},{"id":"plus","label":"Friendly+","cents":900,"features":["Ad-free","Profile boost","Unlimited reels"]},{"id":"studio","label":"Business Suite","cents":1900,"features":["Pages","Scheduling","Insights"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Family Reunion", artist: "The Heartbeats", album: "Memories", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Old Friends", artist: "Willow & Pine", album: "Memories", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Sunday Morning", artist: "Casa Nova", album: "Slow Days", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Family Reunion (Slowed)", artist: "The Heartbeats", album: "Memories", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Old Friends (Live)", artist: "Willow & Pine", album: "Memories", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Sunday Morning (Remix)", artist: "Casa Nova", album: "Slow Days", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "The Heartbeats", album: "Memories", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "Willow & Pine", album: "Memories", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Casa Nova", album: "Slow Days", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "The Heartbeats", album: "Memories", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Old Friends — Extended", artist: "Willow & Pine", album: "Memories", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Sunday Morning — Deluxe Mix", artist: "Casa Nova", album: "Slow Days", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = null;

export const collection = [
  { id: 'lake', title: "Max at the lake", place: "Remember this?", alt: "A golden retriever by a lake" },
  { id: 'shore', title: "Sunday brunch", place: "Remember this?", alt: "A table with pancakes" },
  { id: 'ridge', title: "Game night", place: "Remember this?", alt: "Friends playing board games" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
