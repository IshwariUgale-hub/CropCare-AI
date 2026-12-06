
import tensorflow as tf
import numpy as np
import json
from pathlib import Path
from PIL import Image

# 1. Project paths
BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "best_model.keras"
CLASS_NAMES_PATH = BASE_DIR / "models" / "class_names.json"

# 2. Load trained model
model = tf.keras.models.load_model(MODEL_PATH)

# 3. Load class names
with open(CLASS_NAMES_PATH, "r") as file:
    class_names = json.load(file)


# 4. Prediction function
def predict_disease(image_path):

    # Open image
    image = Image.open(image_path).convert("RGB")

    # Resize image
    image = image.resize((224, 224))

    # Convert image into NumPy array
    image_array = np.array(image, dtype=np.float32)

    # Add batch dimension
    image_array = np.expand_dims(image_array, axis=0)

    # Predict
    predictions = model.predict(image_array, verbose=0)

    # Get highest probability
    predicted_index = np.argmax(predictions[0])

    disease_name = class_names[predicted_index]

    confidence = float(predictions[0][predicted_index]) * 100

    return {
        "disease": disease_name,
        "confidence": round(confidence, 2)
    }
