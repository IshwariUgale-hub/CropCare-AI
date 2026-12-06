
from ml.predict import predict_disease
from ml.recommendations import get_recommendation

import os

# Select a test image
image_folder = "dataset/val/Apple___Apple_scab"

image_files = [
    file for file in os.listdir(image_folder)
    if file.lower().endswith((".jpg", ".jpeg", ".png"))
]

if not image_files:
    raise FileNotFoundError("No image found!")

image_path = os.path.join(image_folder, image_files[0])

# Step 1: Predict disease
prediction = predict_disease(image_path)

# Step 2: Get recommendation
recommendation = get_recommendation(prediction["disease"])

# Step 3: Display complete result
print("\n========== CROPCARE AI ==========")

print("\nPREDICTION")
print("Crop:", recommendation["crop"])
print("Disease:", recommendation["disease"])
print("Confidence:", prediction["confidence"], "%")
print("Status:", recommendation["status"])

print("\nSYMPTOMS")
for symptom in recommendation["symptoms"]:
    print("-", symptom)

print("\nMANAGEMENT")
for advice in recommendation["management"]:
    print("-", advice)

print("\n=================================")
