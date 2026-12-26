// Sends the Taipei showroom's Google rating and up to 5 Google reviews to the home page.
// Uses Google's Places API (New), so the reviews come from Google with its attribution, not copied by hand.
//
// Setup, once the Taiwan site is on Netlify:
// 1. In Google Cloud, turn on "Places API (New)" and create an API key limited to that API.
// 2. In Netlify, add an environment variable GOOGLE_PLACES_KEY with that key.
// Until the key is set, the reviews section simply stays hidden.
const PLACE_ID = 'ChIJuwcC5vmuQjQRRVlzaWCpfVE'; // 安妮格思窗飾有限公司, 台北市中山區龍江路 41 號

export default async () => {
  const key = process.env.GOOGLE_PLACES_KEY;
  if (!key) return new Response('{}', { status: 503, headers: { 'content-type': 'application/json' } });
  const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=zh-TW&regionCode=TW`, {
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' },
  });
  if (!res.ok) return new Response('{}', { status: 502, headers: { 'content-type': 'application/json' } });
  const p = await res.json();
  const body = {
    rating: p.rating,
    count: p.userRatingCount,
    mapsUrl: p.googleMapsUri,
    reviews: (p.reviews || []).map((r) => ({
      rating: r.rating,
      text: (r.text && r.text.text) || (r.originalText && r.originalText.text) || '',
      when: r.relativePublishTimeDescription || '',
      author: (r.authorAttribution && r.authorAttribution.displayName) || 'Google 使用者',
      authorUrl: r.authorAttribution && r.authorAttribution.uri,
      authorPhoto: r.authorAttribution && r.authorAttribution.photoUri,
    })),
  };
  // Short cache so most visits don't each call Google
  return new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=0, s-maxage=3600' } });
};
