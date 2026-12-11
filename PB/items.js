// PictureBoard list.
// There are 12 tiles, shown 4 across and 3 down, in the order listed below:
//     1  2  3  4     (top row, left to right)
//     5  6  7  8     (middle row)
//     9 10 11 12     (bottom row)
//
// For each tile:
//   image - the picture file name (png, jpg, gif, webp). It must be in the same folder as the page.
//   audio - the sound file name (mp3, wav, m4a). It plays when the tile is chosen.
//   label - OPTIONAL. The word shown under the picture.
//   say   - OPTIONAL. If the audio file is missing, the computer says this out loud instead.
//   emoji - OPTIONAL. Shown in place of the picture if the picture file is missing.
//
// - File names must match the real files EXACTLY (capital letters, spaces and the ending included).
// - Every line except the LAST one needs a comma at the end.
// - Lines starting with // are ignored.
window.HM_ITEMS = [
  // top row
  { image: "Drink.png",   audio: "Drink.mp3" },
  { image: "Snack.png",   audio: "Snack.mp3" },
  { image: "Garden.png",  audio: "Garden.mp3" },
  { image: "Help.png",    audio: "Help.mp3" },

  // middle row
  { image: "Scones.png",  audio: "Scones.mp3" },
  { image: "Holiday.png", audio: "Holiday.mp3" },
  { image: "Story.png",   audio: "Story.mp3" },
  { image: "Me.png",      audio: "Me.mp3" },

  // bottom row
  { image: "yes.png",     audio: "Yes.mp3", label: "Yes", emoji: "👍" },
  { image: "Really.png",  audio: "Really.mp3" },
  { image: "Walk.png",    audio: "Walk.mp3" },
  { image: "Started.png", audio: "Started.mp3" }   // no comma on the last one
];
