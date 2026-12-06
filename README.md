prototype (Build first)
1. Upload plant/leaf photograph.
2. AI disease prediction.
3. Healthy or diseased classification.
4. Display disease name.
5. Display prediction confidence percentage.
6. Show possible symptoms.
7. Show basic treatment and prevention suggestions.

Full-stack application
- Farmer registration and login.
- Personal farming dashboard.
- Previous disease detection history.
- Crop-wise disease statistics.
- Weather and farming information.
- Regional language support.
- Downloadable diagnosis report.


ml moodel : MobileNetV2
Lightweight image classification model

Model	               Purpose
EfficientNetB0	       Alternative for image classification
ResNet50	           Deeper image classification model
YOLO	               Detect multiple objects or affected regions
Vision                 Transformer	Advanced image recognition experiment


Dataset :
PlantVillage — primary dataset for your first prototype. Contains healthy and diseased plant leaf images.
PlantDoc — useful for testing on more realistic field photographs.


Technology stack:

1)prototype
Python  :Main programming language

TensorFlow / Keras: ML model development

Streamlit: Quick interactive UI

Google Colab: Train model using available GPU

2)full stack:
Layer	        Technology
Frontend	    React + Vite
Styling	        Tailwind CSS
Backend	        FastAPI
AI model	    TensorFlow / Keras
Database	    PostgreSQL
Image storage	Supabase Storage
IoT	             ESP32 + MQTT