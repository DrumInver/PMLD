// ChatterDots list.
// There are 7 circles: 4 across the top and 3 below, in the order listed below:
//     1  2  3  4     (top row, left to right)
//       5  6  7      (bottom row, left to right)
// Only the first 7 entries are used. Any more are ignored.
//
// For each circle:
//   image  - the picture file name (png, jpg, gif, webp). It must be in the same folder as the page.
//   audio  - the first sound file name (mp3, wav, m4a). It plays when the circle is chosen.
//   audio2 - OPTIONAL. A second sound. It plays the next time the same circle is chosen.
//   audio3 - OPTIONAL. A third sound. It plays the time after that, then it starts again from `audio`.
//   label  - OPTIONAL. The word shown over the picture.
//   say    - OPTIONAL. If the audio file is missing, the computer says this out loud instead.
//   say2, say3 - OPTIONAL. The same, for audio2 and audio3.
//   emoji  - OPTIONAL. Shown in place of the picture if the picture file is missing.
//
// - File names must match the real files EXACTLY (capital letters, spaces and the ending included).
// - Every line except the LAST one needs a comma at the end.
// - Lines starting with // are ignored.
//
// Note: the third sound for the second circle (AC) is CS3.mp3 on purpose.
window.HM_ITEMS = [
  // top row
  { image: "CS.jpeg", audio: "CS.mp3",  audio2: "CS2.mp3", audio3: "CS3.mp3" },
  { image: "AC.jpg",  audio: "AC4.mp3", audio2: "AC2.mp3", audio3: "CS3.mp3" },
  { image: "DS.jpg",  audio: "DS4.mp3", audio2: "DS2.mp3", audio3: "DS3.mp3" },
  { image: "RR.jpg",  audio: "RR4.mp3", audio2: "RR2.mp3", audio3: "RR3.mp3" },

  // bottom row
  { image: "Gill.jpg",  audio: "GB4.mp3", audio2: "GB2.mp3", audio3: "GB3.mp3" },
  { image: "RG.jpg",  audio: "RG4.mp3", audio2: "RG2.mp3", audio3: "RG3.mp3" },
  { image: "SR.jpg",  audio: "SR4.mp3", audio2: "SR5.mp3", audio3: "SR3.mp3" }   // no comma on the last one
];
