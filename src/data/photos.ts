/**
 * PICHI PILLA — INDEPENDENT PHOTO CUSTOMISATION
 *
 * IMAGE FILES:
 * Photo 1  = acute.jpeg
 * Photo 2  = a1.jpeg
 * Photo 3  = a2.jpeg
 * ...
 * Photo 64 = a63.jpeg
 *
 * IMPORTANT:
 * Changing PHOTO_IMAGE_MAP changes ONLY the image.
 * Captions, notes and page assignments remain unchanged.
 */

export const TOTAL = 64

export type PhotoPage =
  | 'welcome'
  | 'intro'
  | 'essays'
  | 'us'
  | 'gardens'
  | 'celebration'
  | 'gallery'
  | 'scrapbook'

export interface PhotoDetails {
  id: number
  file: string
  caption: string
  note: string
  page: PhotoPage
  fit: 'cover' | 'contain'
  position: string
}

// =====================================================
// 1. CHANGE ONLY THE IMAGES HERE
// =====================================================
//
// LEFT NUMBER = Original photo/caption ID
// RIGHT VALUE = Image filename
//
// Example:
// 5: 'a20.jpeg'
//
// This changes the image for caption number 5.
// The caption and page remain unchanged.
//
// 1 = acute.jpeg
// 2 = a1.jpeg
// 3 = a2.jpeg
// 4 = a3.jpeg
// ...
// 64 = a63.jpeg
//
// You can use any image for any caption.
//
// =====================================================

export const PHOTO_IMAGE_MAP: Record<number, string> = {

  1: 'acute.jpeg',

  2: 'a17.jpeg',
  3: 'a16.jpeg',
  4: 'a15.jpeg',
  5: 'a52.jpeg',
  6: 'a29.jpeg',
  7: 'a59.jpeg',
  8: 'a57.jpeg',
  9: 'a56.jpeg',
  10: 'a9.jpeg',
  11: 'a5.jpeg',
  12: 'a11.jpeg',
  13: 'a61.jpeg',
  14: 'a13.jpeg',
  15: 'a14.jpeg',
  16: 'a15.jpeg',
  17: 'a54.jpeg',
  18: 'a17.jpeg',
  19: 'a18.jpeg',
  20: 'a19.jpeg',
  21: 'a20.jpeg',
  22: 'a21.jpeg',
  23: 'a22.jpeg',
  24: 'a23.jpeg',
  25: 'a24.jpeg',
  26: 'a25.jpeg',
  27: 'a26.jpeg',
  28: 'a27.jpeg',
  29: 'a28.jpeg',
  30: 'a29.jpeg',
  31: 'a24.jpeg',
  32: 'a31.jpeg',
  33: 'a32.jpeg',
  34: 'a33.jpeg',
  35: 'a14.jpeg',
  36: 'a35.jpeg',
  37: 'a36.jpeg',
  38: 'a37.jpeg',
  39: 'a5.jpeg',
  40: 'a39.jpeg',
  41: 'a40.jpeg',
  42: 'a41.jpeg',
  43: 'a42.jpeg',
  44: 'a43.jpeg',
  45: 'a44.jpeg',
  46: 'a45.jpeg',
  47: 'a46.jpeg',
  48: 'a47.jpeg',
  49: 'a48.jpeg',
  50: 'a49.jpeg',
  51: 'a50.jpeg',
  52: 'a51.jpeg',
  53: 'a52.jpeg',
  54: 'a53.jpeg',
  55: 'a54.jpeg',
  56: 'a55.jpeg',
  57: 'a56.jpeg',
  58: 'a57.jpeg',
  59: 'a58.jpeg',
  60: 'a59.jpeg',
  61: 'a60.jpeg',
  62: 'a61.jpeg',
  63: 'a62.jpeg',
  64: 'a63.jpeg',

}

// =====================================================
// 2. ORIGINAL CAPTIONS
// =====================================================

const captions = [
  'The girl who makes ordinary moments beautiful',
  'Main character, quietly',
  'Soft light, softer smile',
  'The attitude arrives first',
  'Serious outside, PICHI PILLA inside',
  'A calm that fills the room',
  'Caught mid-thought',
  'Her smile fixes bad moods',
  'Strict rules, sweet heart',
  'The pose of someone who is always right',
  'Little bit of sunshine',
  'Mature mode: on',
  'Silly mode: loading',
  'Eyes that notice everything',
  'Look at that confidence',
  'Blue suits this world',
  'Peaceful, as she likes it',
  'The talker, briefly silent',
  'One of those good days',
  'Unbothered, beautifully',
  'Quiet kind of magic',
  'A smile worth saving',
  'Thinking up a plan, probably',
  'Elegant without trying',
  'Plot twist: also hilarious',
  'Her side-eye is legendary',
  'Gentle but not to be tested',
  'Ice-cream weather face',
  'The calm before a joke',
  'Smart and a little too aware of it',
  'Sparkle, uninvited',
  'Her I-told-you-so look',
  'A tiny bit of drama',
  'Always sweeter than she admits',
  'Window-light portrait',
  'Wholesome and slightly suspicious',
  'Poised, then silly',
  'The laugh is about to happen',
  'Soft hour',
  'Certified Pichi Pilla',
  'Never boring, never ordinary',
  'A quiet kind of brave',
  'Warm, steady, real',
  'Just being Anusha',
  'A frame full of character',
  'Her kind of calm',
  'Where the good chats begin',
  'The girl behind the attitude',
  'Late-night-call energy',
  'One more smile, please',
  'The wonderful mixture',
  'A little sunshine on a cloudy day',
  'The beauty of being herself',
  'A heart full of little stories',
  'Not perfect, just perfectly herself',
  'A personality that cannot be copied',
  'The sweetest unexpected surprise',
  'A moment frozen in happiness',
  'Beautiful in her own language',
  'The queen of random conversations',
  'A little chaos, a lot of love',
  'The person who makes memories special',
  'Forever our favourite PAPA',
  'Simply unforgettable, Anusha'
]

// =====================================================
// 3. PERSONAL NOTES
// =====================================================

const notes = [
  'Some photographs are just pictures. This one is a whole mood.',
  'If this face could talk, it would say "I told you so" and then ask if you ate.',
  'Look closely: that is the exact moment serious turns into silly.',
  'Saved here so that on a heavy day you remember how bright you actually are.',
  'Whoever took this was lucky. Whoever is looking at it right now is luckier.',
  'This is what calm looks like when it has an attitude.',
  'A tiny reminder that you are allowed to take up space, beautifully.',
  'Mature outside. PICHI PILLA inside. Both are completely valid.',
  'Not a single filter needed. The personality does the glowing.',
  'There is a story behind this smile, and I bet it is a funny one.',
  'You do not need to perform for the camera. You just exist, and it works.',
  'Hello, PAPA. This is your daily reminder that you are wonderful.'
]

// =====================================================
// 4. PAGE ASSIGNMENTS
// =====================================================

const pageFor = (id: number): PhotoPage => {

  if (id === 1) return 'welcome'

  if (id <= 10) return 'intro'

  if (id <= 20) return 'essays'

  if (id <= 30) return 'us'

  if (id <= 38) return 'gardens'

  if (id <= 50) return 'celebration'

  if (id <= 58) return 'scrapbook'

  return 'gallery'
}

// =====================================================
// 5. INDIVIDUAL PHOTO CUSTOMISATION
// =====================================================
//
// IMPORTANT:
// Use original photo IDs.
//
// Changing file changes the photograph.
// Changing caption changes the caption.
// Changing note changes description.
// Changing page changes its page assignment.
//
// fit:
// cover / contain
//
// position:
// center / top / bottom / 50% 25% / left center
//
// =====================================================

export const PHOTO_OVERRIDES: Partial<
  Record<number, Partial<Omit<PhotoDetails, 'id'>>>
> = {

  // Main photograph
  1: {
    file: 'acute.jpeg',
    caption: 'The girl who makes ordinary moments beautiful',
    note: 'The perfect beginning to a world dedicated to you.',
    page: 'welcome',
    fit: 'cover',
    position: 'center 25%'
  },

  // Example: Change image appearance only.
  5: {
    fit: 'cover',
    position: 'center 20%'
  },

  16: {
    fit: 'contain',
    position: 'center'
  },

  20: {
    fit: 'cover',
    position: 'top'
  },

  // Add your own customisations below.

}

// =====================================================
// 6. BUILD PHOTO COLLECTION
// =====================================================

const ORIGINAL_PHOTOS: PhotoDetails[] = Array.from(
  { length: TOTAL },
  (_, index) => {

    const id = index + 1

    const defaultFile =
      id === 1
        ? 'acute.jpeg'
        : `a${id - 1}.jpeg`

    const defaults: PhotoDetails = {

      id,

      // IMAGE IS SELECTED IN PHOTO_IMAGE_MAP
      file: PHOTO_IMAGE_MAP[id] ?? defaultFile,

      // CAPTION ALWAYS BELONGS TO ORIGINAL ID
      caption: captions[index] ?? `A lovely memory ${id}`,

      // NOTE ALWAYS BELONGS TO ORIGINAL ID
      note: notes[(id * 5 + 2) % notes.length],

      // PAGE ALWAYS BELONGS TO ORIGINAL ID
      page: pageFor(id),

      fit: 'cover',

      position: 'center'

    }

    return {
      ...defaults,
      ...PHOTO_OVERRIDES[id],
      id
    }
  }
)

// =====================================================
// 7. FINAL PHOTO COLLECTION
// =====================================================

export const PHOTO_DETAILS: PhotoDetails[] = ORIGINAL_PHOTOS

// =====================================================
// 8. HELPER FUNCTIONS
// =====================================================

// Get photo using original ID
export const getPhoto = (n: number): PhotoDetails =>
  PHOTO_DETAILS[n - 1] ?? PHOTO_DETAILS[0]

// Get caption
export const photoCaption = (n: number): string =>
  getPhoto(n)?.caption ?? ''

// Get personal note
export const photoNote = (n: number): string =>
  getPhoto(n)?.note ?? ''

// Get image filename
export const photoFile = (n: number): string =>
  getPhoto(n)?.file ?? 'acute.jpeg'

// Get image URL
export const photoSrc = (n: number): string =>
  `/images/${photoFile(n)}`

// Get all captions
export const photos: string[] =
  PHOTO_DETAILS.map(photo => photo.caption)

// Get all photo IDs
export const ALL = Array.from(
  { length: TOTAL },
  (_, index) => index + 1
)

// Get photos by page
export const getPhotosByPage = (
  page: PhotoPage
): PhotoDetails[] =>
  PHOTO_DETAILS.filter(photo => photo.page === page)
