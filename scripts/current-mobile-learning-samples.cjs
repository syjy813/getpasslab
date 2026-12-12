const assert = require('node:assert/strict');
const { currentRoute } = require('./current-chapter-consolidations.cjs');
const { held } = require('./current-chapter-holds.cjs');

const replacements = {
  '/computer-literacy/written/computer-basics/character-codes/':
    '/computer-literacy/written/computer-basics/cpu-operations-control/',
  '/computer-literacy/written/spreadsheets/goal-seek/':
    '/computer-literacy/written/spreadsheets/operator-precedence/',
  '/industrial-safety/written/chemical/concentration-conversion/':
    '/industrial-safety/written/chemical/toxicity-indices/',
  '/industrial-safety/written/electrical/power-formula/':
    '/industrial-safety/written/electrical/vf-danger-energy/',
};

function mobileLearningSample(source) {
  const route = held(source) ? replacements[source] : currentRoute(source);
  assert(route && !held(route), source + ': missing public mobile learning sample');
  return route;
}

module.exports = { mobileLearningSample };
