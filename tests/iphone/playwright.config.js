// One worker and no retries: the plan is one phone at a time, and a journey that only passes second time round is a failure.
module.exports = { testDir: '.', testMatch: 'real.spec.js', workers: 1, retries: 0, timeout: 120000, use: { actionTimeout: 20000 } };
