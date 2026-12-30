# Iris Flower Identification System

### Machine Learning and Full-Stack Application

An interactive Iris Flower Classification System built using the K-Nearest Neighbors (KNN) algorithm, Python, FastAPI and React.

## Live Application

**[Open Iris Flower Identification System](https://iris-flower-identification-dqi7.vercel.app/)**

## Project Demo

## Project Demo

<p align="center">
  <img src="iris-frontend/iris-botanical-frontend/ScreenRecording2026-12-30193350-ezgif.com-video-to-gif-converter.gif"
       alt="Iris Flower Identification Demo"
       width="800">
</p>
---

## 1. Project Overview

Iris Flower Identification is a Machine Learning project that classifies iris flowers into three different species using the K-Nearest Neighbors (KNN) algorithm.

The system analyzes four flower measurements and predicts the species based on similarities with existing training data.

The trained model is integrated with a FastAPI backend and an interactive React frontend.

## 2. Objectives

- Understand and implement the K-Nearest Neighbors algorithm.
- Analyze and preprocess the Iris dataset.
- Classify flowers into three different species.
- Train and optimize a Machine Learning classification model.
- Integrate the trained model with a REST API.
- Develop and deploy an interactive web application.

## 3. Dataset Description

The project uses the Iris dataset, originally containing 150 samples belonging to three different flower species.

Data preprocessing was performed to handle intentionally introduced data quality issues.

### Dataset Preprocessing

- Removed unnecessary whitespace from column names.
- Converted measurement values into numerical format.
- Handled missing and invalid species labels.
- Replaced invalid non-positive measurements using median imputation.
- Removed the unnecessary ID column.

After preprocessing, the final dataset contained **148 records**.

| Flower Species | Number of Samples |
|---|---:|
| Iris Setosa | 50 |
| Iris Versicolor | 48 |
| Iris Virginica | 50 |
| **Total** | **148** |

### Dataset Features

1. Sepal Length
2. Sepal Width
3. Petal Length
4. Petal Width

## 4. Algorithm Used

### K-Nearest Neighbors (KNN)

K-Nearest Neighbors is a supervised Machine Learning algorithm used for classification.

It identifies the nearest data points to a given input and predicts its class based on majority voting among its nearest neighbors.

### Model Configuration

| Parameter | Value |
|---|---|
| Algorithm | KNN |
| Number of Neighbors (K) | 7 |
| Distance Metric | Manhattan |
| Weight Function | Uniform |
| Feature Scaling | StandardScaler |

### Model Training Procedure

1. Load and preprocess the Iris dataset.
2. Separate input features and target labels.
3. Perform a stratified train-test split.
4. Apply StandardScaler.
5. Train the KNN classification pipeline.
6. Perform hyperparameter tuning using GridSearchCV.
7. Select the best model configuration.
8. Export the trained model using Joblib.

## 5. Model Evaluation

| Evaluation Metric | Result |
|---|---:|
| Cross-Validation Accuracy | 97.46% |
| Test Accuracy | 100% |
| Test Samples | 30 |

**Note:** The test split was used repeatedly during experimentation and model selection. The reported test accuracy should therefore not be treated as an independent estimate of real-world performance.

## 6. Technologies Used

### Machine Learning and Backend
- Python
- NumPy
- Pandas
- Scikit-learn
- Joblib
- FastAPI
- Uvicorn

### Frontend
- React
- Vite
- JavaScript
- CSS

### Deployment and Version Control
- Vercel
- Render
- Git
- GitHub

## 7. Project Workflow

```text
          Iris Dataset
               |
               v
        Data Preprocessing
               |
               v
         Train-Test Split
               |
               v
        Feature Scaling
               |
               v
       KNN Model Training
               |
               v
      Hyperparameter Tuning
               |
               v
       Trained Model Export
               |
               v
         FastAPI Backend
               |
               v
        React Frontend
               |
               v
       Flower Classification
               |
               v
       Prediction and Votes
```

## 8. Application Features

- Interactive flower measurement input.
- Classification of all three Iris species.
- Integration with the trained KNN model.
- Majority-voting information.
- Model configuration and information.
- Dataset insights and visualizations.
- Prediction history.

## 9. API Endpoints

The FastAPI backend provides the following endpoints:

| Endpoint | Method | Description |
|---|---|---|
| `/health` | GET | Checks backend health |
| `/model-info` | GET | Returns model configuration |
| `/predict` | POST | Predicts flower species |

**Backend:** https://iris-backend-a6l9.onrender.com

**API Documentation:** https://iris-backend-a6l9.onrender.com/docs

## 10. Installation and Execution

### Step 1: Clone the Repository

```bash
git clone https://github.com/MS04Monica/Iris-Flower-Identification.git
cd Iris-Flower-Identification
```

### Step 2: Set Up the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn main:app --reload
```

### Step 3: Set Up the Frontend

Open another terminal:

```bash
cd iris-frontend/iris-botanical-frontend
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_USE_MOCK_API=false
```

Start the frontend:

```bash
npm run dev
```

## 11. Future Enhancements

- Evaluate the model using an independent test dataset.
- Add more detailed prediction explanations.
- Explore additional classification algorithms.
- Extend the system to support larger botanical datasets.

## 12. Conclusion

This project demonstrates the complete workflow of developing a Machine Learning classification application, from dataset preprocessing and model training to backend integration and frontend deployment.

It combines Machine Learning and full-stack development to deliver an interactive Iris Flower Identification System.

---

**Developed using Python, Scikit-learn, FastAPI and React.**
