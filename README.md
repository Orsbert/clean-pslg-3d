# clean-pslg-3d

<img src="img/logo.gif" width="840" alt="The words CLEAN PSLG 3D start as broken lines, then get cleaned from left to right: loose ends join up and new points appear where lines cross">

*The package cleaning up its own name. Loose ends join up, and a new point (orange) appears wherever two lines cross.*

Cleans up a graph of points and lines, with support for 3D points. It splits lines where they cross, splits T-junctions, and merges duplicate points and edges.

This is a fork of [clean-pslg](https://github.com/mikolalysenko/clean-pslg) by Mikola Lysenko. I made it because I needed support for 3D points. The original works on `[x, y]`. This one takes `[x, y, z]` and gives every new point a height.

# Install

```
npm i clean-pslg-3d
```

# Example

Four lines cross at one spot, and none of them has a point there:

```javascript
var cleanPSLG = require("clean-pslg-3d");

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
```

<img src="img/example.gif" width="840" alt="Before and after, side by side: four sloped lines cross in 3D, then a new point sits where they meet and each line is split in two">

#### Output

The new point is the last one, `[0.5, 0.5, 0.5]`:

```
cleaned up the graph
points = [
  [ 0.25, 0.5, 0.3 ],
  [ 0.75, 0.5, 0.7 ],
  [ 0.5, 0.25, 0.6 ],
  [ 0.5, 0.75, 0.4 ],
  [ 0.25, 0.25, 0.5 ],
  [ 0.75, 0.75, 0.5 ],
  [ 0.25, 0.75, 0.8 ],
  [ 0.75, 0.25, 0.2 ],
  [ 0.5, 0.5, 0.5 ]
]
edges = [
  [ 0, 8 ], [ 1, 8 ],
  [ 2, 8 ], [ 3, 8 ],
  [ 4, 8 ], [ 5, 8 ],
  [ 6, 8 ], [ 7, 8 ],
  [ 8, 8 ]
]
```

# How heights work

Crossings and duplicates are found from above, using only `x` and `y`. Then the height is worked out.

#### Duplicate points

Points with the same `x` and `y` become one, at the **lowest** height.

<img src="img/duplicates.gif" width="840" alt="Before and after, side by side: two points at the same x and y become one, at the lower height">

#### T-junctions

The line is split where the other one touches it. If their heights differ, the **lowest** one is used.

<img src="img/tjunction.gif" width="840" alt="Before and after, side by side: a line is split where the end of another line touches it">

#### One line over another

They are joined, even if they don't touch in 3D. The new point sits on one of the two lines, and the other line bends to reach it.

<img src="img/bridge.gif" width="840" alt="Before and after, side by side: two lines at different heights are joined at one point">

So this is not for graphs where one line should pass over another, like a bridge over a road.

# API

#### `require('clean-pslg-3d')(points, edges[, colors])`

Cleans up the graph in place.

- `points` is an array of `[x, y, z]`. Plain `[x, y]` points work too, and stay 2D. Don't mix the two.
- `edges` is an array of pairs of indices into `points`
- `colors` is an optional array with one color per edge. If you pass it, edges are only merged when they have the same color.

**Returns** `true` if anything had to be fixed, otherwise `false`

Good to know:

- **Your arrays are changed.** Make a deep copy first if you need the originals.
- **The direction of edges is not kept.** `[1, 0]` can come back as `[0, 1]`.
- **An edge can come back joined to itself**, like `[8, 8]` above. If you don't want those:

  ```javascript
  edges = edges.filter(function (e) {
    return e[0] !== e[1];
  });
  ```

The original was made so its output can be triangulated with [cdt2d](https://github.com/mikolalysenko/cdt2d). That still works here, because `cdt2d` reads `x` and `y`.

# Credits

The clean up itself is [Mikola Lysenko](https://github.com/mikolalysenko)'s work and uses [iterated snap rounding](http://citeseerx.ist.psu.edu/viewdoc/summary?doi=10.1.1.23.220). You can try the original 2D version in his [demo](https://mikolalysenko.github.io/clean-pslg).

(c) 2015 Mikola Lysenko. MIT License
