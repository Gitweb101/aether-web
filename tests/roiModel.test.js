import assert from "node:assert/strict";
import test from "node:test";
import { calculateRoi } from "../src/utils/roiModel.js";

test("calculates the illustrative ROI outputs deterministically", () => {
  const inputs = {
    monthlyRequests: 1_000_000,
    teamSize: 10,
    baselineLatencyMs: 200,
  };

  assert.deepEqual(calculateRoi(inputs), {
    ...inputs,
    projectedLatencyReductionMs: 70,
    reclaimedHoursPerMonth: 96,
    estimatedAnnualComputeUsd: 180,
    recommendedTier: "Growth",
  });
  assert.deepEqual(calculateRoi(inputs), calculateRoi(inputs));
});

test("uses the documented sample tier thresholds", () => {
  const base = { teamSize: 8, baselineLatencyMs: 300 };

  assert.equal(calculateRoi({ ...base, monthlyRequests: 4_999_999 }).recommendedTier, "Growth");
  assert.equal(calculateRoi({ ...base, monthlyRequests: 5_000_000 }).recommendedTier, "Scale");
  assert.equal(calculateRoi({ ...base, monthlyRequests: 50_000_000 }).recommendedTier, "Enterprise");
});
