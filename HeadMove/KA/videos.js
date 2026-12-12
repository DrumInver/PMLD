// HeadMove video list.
// Videos are shown TWO AT A TIME, in the order listed: the 1st and 2nd, then the 3rd and 4th, and so on.
// The first of each pair is chosen by looking LEFT, the second by looking RIGHT.
// After a video has played, the next pair appears. When the list is finished, staff press "Restart list".
// If the list has an odd number of videos, the last one is paired with a randomly chosen earlier one.
//
// - "file" must match the video's name in the folder EXACTLY (capital letters, spaces and .mp4 included).
// - "label" is the name shown on screen.
// - Every line except the LAST one needs a comma at the end.
// - Lines starting with // are ignored, so a video on such a line will NOT appear.
window.HM_VIDEOS = [
  { file: "Video 1.mp4",  label: "Postman Pat Deep" },            // pair 1, LEFT
  { file: "Video 2.mp4",  label: "Octonauts" },           // pair 1, RIGHT
  { file: "Video 3.mp4",  label: "Numberjacks" },          // pair 2, LEFT
  { file: "Video 4.mp4",  label: "Postman Pat" },      // pair 2, RIGHT
  { file: "Video 5.mp4",  label: "Tom + Jerry" },      // pair 3, LEFT
  { file: "Video 6.mp4",  label: "Post Pat" },         // pair 3, RIGHT
  { file: "Video 7.mp4",  label: "Frozen Duck" },          // pair 4, LEFT
  { file: "Video 8.mp4",  label: "Ocean" },            // pair 4, RIGHT
  { file: "Video 9.mp4",  label: "Down by the Bay" },  // pair 5, LEFT
  { file: "Video 10.mp4", label: "Swashbuckle" },            // pair 5, RIGHT
  { file: "Video 11.mp4", label: "Dinosaurs" },        // pair 6, LEFT
  { file: "Video 12.mp4", label: "Head, Shoulders" }   // pair 6, RIGHT (no comma on the last one)
];