export const holidayCardFormats = { landscape:[1200,630], square:[1080,1080], portrait:[1080,1350], story:[1080,1920], wallpaper:[1440,3120] } as const;
export type HolidayCardFormat = keyof typeof holidayCardFormats;
export type HolidayCardMode = "share" | "keep";
export function effectiveCardMode(format: HolidayCardFormat, mode: HolidayCardMode = "share"): HolidayCardMode { return format === "wallpaper" ? "keep" : mode; }
// Version image URLs so previously cached social graphics are replaced after redesigns.
export function holidayCardPath(story:string, options:{format?:HolidayCardFormat; mode?:HolidayCardMode; tentative?:boolean; download?:boolean}={}) {
  const query=new URLSearchParams({v:'winter-10',mode:effectiveCardMode(options.format || "landscape",options.mode)});
  if(options.format)query.set('format',options.format);
  if(options.tentative)query.set('tentative','1');
  if(options.download)query.set('download','1');
  return `/api/holiday/card/${story}?${query.toString()}`;
}

// Separate artwork for the small previews shown in Messages and social feeds.
export function holidayLinkPreviewPath(story:string, tentative=false) {
  const query=new URLSearchParams({v:"globe-preview-1",preview:"1"});
  if(tentative)query.set("tentative","1");
  return `/api/holiday/card/${story}?${query}`;
}
export function holidaySharedResultUrl(path:string, origin:string) {
  const url=new URL(path,origin);
  url.searchParams.set("share","globe-1");
  return url.href;
}
