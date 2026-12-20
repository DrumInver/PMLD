// Edit this file to change the picture, the hotspots or the sounds.
// Positions are in picture pixels (picture is 1536 x 1024). Tick "Show hotspots" in the staff panel to check them.
// cx, cy = centre of the hotspot; rx, ry = half-width and half-height.
// If a sound file is missing, the browser speaks the dinosaur's name instead.
window.PICTURE = "dinosaurs.jpg";
window.PIC_W = 1536;
window.PIC_H = 1024;
window.DINOS = [
  { name: "Tyrannosaurus rex", audio: "sounds/trex.mp3",          cx: 430,  cy: 215, rx: 290, ry: 195 },
  { name: "Triceratops",       audio: "sounds/tri.mp3",   cx: 235,  cy: 545, rx: 250, ry: 135 },
  { name: "Stegosaurus",       audio: "sounds/steg.mp3",   cx: 850,  cy: 440, rx: 300, ry: 135 },
  { name: "Brachiosaurus",     audio: "sounds/brac.mp3", cx: 1270, cy: 230, rx: 250, ry: 225 },
  { name: "Velociraptor",      audio: "sounds/vel.mp3",  cx: 1360, cy: 555, rx: 170, ry: 115 },
  { name: "Spinosaurus",       audio: "sounds/spine.mp3",   cx: 570,  cy: 790, rx: 410, ry: 175 },
  { name: "Parasaurolophus",   audio: "sounds/para.mp3", cx: 1210, cy: 810, rx: 330, ry: 175 }
];
