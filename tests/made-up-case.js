// One made-up Bedside case with nothing clinical in it, for tests: Bedside only opens when there is a case to play,
// and the real ones can all be off the site (30 Dec 2026).
const CARD = {
  id: 'test-1', status: 'checked', title: 'Test', missedInRealLife: true,
  source: { cite: 'Test source.', licence: 'CC BY 4.0', via: 'Test' },
  patient: { name: 'Sam Test', initials: 'ST', age: 40, sex: 'X', intro: 'A made-up test patient.', clock: '22:00' },
  obs: { hr: '80', bp: '120/80', rr: '14', spo2: '98%', temp: '36.8', gcs: '15', high: [], q: 'test quote obs', row: 'r0' },
  ask: [{ id: 'a1', group: 'complaint', label: 'Question one', say: 'Answer one.', note: 'Note one', key: true, q: 'quote a1', row: 'r1' },
    { id: 'a2', group: 'history', label: 'Question two', say: 'Answer two.', note: 'Note two', key: false, q: 'quote a2', row: 'r2' }],
  exam: [{ id: 'e1', region: 'eyes', label: 'Look one', res: 'Finding one.', key: true, q: 'quote e1', row: 'r3' },
    { id: 'e2', region: 'chest', label: 'Look two', res: 'Finding two.', key: false, q: 'quote e2', row: 'r4' }],
  tests: [{ id: 't1', group: 'bedside', label: 'Test one', wait: 5, res: 'Result one.', flag: 'High', key: true, q: 'quote t1', row: 'r5' },
    { id: 't2', group: 'imaging', label: 'Test two', wait: 40, res: 'Result two.', low: true, q: 'quote t2', row: 'r6' }],
  calls: [{ id: 'c1', label: 'Team one', say: 'Before reply.', sayAfter: 'After reply.', after: ['t1'] }],
  worsen: [{ at: 30, unless: ['e1'], say: 'Things are slipping.', obs: { hr: '110' } }],
  dx: { options: ['Option A', 'Option B', 'Option C'], right: 2 }, dispo: { options: [{ id: 'd1', label: 'Door one' }, { id: 'd2', label: 'Door two' }], right: 'd1' },
  real: { text: 'What the real team did.', q: ['quote real'] }, learn: []
};
module.exports = { CARD };
