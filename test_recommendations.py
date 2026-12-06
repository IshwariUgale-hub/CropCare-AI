
from ml.recommendations import get_recommendation

# Test with Apple Scab
result = get_recommendation("Apple___Apple_scab")

print("\nCropCare AI Recommendations")
print("---------------------------")

print("Crop:", result["crop"])
print("Disease:", result["disease"])
print("Status:", result["status"])

print("\nSymptoms:")
for symptom in result["symptoms"]:
    print("-", symptom)

print("\nManagement:")
for advice in result["management"]:
    print("-", advice)
