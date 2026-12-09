
import json
from pathlib import Path
import sys

import numpy as np
import tensorflow as tf
from PIL import Image

# Ensure the project-root ml package is importable whether Uvicorn is started
# from the repository root or from the backend directory.
PROJECT_ROOT = Path(__file__).resolve().parents[3]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from ml.recommendations import get_recommendation


# Project root directory
BASE_DIR = Path(__file__).resolve().parents[3]

MODEL_PATH = BASE_DIR / "models" / "best_model.keras"
CLASS_NAMES_PATH = BASE_DIR / "models" / "class_names.json"


# Load model and class names once
model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_NAMES_PATH, "r") as file:
    class_names = json.load(file)


def predict_disease(image_path, confidence_threshold=70):

    image = Image.open(image_path).convert("RGB")

    image = image.resize((224, 224))

    image_array = np.array(image, dtype=np.float32)

    image_array = np.expand_dims(image_array, axis=0)

    predictions = model.predict(image_array, verbose=0)

    predicted_index = int(np.argmax(predictions[0]))

    class_name = class_names[predicted_index]

    confidence = float(predictions[0][predicted_index]) * 100

    crop_name, disease_name = class_name.split("___", 1)
    recommendation = get_recommendation(class_name)

    status = (
        "Healthy"
        if disease_name.lower().strip() == "healthy"
        else "Disease Detected"
    )

    return {
        "crop_name": crop_name,
        "disease": disease_name,
        "confidence": round(confidence, 2),
        "status": status,
        "confidence_threshold": int(confidence_threshold),
        "meets_confidence_threshold": confidence >= int(confidence_threshold),
        "recommendation": recommendation
    }
