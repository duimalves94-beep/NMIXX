/* Member concept photos by comeback / album era */
const MEMBER_PHOTO_ERAS = {
  "debut-wave": {
    credit: {
      zh: "出道浪潮写真 · AD MARE 前后",
      en: "Debut-wave portrait · around AD MARE",
    },
    photos: {
      lily: "assets/members/eras/debut-wave/lily.jpg",
      haewon: "assets/members/eras/debut-wave/haewon.jpg",
      sullyoon: "assets/members/eras/debut-wave/sullyoon.jpg",
      bae: "assets/members/eras/debut-wave/bae.jpg",
      jiwoo: "assets/members/eras/debut-wave/jiwoo.jpg",
      kyujin: "assets/members/eras/debut-wave/kyujin.jpg",
    },
  },
  fe3o4: {
    credit: {
      zh: "Fe₃O₄ 磁铁时期写真",
      en: "Fe₃O₄ magnet-era portrait",
    },
    photos: {
      lily: "assets/members/eras/fe3o4/lily.jpg",
      haewon: "assets/members/eras/fe3o4/haewon.jpg",
      sullyoon: "assets/members/eras/fe3o4/sullyoon.jpg",
      bae: "assets/members/eras/fe3o4/bae.jpg",
      jiwoo: "assets/members/eras/fe3o4/jiwoo.jpg",
      kyujin: "assets/members/eras/fe3o4/kyujin.jpg",
    },
  },
  "blue-valentine": {
    credit: {
      zh: "Blue Valentine 概念写真",
      en: "Blue Valentine concept photo",
    },
    photos: {
      lily: "assets/members/eras/blue-valentine/lily.jpg",
      haewon: "assets/members/eras/blue-valentine/haewon.jpg",
      sullyoon: "assets/members/eras/blue-valentine/sullyoon.jpg",
      bae: "assets/members/eras/blue-valentine/bae.jpg",
      jiwoo: "assets/members/eras/blue-valentine/jiwoo.jpg",
      kyujin: "assets/members/eras/blue-valentine/kyujin.jpg",
    },
  },
  "heavy-serenade": {
    credit: {
      zh: "Heavy Serenade 官方写真",
      en: "Heavy Serenade official profile",
    },
    photos: {
      lily: "assets/members/eras/heavy-serenade/lily.jpg",
      haewon: "assets/members/eras/heavy-serenade/haewon.jpg",
      sullyoon: "assets/members/eras/heavy-serenade/sullyoon.jpg",
      bae: "assets/members/eras/heavy-serenade/bae.jpg",
      jiwoo: "assets/members/eras/heavy-serenade/jiwoo.jpg",
      kyujin: "assets/members/eras/heavy-serenade/kyujin.jpg",
    },
  },
};

/* Map release ids → photo era */
const ALBUM_PHOTO_ERA = {
  "ad-mare": "debut-wave",
  entwurf: "debut-wave",
  expergo: "debut-wave",
  midsummer: "debut-wave",
  kiss: "debut-wave",
  "funky-glitter": "debut-wave",
  yds: "debut-wave",
  break: "fe3o4",
  "stick-out": "fe3o4",
  forward: "fe3o4",
  "high-horse": "fe3o4",
  "blue-valentine": "blue-valentine",
  "heavy-serenade": "heavy-serenade",
  mexe: "heavy-serenade",
  "tic-tic": "heavy-serenade",
};

function photoEraForAlbum(albumId) {
  if (ALBUM_PHOTO_ERA[albumId]) return ALBUM_PHOTO_ERA[albumId];
  if (MEMBER_PHOTO_ERAS[albumId]) return albumId;
  return "blue-valentine";
}

function memberPhotoPath(memberId, albumId) {
  const era = photoEraForAlbum(albumId);
  const pack = MEMBER_PHOTO_ERAS[era] || MEMBER_PHOTO_ERAS["blue-valentine"];
  return (
    (pack && pack.photos && pack.photos[memberId]) ||
    "assets/members/" + memberId + ".jpg"
  );
}

function memberPhotoCredit(albumId, lang) {
  const era = photoEraForAlbum(albumId);
  const pack = MEMBER_PHOTO_ERAS[era] || MEMBER_PHOTO_ERAS["blue-valentine"];
  if (!pack || !pack.credit) return "";
  return pack.credit[lang] || pack.credit.en || "";
}

function availablePhotoEras(memberId) {
  return Object.keys(MEMBER_PHOTO_ERAS).filter(function (era) {
    const pack = MEMBER_PHOTO_ERAS[era];
    return pack && pack.photos && pack.photos[memberId];
  });
}

/** All era portraits for a member — used by the personal gallery */
function memberGalleryItems(memberId, lang) {
  lang = lang || "zh";
  const items = [];
  const seen = {};
  Object.keys(MEMBER_PHOTO_ERAS).forEach(function (era) {
    const pack = MEMBER_PHOTO_ERAS[era];
    const src = pack && pack.photos && pack.photos[memberId];
    if (!src || seen[src]) return;
    seen[src] = true;
    items.push({
      era: era,
      src: src,
      label:
        (pack.credit && (pack.credit[lang] || pack.credit.en)) || era,
      short:
        era === "debut-wave"
          ? "Debut"
          : era === "fe3o4"
            ? "Fe₃O₄"
            : era === "blue-valentine"
              ? "Blue Valentine"
              : era === "heavy-serenade"
                ? "Heavy Serenade"
                : era,
    });
  });
  const fallback = "assets/members/" + memberId + ".jpg";
  if (!seen[fallback]) {
    items.push({
      era: "portrait",
      src: fallback,
      label: lang === "zh" ? "个人写真" : "Portrait",
      short: lang === "zh" ? "Portrait" : "Portrait",
    });
  }
  return items;
}
