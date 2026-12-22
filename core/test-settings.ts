// Test settings are configuration, not code paths.
export interface TestSettings {
  section: 'PAT';
  items: number;
  secondsPerItem: number;
  /** Items per subtest, in official order. */
  mix: Record<string, number>;
  /** Full Test forms use seed set = form number + this offset, so they differ from drill sets. */
  formSeedOffset: number;
}

export const DRILL_SET_SIZE = 15;

/** Practice Full Test: all 90 prototype items at the ATDH pace of 45 s each (67:30). */
export const PAT_FULL_TEST: TestSettings = {
  section: 'PAT',
  items: 90,
  secondsPerItem: 45,
  mix: { aper: 15, view: 15, angle: 15, paper: 15, cubes: 15, spatial: 15 },
  formSeedOffset: 1000,
};

export const timeLimitSeconds = (t: TestSettings) => t.items * t.secondsPerItem;
