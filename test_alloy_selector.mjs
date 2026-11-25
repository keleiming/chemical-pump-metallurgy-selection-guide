import assert from 'node:assert/strict';
import { listServices, searchChemicalService } from './alloy_selector.mjs';

const all = listServices();
assert.equal(all.length, 25, 'Should contain 25 structured industrial chemical services');
const hypo = searchChemicalService('hypochlorite');
assert.ok(hypo.length >= 1 && hypo[0].primary_alloy.includes('Titanium'));
const sxew = searchChemicalService('sx-ew');
assert.ok(sxew.length === 1 && sxew[0].primary_alloy.includes('CD4MCu'));
const hf = searchChemicalService('fluorosilicic');
assert.ok(hf.length === 1 && hf[0].avoid_alloys.includes('Titanium'));
console.log('METALLURGY TESTS PASSED:', { services: all.length, hypo: hypo[0].primary_alloy, sxew: sxew[0].primary_alloy });
