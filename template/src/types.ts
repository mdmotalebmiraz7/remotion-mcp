export type Cue = { a: number; b: number; text: string }; // seconds from scene start
type V = { vo?: string; voAt?: number; cues?: Cue[] }; // narration audio (public/vo/*.mp3) + subtitle cues

export type Scene =
  | { type: "hook"; text: string; sec: number } & V
  | { type: "title"; text: string; sub?: string; sec: number } & V
  | { type: "list"; head?: string; items: string[]; sec: number } & V
  | { type: "stat"; value: number; prefix: string; suffix: string; decimals: number; label: string; sec: number } & V
  | { type: "image"; src: string; caption?: string; sec: number } & V
  | { type: "video"; src: string; sec: number } & V
  | { type: "logo"; text: string; tagline?: string; sec: number } & V
  | { type: "cta"; text: string; sub?: string; sec: number } & V
  | { type: "custom"; name: string; sec: number } & V;

export type Spec = {
  format: "reel" | "wide" | "square";
  palette: string;
  pal?: string[]; // custom: [bg, primary, accent, text]
  fps: number;
  music?: string;
  sfx: boolean;
  captions?: boolean; // burn subtitles into the picture
  scenes: Scene[];
};
