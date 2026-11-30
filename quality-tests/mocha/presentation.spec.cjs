const assert = require('node:assert/strict');
const { formatRelativeTime } = require('../dist/time.cjs');
const { getLanguageColor } = require('../dist/languageColors.cjs');

describe('repository presentation utilities', function () {
  const realNow = Date.now;
  beforeEach(() => { Date.now = () => Date.parse('2025-09-08T12:00:00Z'); });
  afterEach(() => { Date.now = realNow; });
  it('formats a recent update', () => assert.equal(formatRelativeTime('2025-09-08T11:55:00Z'), '5 minutes ago'));
  it('formats an update one day ago', () => assert.equal(formatRelativeTime('2025-09-07T12:00:00Z'), 'yesterday'));
  it('formats future timestamps', () => assert.equal(formatRelativeTime('2025-09-08T13:00:00Z'), 'in 1 hour'));
  it('preserves an invalid timestamp', () => assert.equal(formatRelativeTime('invalid-date'), 'invalid-date'));
  it('uses known language colors', () => assert.equal(getLanguageColor('TypeScript'), '#3178c6'));
  it('handles unknown or missing languages', () => {
    for (const value of ['Unknown', '', null, undefined]) assert.equal(getLanguageColor(value), '#8b949e');
  });
});
