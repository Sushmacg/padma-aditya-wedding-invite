export type Track = { title: string; src: string; startAt: number };

/* Main link (/): the Kannada song, from the start (0:00). */
export const SEETA: Track[] = [
  { title: "Kannada Song", src: "/audio/wedding-music.mp3", startAt: 0 },
];

/* Hindi link (/hindi): only the Hindi song, from the start (0:00). */
export const HINDI: Track[] = [
  { title: "Hindi Song", src: "/audio/hindi-song.mp3", startAt: 0 },
];