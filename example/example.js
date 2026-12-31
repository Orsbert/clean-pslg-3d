var cleanPSLG = require("../clean-pslg-3d");

// Every point is [x, y, z], where z is the height
var points = [
  [0.25, 0.5, 0.3],
  [0.75, 0.5, 0.7],
  [0.5, 0.25, 0.6],
  [0.5, 0.75, 0.4],
  [0.25, 0.25, 0.5],
  [0.75, 0.75, 0.5],
  [0.25, 0.75, 0.8],
  [0.75, 0.25, 0.2],
];

// Every edge is a pair of indices into points
var edges = [
  [0, 1],
  [2, 3],
  [4, 5],
  [6, 7],
];

// points and edges are changed in place
if (cleanPSLG(points, edges)) {
  console.log("cleaned up the graph");
}

console.log("points =", points);
console.log("edges =", edges);
