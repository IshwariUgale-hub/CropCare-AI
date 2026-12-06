
import json
from pathlib import Path
from ml.recommendations import get_recommendation

BASE_DIR = Path(__file__).resolve().parent
CLASS_NAMES_PATH = BASE_DIR / "models" / "class_names.json"

with open(CLASS_NAMES_PATH, "r") as file:
    class_names = json.load(file)

print("\nCROPCARE AI - ALL CLASS TEST")
print("=" * 55)

for class_name in class_names:

    result = get_recommendation(class_name)

    print(
        f'{class_name} -> '
        f'{result["crop"]} | '
        f'{result["disease"]} | '
        f'{result["status"]}'
    )

print("\nTotal classes:", len(class_names))

print(
    "Classes with detailed information:",
    sum(name in __import__(
        "ml.recommendations", fromlist=["DISEASE_INFO"]
    ).DISEASE_INFO for name in class_names)
)
