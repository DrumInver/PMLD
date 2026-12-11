// HeadMove picture board list.
// There are 12 tiles, shown 4 across and 3 down, in the order listed below:
//     1  2  3  4     (top row, left to right)
//     5  6  7  8     (middle row)
//     9 10 11 12     (bottom row)
//
// For each tile:
//   image - the picture file name (png, jpg, gif, webp). It must be in the same folder as the page.
//   audio - the sound file name (mp3, wav, m4a). It plays when the tile is chosen.
//   label - the word shown under the picture.
//   say   - OPTIONAL. If the audio file is missing, the computer says this out loud instead.
//   emoji - OPTIONAL. Shown in place of the picture if the picture file is missing.
//
// - File names must match the real files EXACTLY (capital letters, spaces and the ending included).
// - Every line except the LAST one needs a comma at the end.
// - Lines starting with // are ignored.
window.HM_ITEMS = [
  { image: "CS.jpeg",    audio: "CS.mp3", audio2: "CS2.mp3", audio3: "CS3.mp3" },
  { image: "AC.jpg",     audio: "AC4.mp3" , audio2: "AC2.mp3" , audio3: "CS3.mp3" },
  { image: "DS.jpg",   audio: "DS4.mp3", audio2: "DS2.mp3" , audio3: "DS3.mp3" },
  { image: "RR.jpg",     audio: "RR4.mp3" , audio2: "RR2.mp3" , audio3: "RR3.mp3" },

  { image: "Gill.jpg",    audio: "GB4.mp3" , audio2: "GB2.mp3" , audio3: "GB3.mp3" },
  { image: "RG.jpg",     audio: "RG4.mp3" , audio2: "RG2.mp3" , audio3: "RG3.mp3" },
  { image: "SR.jpg",    audio: "SR4.mp3" , audio2: "SR5.mp3" , audio3: "SR3.mp3" },
  { image: "Me.png",      audio: "Me.mp3" },

  { image: "yes.png",      audio: "Yes.mp3",      label: "Yes",      emoji: "👍" },
  { image: "Really.png",       audio: "Really.mp3" },
  { image: "Walk.png",     audio: "Walk.mp3" },
  { image: "Started.png", audio: "Started.mp3" }   // no comma on the last one
];
