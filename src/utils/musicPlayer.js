export const PLAYLIST = [
  {
    id: 'morning-dew',
    title: 'Morning Dew',
    artist: 'Chill Instrumental · Groove',
    vibe: 'Fresh & Uplifting',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 'ocean-breeze',
    title: 'Ocean Breeze',
    artist: 'Melodic Electronic · Flow',
    vibe: 'Calm & Airy',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    artist: 'Upbeat Lounge · Rhythm',
    vibe: 'Smooth & Warm',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
  {
    id: 'midnight-cobalt',
    title: 'Midnight Cobalt',
    artist: 'Deep Focus · Synth',
    vibe: 'Late Night Code',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  },
];

let audioEl = null;

export function getAudioElement() {
  if (!audioEl && typeof window !== 'undefined') {
    audioEl = new Audio(PLAYLIST[1].src); // Default: Ocean Breeze
    audioEl.loop = true;
    audioEl.preload = 'auto';
    audioEl.volume = 0.45;
  }
  return audioEl;
}
