'use strict'

var tape = require('tape')
var cleanPSLG = require('../clean-pslg-3d')

function line(x, y, z) {
  var a = Math.random() * 2 * Math.PI
  var l = 1 + Math.random()
  var s = Math.random() * 2 - 1
  var dx = Math.cos(a) * l, dy = Math.sin(a) * l, dz = s * l
  return [[x - dx, y - dy, z - dz], [x + dx, y + dy, z + dz]]
}

tape('new point sits where two sloped edges meet', function(t) {
  var worst = 0
  for(var n=0; n<500; ++n) {
    var z = Math.random() * 3
    var x = Math.random(), y = Math.random()
    var points = line(x, y, z).concat(line(x, y, z))
    cleanPSLG(points, [[0, 1], [2, 3]])
    worst = Math.max(worst, Math.abs(points[4][2] - z))
  }
  t.ok(worst < 1e-6, 'largest height error ' + worst)
  t.end()
})

tape('merged points keep the lowest height', function(t) {
  var points = [[0, 0, 3], [1, 0, 0], [0, 0, 1], [0, 1, 0]]
  cleanPSLG(points, [[0, 1], [2, 3]])
  t.equal(points.length, 3)
  t.ok(points.some(function(p) { return p[0] === 0 && p[1] === 0 && p[2] === 1 }))
  t.end()
})

tape('2d points stay 2d', function(t) {
  var points = [[0, 0], [2, 2], [0, 2], [2, 0]]
  cleanPSLG(points, [[0, 1], [2, 3]])
  t.same(points[4], [1, 1])
  t.end()
})
