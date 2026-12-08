export const roiAssumptions = {
  latencyReductionRate: 0.35,
  engineeringCapacityRate: 0.06,
  annualOptimizationPerRequestUsd: 0.000015,
  growthRequestLimit: 5_000_000,
  scaleRequestLimit: 50_000_000,
};

export function calculateRoi({ monthlyRequests, teamSize, baselineLatencyMs }) {
  const projectedLatencyReductionMs = Math.round(
    baselineLatencyMs * roiAssumptions.latencyReductionRate,
  );
  const reclaimedHoursPerMonth = Math.round(
    teamSize * 160 * roiAssumptions.engineeringCapacityRate,
  );
  const estimatedAnnualComputeUsd = Math.round(
    monthlyRequests * 12 * roiAssumptions.annualOptimizationPerRequestUsd,
  );
  const recommendedTier =
    monthlyRequests < roiAssumptions.growthRequestLimit
      ? "Growth"
      : monthlyRequests < roiAssumptions.scaleRequestLimit
        ? "Scale"
        : "Enterprise";

  return {
    monthlyRequests,
    teamSize,
    baselineLatencyMs,
    projectedLatencyReductionMs,
    reclaimedHoursPerMonth,
    estimatedAnnualComputeUsd,
    recommendedTier,
  };
}
