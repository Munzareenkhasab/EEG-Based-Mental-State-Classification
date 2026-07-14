# EEG-Based Mental State Classification

## Overview

EEG-Based Mental State Classification is a machine learning project that analyzes Electroencephalography (EEG) signals to classify different mental or cognitive states. The project demonstrates a complete signal-processing pipeline, from raw EEG preprocessing to feature extraction, model training, evaluation, and prediction.

The primary objective is to showcase how traditional machine learning techniques can be applied to biomedical time-series data for healthcare and brain-computer interface (BCI) applications.

---

## Features

* EEG signal preprocessing
* Signal normalization and cleaning
* Bandpass filtering and basic artifact removal
* Feature extraction from EEG signals
* Multiple machine learning classifiers
* Model performance comparison
* Evaluation using standard classification metrics
* Prediction on unseen EEG samples
* Data visualization and performance plots
* Modular and extensible project structure

---

## Tech Stack

* Python 3.11
* NumPy
* Pandas
* Scikit-learn
* SciPy
* MNE-Python
* Matplotlib
* Joblib

---

## Project Structure

```text
eeg-mental-state-classification/
│
├── data/
│   ├── raw/
│   └── processed/
│
├── preprocessing/
│   └── preprocess.py
│
├── feature_engineering/
│   └── features.py
│
├── models/
│   └── train.py
│
├── inference/
│   └── predict.py
│
├── visualization/
│   └── visualize.py
│
├── utils/
│
├── saved_models/
│
├── outputs/
│
├── requirements.txt
│
└── README.md
```

---

## Machine Learning Pipeline

1. Load EEG dataset
2. Preprocess raw EEG signals
3. Remove noise and artifacts
4. Extract statistical and frequency-domain features
5. Split data into training and testing sets
6. Train multiple machine learning models
7. Evaluate model performance
8. Save the best-performing model
9. Predict mental states on new EEG samples
10. Visualize results

---

## Feature Extraction

The pipeline extracts a variety of features, including:

* Mean
* Variance
* Standard Deviation
* Root Mean Square (RMS)
* Skewness
* Kurtosis
* Delta Band Power
* Theta Band Power
* Alpha Band Power
* Beta Band Power

---

## Machine Learning Models

The project compares several classical machine learning algorithms:

* Random Forest Classifier
* Support Vector Machine (SVM)
* Logistic Regression

Performance is evaluated using cross-validation and standard classification metrics.

---

## Evaluation Metrics

* Accuracy
* Precision
* Recall
* F1-Score
* Confusion Matrix
* ROC Curve (where applicable)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/Munzareenkhasab/EEG-Based-Mental-State-Classification.git
cd EEG-Based-Mental-State-Classification
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

## Training

Run the training pipeline:

```bash
python models/train.py
```

The trained model will be stored in the `saved_models/` directory.

---

## Prediction

Run inference on new EEG data:

```bash
python inference/predict.py
```

The application loads the trained model and predicts the corresponding mental state.

---

## Visualization

The project generates visualizations including:

* Raw EEG Signals
* Filtered EEG Signals
* Feature Importance
* Confusion Matrix
* ROC Curve
* Model Performance Comparison

---

## Applications

* Brain-Computer Interfaces (BCI)
* Cognitive State Monitoring
* Mental Workload Assessment
* Healthcare Research
* Neuroinformatics
* Patient Monitoring Systems

---

## Future Improvements

* Deep Learning (CNN/LSTM/Transformer) models
* Real-time EEG streaming
* Multi-class mental state recognition
* Subject-independent learning
* Hyperparameter optimization
* Model deployment with FastAPI
* Docker support
* Cloud deployment
* Explainable AI (SHAP/LIME)

---

## License

This project is intended for educational, research, and portfolio purposes.

---

## Author

**Munzareen Khasab**

GitHub: https://github.com/Munzareenkhasab

If you're using this for interviews, I can also make it look like a polished open-source project by adding badges, architecture diagrams, sample output screenshots, and a professional project banner.
