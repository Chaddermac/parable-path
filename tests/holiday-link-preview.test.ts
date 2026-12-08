import test from 'node:test';
import assert from 'node:assert/strict';
import { holidayLinkPreviewPath, holidaySharedResultUrl, holidayCardPath } from '../lib/holiday/card-formats.ts';

test('message preview uses dedicated globe artwork without changing downloadable cards', () => {
  const preview = new URL(holidayLinkPreviewPath('scarcity~settling', true), 'https://parablepath.com');
  assert.equal(preview.pathname, '/api/holiday/card/scarcity~settling');
  assert.equal(preview.searchParams.get('preview'), '1');
  assert.equal(preview.searchParams.get('tentative'), '1');
  assert.equal(new URL(holidayCardPath('control', {format:'square'}), preview).searchParams.has('preview'), false);
});
test('shared links open the same results and retain tied stories, response count and anchor', () => {
  const url = new URL(holidaySharedResultUrl('/holidayedition/results/scarcity~settling?responses=10&also=control#holiday-result', 'https://www.parablepath.com'));
  assert.equal(url.pathname, '/holidayedition/results/scarcity~settling');
  assert.equal(url.searchParams.get('responses'), '10');
  assert.equal(url.searchParams.get('also'), 'control');
  assert.equal(url.searchParams.get('share'), 'globe-1');
  assert.equal(url.hash, '#holiday-result');
});
