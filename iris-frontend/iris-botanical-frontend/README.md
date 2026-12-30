# IRIS / LAB — Botanical Intelligence

A responsive React + Vite + Tailwind CSS frontend for an Iris flower identification product. Includes overview, specimen input and prediction report, model insights, and prediction history.

## Requirements
- Node.js 18+ (current LTS recommended)
- npm

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Demo mode and FastAPI integration

The app starts in mock mode. The mock predictor is illustrative only and is clearly labelled in the UI. It does not represent a trained model's performance.

`.env.example`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_USE_MOCK_API=true
```

When the FastAPI service is ready, set `VITE_USE_MOCK_API=false`, restart Vite, and expose:

- `POST /predict`
- `GET /health`
- `GET /model-info`

### Expected request for `POST /predict`

```json
{
  "sepal_length": 5.1,
  "sepal_width": 3.5,
  "petal_length": 1.4,
  "petal_width": 0.2
}
```

### Suggested response for `POST /predict`

```json
{
  "prediction": "setosa",
  "votes": { "setosa": 5, "versicolor": 0, "virginica": 0 }
}
```

`prediction` can be `setosa`, `versicolor`, or `virginica` (the UI also accepts `Iris setosa` style labels). `votes` should contain class-wise neighbour counts. If your API uses different field names, adapt the mapping in `src/services/api.js` or `src/components/PredictionResult.jsx`.

### Suggested response for `GET /model-info`

```json
{
  "accuracy": 0.9667,
  "confusion_matrix": [[10, 0, 0], [0, 9, 1], [0, 0, 10]],
  "n_neighbors": 5,
  "feature_names": ["sepal_length", "sepal_width", "petal_length", "petal_width"]
}
```

Only values returned by your trained backend should be treated as actual model metrics. The UI intentionally displays no accuracy or confusion matrix in mock mode.

## Project structure

```text
src/
  components/   Reusable navigation, metric, flower and result components
  data/         Dataset summary and species display metadata
  pages/        Overview, Identify, Insights and History screens
  services/     Mock / FastAPI request layer
  App.jsx       Application state and page navigation
  styles.css    Responsive product styling
public/flowers/ Local botanical SVG illustrations
```

## Notes
- Prediction history is kept in React state for the current browser session; refresh clears it.
- CSV export and clear-history actions work locally.
- Form validation checks required, numeric, positive measurements up to 10 cm.
- The mock service returns illustrative class votes; it is not a real KNN inference engine.
