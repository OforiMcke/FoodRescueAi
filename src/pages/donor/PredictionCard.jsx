import "./PredictionCard.css";

export function PredictionCard({ prediction, onConfirm, isLoading }) {
  const pct = Math.round(prediction.probability * 100);

  const deadlineTime = new Date(prediction.deadline).getTime();
  const hoursOut = Math.max(0, Math.round((deadlineTime - Date.now()) / 36e5));

  return (
    <div className="prediction-card">
      <div className="prediction-card__header">
        <span className="prediction-card__icon-trend">↗</span>
        <span className="prediction-card__badge">
          AI Prediction — {pct}% confidence
        </span>
      </div>

      <h3 className="prediction-card__title">{prediction.foodType}</h3>
      <p className="prediction-card__location">{prediction.locationName}</p>

      <div className="prediction-card__quantity-container">
        <span className="prediction-card__range">
          {prediction.qtyMinKg}–{prediction.qtyMaxKg}
        </span>
        <span className="prediction-card__unit">kg likely</span>
      </div>

      <div className="prediction-card__meta">
        <span className="prediction-card__icon-clock">🕒</span>
        <span>Move within {hoursOut} hrs</span>
      </div>

      <div className="prediction-card__progress-bar">
        <div
          style={{ width: `${pct}%` }}
          className="prediction-card__progress-fill"
        />
      </div>

      <button
        onClick={() => onConfirm(prediction.id)}
        disabled={isLoading}
        className="prediction-card__btn"
      >
        <span>Confirm donation</span>
        <span className="prediction-card__icon-arrow">→</span>
      </button>
    </div>
  );
}
