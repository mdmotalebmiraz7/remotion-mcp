export type Scene =
  | { type: "hook"; text: string; sec: number }
  | { type: "title"; text: string; sub?: string; sec: number }
  | { type: "list"; head?: string; items: string[]; sec: number }
  | { type: "stat"; value: number; prefix: string; suffix: string; decimals: number; label: string; sec: number }
  | { type: "image"; src: string; caption?: string; sec: number }
  | { type: "video"; src: string; sec: number }
  | { type: "logo"; text: string; tagline?: string; sec: number }
  | { type: "cta"; text: string; sub?: string; sec: number }
  | { type: "custom"; name: string; sec: number };

export type Spec = {
  format: "reel" | "wide" | "square";
  palette: string;
  pal?: string[]; // custom: [bg, primary, accent, text]
  fps: number;
  music?: string;
  sfx: boolean;
  scenes: Scene[];
};
