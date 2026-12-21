// Clàr list.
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
  { image: "1.jpg",   audio: "1.mp3" },
  { image: "2.png",   audio: "2.mp3" },
  { image: "3.png",  audio: "3.mp3" },
  { image: "4.png",    audio: "4.mp3" },

  // middle row
  { image: "5.png",  audio: "5.mp3" },
  { image: "6.jpg", audio: "6.mp3" },
  { image: "7.png",   audio: "7.mp3" },
  { image: "8.png",      audio: "8.mp3",  emoji: "👍"},

  // bottom row
  { image: "9.jpg",     audio: "9.mp3" },
  { image: "10.jpg",  audio: "10.mp3" },
  { image: "11.jpg",    audio: "11.mp3" },
  { image: "12.jpg", audio: "12.mp3" }   // no comma on the last one
];
