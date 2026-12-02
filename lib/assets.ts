/* ============================================================
   ASSET REGISTRY: the ONE place every icon & image is defined.
   Components never take a raw path. They take a KEY
   ("icon:calendar", "img:companion.hero") and render <Asset k=… />.
   Change a path below (or overwrite the file at that path in /public)
   and EVERY placeholder that uses the key updates at once.
   Live preview without editing files: the "Assets" button (bottom-left,
   shown in dev or with ?assets in the URL).
   ============================================================ */

const icon = (name: string) => `/assets/icons/${name}.svg`;
const image = (name: string) => `/assets/images/${name}.svg`;

export const ASSETS = {
  icons: {
    /* brand + product tiles */
    "logo-mark": icon("logo-mark"),
    "product-companion": icon("product-companion"),
    "product-sentrivax": icon("product-sentrivax"),
    "product-shoreline": icon("product-shoreline"),

    /* ui */
    "arrow-right": icon("arrow-right"),
    "arrow-up-right": icon("arrow-up-right"),
    "chevron-down": icon("chevron-down"),
    "chevron-left": icon("chevron-left"),
    "chevron-right": icon("chevron-right"),
    plus: icon("plus"),
    check: icon("check"),
    menu: icon("menu"),
    x: icon("x"),
    search: icon("search"),
    send: icon("send"),

    /* features */
    activity: icon("activity"),
    bell: icon("bell"),
    box: icon("box"),
    browser: icon("browser"),
    building: icon("building"),
    calendar: icon("calendar"),
    chart: icon("chart"),
    chat: icon("chat"),
    clipboard: icon("clipboard"),
    clock: icon("clock"),
    cloud: icon("cloud"),
    bluetooth: icon("bluetooth"),
    dashboard: icon("dashboard"),
    file: icon("file"),
    footprints: icon("footprints"),
    glasses: icon("glasses"),
    grid: icon("grid"),
    heart: icon("heart"),
    "heart-pulse": icon("heart-pulse"),
    history: icon("history"),
    list: icon("list"),
    lock: icon("lock"),
    mail: icon("mail"),
    mic: icon("mic"),
    phone: icon("phone"),
    pill: icon("pill"),
    radar: icon("radar"),
    refresh: icon("refresh"),
    route: icon("route"),
    shield: icon("shield"),
    sparkle: icon("sparkle"),
    stethoscope: icon("stethoscope"),
    tag: icon("tag"),
    timer: icon("timer"),
    "trending-up": icon("trending-up"),
    "user-check": icon("user-check"),
    users: icon("users"),
    vibrate: icon("vibrate"),
    video: icon("video"),
    watch: icon("watch"),
    waves: icon("waves"),

    /* people (placeholders) */
    "avatar-1": icon("avatar-1"),
    "avatar-2": icon("avatar-2"),
    "avatar-3": icon("avatar-3"),
    "avatar-4": icon("avatar-4"),
    "avatar-5": icon("avatar-5"),
    "avatar-6": icon("avatar-6"),
    "avatar-7": icon("avatar-7"),
    "avatar-8": icon("avatar-8"),
  },
  images: {
    "companion.hero": image("companion-hero"),
    "companion.band": image("companion-band"),
    "sentrivax.hero": image("sentrivax-hero"),
    "sentrivax.band": image("sentrivax-band"),
    "shoreline.hero": image("shoreline-hero"),
    "shoreline.band": image("shoreline-band"),
    "scene-1": image("scene-1"),
    "scene-2": image("scene-2"),
    "scene-3": image("scene-3"),
    "scene-4": image("scene-4"),
    "scene-5": image("scene-5"),
  },
} as const;

export type IconKey = `icon:${keyof typeof ASSETS.icons}`;
export type ImageKey = `img:${keyof typeof ASSETS.images}`;
export type AssetKey = IconKey | ImageKey;

export function assetPath(key: AssetKey): string {
  const i = key.indexOf(":");
  const type = key.slice(0, i);
  const name = key.slice(i + 1);
  const table: Record<string, string> = type === "icon" ? ASSETS.icons : ASSETS.images;
  return table[name] ?? "";
}

export const ALL_ASSET_KEYS: AssetKey[] = [
  ...Object.keys(ASSETS.icons).map((k) => `icon:${k}` as AssetKey),
  ...Object.keys(ASSETS.images).map((k) => `img:${k}` as AssetKey),
];
