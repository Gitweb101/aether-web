import { useMemo, useState } from "react";
import { calculateRoi, roiAssumptions } from "../utils/roiModel.js";

const initialInputs = {
  monthlyRequests: 5_000_000,
  teamSize: 12,
  baselineLatencyMs: 420,
};

const numberFormat = new Intl.NumberFormat("en-US");
const currencyFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function rangeProgress(value, min, max) {
  return `${((value - min) / (max - min)) * 100}%`;
}

export default function RoiCalculator({ onUseEstimate }) {
  const [inputs, setInputs] = useState(initialInputs);
  const result = useMemo(() => calculateRoi(inputs), [inputs]);

  function updateInput(event) {
    const { name, value } = event.target;
    setInputs((current) => ({ ...current, [name]: Number(value) }));
  }

  return (
    <section className="content-section roi-section" id="roi" aria-labelledby="roi-title">
      <div className="section-heading">
        <h2 id="roi-title">Model an operating scenario</h2>
        <p>Adjust the inputs to see a deterministic, illustrative estimate.</p>
      </div>
      <div className="roi-layout">
        <div className="roi-controls">
          <label className="range-field" htmlFor="monthly-requests">
            <span>Monthly requests</span>
            <output htmlFor="monthly-requests">{numberFormat.format(inputs.monthlyRequests)}</output>
            <input
              id="monthly-requests"
              name="monthlyRequests"
              type="range"
              min="100000"
              max="100000000"
              step="100000"
              value={inputs.monthlyRequests}
              style={{ "--range-progress": rangeProgress(inputs.monthlyRequests, 100000, 100000000) }}
              onChange={updateInput}
            />
          </label>
          <label className="range-field" htmlFor="team-size">
            <span>Engineering team size</span>
            <output htmlFor="team-size">{inputs.teamSize} people</output>
            <input
              id="team-size"
              name="teamSize"
              type="range"
              min="2"
              max="100"
              step="1"
              value={inputs.teamSize}
              style={{ "--range-progress": rangeProgress(inputs.teamSize, 2, 100) }}
              onChange={updateInput}
            />
          </label>
          <label className="range-field" htmlFor="baseline-latency">
            <span>Baseline P99 latency</span>
            <output htmlFor="baseline-latency">{inputs.baselineLatencyMs} ms</output>
            <input
              id="baseline-latency"
              name="baselineLatencyMs"
              type="range"
              min="50"
              max="1500"
              step="10"
              value={inputs.baselineLatencyMs}
              style={{ "--range-progress": rangeProgress(inputs.baselineLatencyMs, 50, 1500) }}
              onChange={updateInput}
            />
          </label>
        </div>

        <div className="roi-results" aria-live="polite">
          <div className="roi-tier">
            <span>Example tier fit</span>
            <strong>{result.recommendedTier}</strong>
          </div>
          <dl className="result-list">
            <div>
              <dt>Projected latency reduction</dt>
              <dd>{result.projectedLatencyReductionMs} ms</dd>
            </div>
            <div>
              <dt>Reclaimed engineering time</dt>
              <dd>{result.reclaimedHoursPerMonth} h / month</dd>
            </div>
            <div>
              <dt>Annual compute optimization</dt>
              <dd>{currencyFormat.format(result.estimatedAnnualComputeUsd)}</dd>
            </div>
          </dl>
          <button className="button button-primary" type="button" onClick={() => onUseEstimate(result)}>
            Request this estimate
          </button>
        </div>
      </div>
      <p className="assumptions-note">
        Illustrative assumptions: {Math.round(roiAssumptions.latencyReductionRate * 100)}% latency
        reduction, {Math.round(roiAssumptions.engineeringCapacityRate * 100)}% team capacity reclaimed,
        and ${roiAssumptions.annualOptimizationPerRequestUsd.toFixed(6)} per annual request.
        Validate these inputs before using the estimate for a business decision.
      </p>
    </section>
  );
}
