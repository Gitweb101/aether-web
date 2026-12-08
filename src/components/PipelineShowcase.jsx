import { useState } from "react";
import { pipelineStages } from "../data/telemetryAndSdk.js";

export default function PipelineShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = pipelineStages[activeIndex];

  function handleTabKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex =
      (activeIndex + direction + pipelineStages.length) % pipelineStages.length;
    setActiveIndex(nextIndex);
    document.getElementById(`stage-tab-${pipelineStages[nextIndex].id}`)?.focus();
  }

  return (
    <section className="content-section pipeline-section" id="pipeline" aria-labelledby="pipeline-title">
      <div className="section-heading">
        <h2 id="pipeline-title">Move workloads with intent</h2>
        <p>Follow one request through a simulated edge execution path.</p>
      </div>
      <div className="pipeline-layout">
        <div className="pipeline-tabs" role="tablist" aria-label="Execution stages" onKeyDown={handleTabKeyDown}>
          {pipelineStages.map((stage, index) => (
            <button
              id={`stage-tab-${stage.id}`}
              className="pipeline-tab"
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-controls={`stage-panel-${stage.id}`}
              tabIndex={activeIndex === index ? 0 : -1}
              onClick={() => setActiveIndex(index)}
            >
              <span className="stage-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{stage.name}</span>
            </button>
          ))}
        </div>
        <div
          key={activeStage.id}
          className="pipeline-panel"
          id={`stage-panel-${activeStage.id}`}
          role="tabpanel"
          aria-labelledby={`stage-tab-${activeStage.id}`}
          tabIndex={0}
        >
          <div>
            <h3>{activeStage.title}</h3>
            <p>{activeStage.summary}</p>
          </div>
          <dl className="trace-log">
            <div>
              <dt>Event</dt>
              <dd>{activeStage.event}</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>{activeStage.detail}</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>Illustrative trace</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
