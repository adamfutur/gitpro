const { statusForHighIsGood, statusForHighIsBad, STATUS_LABEL, STATUS_VAR } = require('../dist/status.cjs');

describe('repository health thresholds', () => {
  test.each([[0,'critical'],[39,'critical'],[40,'serious'],[59,'serious'],[60,'warning'],[79,'warning'],[80,'good'],[100,'good']])('health score %i => %s', (score, expected) => {
    expect(statusForHighIsGood(score)).toBe(expected);
  });
  test.each([[0,'good'],[39,'good'],[40,'warning'],[59,'warning'],[60,'serious'],[79,'serious'],[80,'critical'],[100,'critical']])('risk score %i => %s', (score, expected) => {
    expect(statusForHighIsBad(score)).toBe(expected);
  });
  test('every status has a display label and CSS variable', () => {
    for (const level of ['good','warning','serious','critical']) {
      expect(STATUS_LABEL[level]).toEqual(expect.any(String));
      expect(STATUS_VAR[level]).toBe('var(--status-' + level + ')');
    }
  });
});
