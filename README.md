# Iris Flower Identification Using K-Nearest Neighbors (KNN)

### Machine Learning Project

---

## 1. Project Overview

Iris Flower Identification is a Machine Learning project that classifies iris flowers into three different species using the K-Nearest Neighbors (KNN) algorithm.

The model analyzes four measurements of iris flowers and predicts their species based on similarities with existing training data.

## 2. Objectives

- To understand the K-Nearest Neighbors algorithm.
- To analyze the Iris flower dataset.
- To classify flowers into three different species.
- To develop a Machine Learning classification model.
- To predict flower species based on input measurements.

## 3. Dataset Description

The Iris dataset contains 150 samples belonging to three different flower species.

| Flower Species | Number of Samples |
|---|---:|
| Iris Setosa | 50 |
| Iris Versicolor | 50 |
| Iris Virginica | 50 |
| Total | 150 |

### Dataset Features

1. Sepal Length
2. Sepal Width
3. Petal Length
4. Petal Width

## 4. Algorithm Used

### K-Nearest Neighbors (KNN)

K-Nearest Neighbors is a supervised Machine Learning algorithm used for classification.

It identifies the nearest data points to a given input and predicts the class based on the majority class among its nearest neighbors.

### Working Procedure

1. Load the Iris dataset.
2. Separate input features and target labels.
3. Divide the dataset into training and testing data.
4. Apply the KNN algorithm.
5. Train the classification model.
6. Predict the flower species.
7. Evaluate the model performance.

## 5. Technologies Used

- Python
- NumPy
- Pandas
- Scikit-learn
- Matplotlib

## 6. Project Workflow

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
KNN Algorithm
     |
     v
Model Training
     |
     v
Flower Classification
     |
     v
Performance Evaluation
```

## 7. Classification Output

The model predicts one of the following iris flower species:

- Iris Setosa
- Iris Versicolor
- Iris Virginica

## 8. Project Structure

```text
Iris-Flower-Identification/
|
|-- dataset/
|   |-- iris.csv
|
|-- src/
|   |-- knn_model.py
|
|-- README.md
|
|-- requirements.txt
```

## 9. Installation and Execution

### Step 1: Clone the Repository

```bash
git clone https://github.com/Namitha1729/Iris-Flower-Identification.git
```

### Step 2: Install Required Libraries

```bash
pip install numpy pandas scikit-learn matplotlib
```

### Step 3: Run the Project

```bash
python src/knn_model.py
```

## 10. Team Members

| S.No | Name | Responsibility |
|---|---|---|
| 1 | Namitha S | Dataset Preparation |
| 2 | Monica M S | KNN Model Development |
| 3 | Nethra | Testing and Evaluation |

## 11. Future Enhancements

- Develop an interactive user interface.
- Improve classification performance through parameter tuning.
- Visualize classification results.
- Extend the model to additional flower datasets.

## 12. Conclusion

This project demonstrates the application of the K-Nearest Neighbors algorithm for Iris flower classification. It provides practical knowledge of Machine Learning, dataset preprocessing, classification and model evaluation.

---

**Project Developed Using Python and KNN**
