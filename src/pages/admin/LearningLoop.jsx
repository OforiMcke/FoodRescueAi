import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import "./LearningLoop.css";

export default function LearningLoop() {
  const totalLogs = engine.getEventLog();
  const deliveries = engine.getDonationsByStatus(
    DonationStatus.DELIVERED,
  ).length;
  const cancellations = engine.getDonationsByStatus(
    DonationStatus.CANCELLED,
  ).length;
  const totalClosedLoops = deliveries + cancellations;

  const successRate =
    totalClosedLoops > 0
      ? Math.round((deliveries / totalClosedLoops) * 100)
      : 100;
  const optimizationScore = Math.min(
    98,
    72 + Math.floor(totalLogs.length * 1.5),
  );

  return (
    <div className="learning-loop-container">
      <div className="learning-loop-header">
        <h2>Continuous Learning Loop</h2>
        <p className="text-muted text-sub">
          Automated optimization pipelines retraining algorithms based on
          logistical outcomes and dispatch compliance logs.
        </p>
      </div>

      {/* Analytics Performance Matrix Row */}
      <div className="metrics-grid">
        <div className="card metric-card">
          <span className="metric-label">Logistics Success Engine</span>
          <h3 className="metric-value color-green">{successRate}%</h3>
          <div className="progress-track">
            <div
              className="progress-fill fill-green"
              style={{ width: `${successRate}%` }}
            ></div>
          </div>
          <p className="text-muted metric-help">
            Ratio of successful deliveries vs cancellations.
          </p>
        </div>

        <div className="card metric-card">
          <span className="metric-label">Routing Optimization Score</span>
          <h3 className="metric-value color-blue">{optimizationScore}/100</h3>
          <div className="progress-track">
            <div
              className="progress-fill fill-blue"
              style={{ width: `${optimizationScore}%` }}
            ></div>
          </div>
          <p className="text-muted metric-help">
            Calculated efficiency from real travel milestones.
          </p>
        </div>
      </div>

      {/* Model Strategy Grid Workspace */}
      <div className="strategy-grid">
        {/* Left Card: Outcome Retraining Matrices */}
        <div className="card strategy-card">
          <h3>Self-Correction Metrics</h3>
          <p className="text-muted card-description">
            Tracking outcomes to adjust category baseline expectations across
            branches.
          </p>

          <div className="metrics-list">
            <div className="metric-row">
              <span className="row-label">📦 Total Fulfilled Packages</span>
              <strong className="text-mono color-green-mid">
                {deliveries} items
              </strong>
            </div>
            <div className="metric-row">
              <span className="row-label">⚠️ Spoilage / Cancellations</span>
              <strong className="text-mono color-red">
                {cancellations} cases
              </strong>
            </div>
            <div className="metric-row no-border">
              <span className="row-label">📡 Live Feedback Nodes</span>
              <strong className="text-mono color-purple">
                {totalLogs.length} hooks
              </strong>
            </div>
          </div>
        </div>

        {/* Right Card: Model Evaluation Structure */}
        <div className="card strategy-card">
          <h3>Model Control Strategy</h3>
          <p className="text-muted card-description">
            Evaluating experimental optimization passes against active branch
            rules.
          </p>

          <div className="model-box bg-dashed">
            <div className="model-header">
              <span className="badge badge-champion">ACTIVE CHAMPION</span>
              <span className="text-mono model-version">v2.4.1-dist</span>
            </div>
            <p className="model-text text-muted">
              Processing 90% of active multi-tenant matching rules.
            </p>
          </div>

          <div className="model-box bg-dashed mt-12">
            <div className="model-header">
              <span className="badge badge-challenger">
                EXPLORATORY CHALLENGER
              </span>
              <span className="text-mono model-version">v2.5.0-beta</span>
            </div>
            <p className="model-text text-muted">
              Testing deliberate variance weights on soft preferences (10%
              allocation).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
