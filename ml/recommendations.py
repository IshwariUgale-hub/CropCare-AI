
# CropCare AI - Disease Recommendations
# Supports all 38 PlantVillage classes

DISEASE_INFO = {

    # APPLE
    "Apple___Apple_scab": {
        "disease": "Apple Scab",
        "status": "Diseased",
        "symptoms": [
            "Olive-green or dark spots on leaves",
            "Dark scabby lesions on fruits",
            "Infected leaves may become distorted"
        ],
        "management": [
            "Remove fallen infected leaves.",
            "Maintain good air circulation through appropriate pruning.",
            "Avoid prolonged leaf wetness where practical.",
            "Consult a local agricultural expert for suitable disease management."
        ]
    },

    "Apple___Black_rot": {
        "disease": "Apple Black Rot",
        "status": "Diseased",
        "symptoms": [
            "Brown circular spots on leaves",
            "Dark lesions on fruits",
            "Affected fruits may decay"
        ],
        "management": [
            "Remove infected fruits and dead branches.",
            "Keep the orchard clean.",
            "Maintain appropriate pruning and sanitation.",
            "Seek local agricultural guidance."
        ]
    },

    "Apple___Cedar_apple_rust": {
        "disease": "Cedar Apple Rust",
        "status": "Diseased",
        "symptoms": [
            "Yellow-orange spots on leaves",
            "Orange structures may appear underneath leaves",
            "Severe infection may cause premature leaf drop"
        ],
        "management": [
            "Monitor apple trees regularly.",
            "Remove infected plant material where appropriate.",
            "Consider alternate host plants when planning orchard management.",
            "Consult an agricultural expert for local control measures."
        ]
    },

    "Apple___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Keep the growing area clean."
        ]
    },

    # BLUEBERRY
    "Blueberry___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain suitable soil moisture and acidity.",
            "Monitor leaves and stems regularly."
        ]
    },

    # CHERRY
    "Cherry_(including_sour)___Powdery_mildew": {
        "disease": "Cherry Powdery Mildew",
        "status": "Diseased",
        "symptoms": [
            "White powder-like growth on leaves",
            "Leaf curling or distortion",
            "Affected leaves may show reduced growth"
        ],
        "management": [
            "Remove severely affected plant material where appropriate.",
            "Maintain good air circulation.",
            "Avoid excessive nitrogen application.",
            "Seek local agricultural guidance."
        ]
    },

    "Cherry_(including_sour)___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Keep the growing area clean."
        ]
    },

    # CORN
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
        "disease": "Corn Gray Leaf Spot",
        "status": "Diseased",
        "symptoms": [
            "Rectangular gray or brown lesions on leaves",
            "Lesions may develop between leaf veins",
            "Severe infection may reduce healthy leaf area"
        ],
        "management": [
            "Monitor the crop regularly.",
            "Use crop rotation where suitable.",
            "Manage crop residue appropriately.",
            "Consult an agricultural expert for locally suitable control."
        ]
    },

    "Corn_(maize)___Common_rust_": {
        "disease": "Corn Common Rust",
        "status": "Diseased",
        "symptoms": [
            "Small reddish-brown raised pustules on leaves",
            "Pustules may appear on both leaf surfaces",
            "Severe infection may cause leaf drying"
        ],
        "management": [
            "Monitor leaves regularly.",
            "Grow locally recommended resistant varieties where available.",
            "Maintain balanced crop nutrition.",
            "Seek local agricultural advice."
        ]
    },

    "Corn_(maize)___Northern_Leaf_Blight": {
        "disease": "Corn Northern Leaf Blight",
        "status": "Diseased",
        "symptoms": [
            "Long cigar-shaped gray-green lesions",
            "Lesions may turn brown",
            "Affected leaves may dry under severe infection"
        ],
        "management": [
            "Use resistant varieties where available.",
            "Practice suitable crop rotation.",
            "Manage infected crop residue.",
            "Consult a local agricultural expert."
        ]
    },

    "Corn_(maize)___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular field monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Monitor leaves for new symptoms."
        ]
    },

    # GRAPE
    "Grape___Black_rot": {
        "disease": "Grape Black Rot",
        "status": "Diseased",
        "symptoms": [
            "Brown circular leaf spots",
            "Dark lesions on berries",
            "Infected berries may become shriveled"
        ],
        "management": [
            "Remove infected berries and plant debris where appropriate.",
            "Maintain canopy ventilation.",
            "Monitor vines regularly.",
            "Seek local agricultural guidance."
        ]
    },

    "Grape___Esca_(Black_Measles)": {
        "disease": "Grape Esca (Black Measles)",
        "status": "Diseased",
        "symptoms": [
            "Discolored areas between leaf veins",
            "Leaf margins may show drying",
            "Dark spots may appear on berries"
        ],
        "management": [
            "Monitor vines for recurring symptoms.",
            "Remove severely affected plant material where appropriate.",
            "Use suitable pruning and sanitation practices.",
            "Consult a viticulture specialist."
        ]
    },

    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
        "disease": "Grape Leaf Blight",
        "status": "Diseased",
        "symptoms": [
            "Brown or dark leaf spots",
            "Affected areas may expand",
            "Severe infection may cause leaf drying"
        ],
        "management": [
            "Remove infected fallen leaves where appropriate.",
            "Maintain good canopy ventilation.",
            "Monitor vines regularly.",
            "Seek local agricultural advice."
        ]
    },

    "Grape___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular vine monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Keep the vineyard clean."
        ]
    },

    # ORANGE
    "Orange___Haunglongbing_(Citrus_greening)": {
        "disease": "Citrus Greening (HLB)",
        "status": "Diseased",
        "symptoms": [
            "Asymmetrical yellow mottling on leaves",
            "Yellow shoots may develop",
            "Fruits may become misshapen or unevenly colored"
        ],
        "management": [
            "Seek confirmation from a qualified citrus expert.",
            "Monitor for citrus psyllid vectors.",
            "Use certified disease-free planting material.",
            "Follow local agricultural disease-management guidance."
        ]
    },

    # PEACH
    "Peach___Bacterial_spot": {
        "disease": "Peach Bacterial Spot",
        "status": "Diseased",
        "symptoms": [
            "Small dark spots on leaves",
            "Spots may develop yellow margins",
            "Affected leaf tissue may fall out"
        ],
        "management": [
            "Use suitable resistant varieties where available.",
            "Remove infected plant debris where appropriate.",
            "Avoid unnecessary handling of wet plants.",
            "Consult a local agricultural expert."
        ]
    },

    "Peach___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Monitor trees regularly.",
            "Maintain balanced irrigation and nutrition.",
            "Keep the orchard clean."
        ]
    },

    # PEPPER
    "Pepper,_bell___Bacterial_spot": {
        "disease": "Bell Pepper Bacterial Spot",
        "status": "Diseased",
        "symptoms": [
            "Small dark water-soaked-looking leaf spots",
            "Yellowing around affected spots",
            "Raised spots may occur on fruits"
        ],
        "management": [
            "Use disease-free seeds and seedlings.",
            "Avoid overhead irrigation where practical.",
            "Remove infected plant debris appropriately.",
            "Seek local agricultural guidance."
        ]
    },

    "Pepper,_bell___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Monitor leaves and fruits."
        ]
    },

    # POTATO
    "Potato___Early_blight": {
        "disease": "Potato Early Blight",
        "status": "Diseased",
        "symptoms": [
            "Brown spots with concentric ring patterns",
            "Yellowing around affected areas",
            "Older leaves are often affected first"
        ],
        "management": [
            "Remove severely affected leaves where appropriate.",
            "Avoid overhead irrigation where practical.",
            "Maintain suitable plant spacing.",
            "Consult an agricultural expert for local disease management."
        ]
    },

    "Potato___Late_blight": {
        "disease": "Potato Late Blight",
        "status": "Diseased",
        "symptoms": [
            "Irregular dark or water-soaked-looking leaf patches",
            "Brown lesions on leaves",
            "Pale growth may appear around lesions in humid conditions"
        ],
        "management": [
            "Monitor plants frequently, especially in cool and humid conditions.",
            "Remove infected plant material where appropriate.",
            "Avoid prolonged leaf wetness.",
            "Seek prompt local agricultural guidance."
        ]
    },

    "Potato___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Monitor leaves and stems regularly."
        ]
    },

    # RASPBERRY
    "Raspberry___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular monitoring.",
            "Maintain suitable soil moisture.",
            "Keep the growing area clean."
        ]
    },

    # SOYBEAN
    "Soybean___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Monitor plants regularly.",
            "Maintain balanced irrigation and nutrition.",
            "Check leaves for new symptoms."
        ]
    },

    # SQUASH
    "Squash___Powdery_mildew": {
        "disease": "Squash Powdery Mildew",
        "status": "Diseased",
        "symptoms": [
            "White powder-like patches on leaves",
            "Patches may spread across leaf surfaces",
            "Affected leaves may turn yellow or dry"
        ],
        "management": [
            "Remove severely affected leaves where appropriate.",
            "Maintain good plant spacing and airflow.",
            "Avoid excessive nitrogen application.",
            "Consult local agricultural guidance."
        ]
    },

    # STRAWBERRY
    "Strawberry___Leaf_scorch": {
        "disease": "Strawberry Leaf Scorch",
        "status": "Diseased",
        "symptoms": [
            "Small dark purple or reddish spots",
            "Leaf areas may become brown and scorched",
            "Severely affected leaves may dry"
        ],
        "management": [
            "Remove infected leaves where appropriate.",
            "Maintain suitable plant spacing.",
            "Avoid prolonged leaf wetness.",
            "Seek local agricultural guidance."
        ]
    },

    "Strawberry___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Remove dead plant material where appropriate."
        ]
    },

    # TOMATO
    "Tomato___Bacterial_spot": {
        "disease": "Tomato Bacterial Spot",
        "status": "Diseased",
        "symptoms": [
            "Small dark spots on leaves",
            "Yellowing around affected areas",
            "Raised lesions may appear on fruits"
        ],
        "management": [
            "Use disease-free seeds and seedlings.",
            "Avoid overhead irrigation where practical.",
            "Remove infected plant debris appropriately.",
            "Consult a local agricultural expert."
        ]
    },

    "Tomato___Early_blight": {
        "disease": "Tomato Early Blight",
        "status": "Diseased",
        "symptoms": [
            "Brown spots with concentric rings",
            "Yellowing around affected areas",
            "Older leaves are often affected first"
        ],
        "management": [
            "Remove affected leaves where appropriate.",
            "Avoid overhead irrigation where practical.",
            "Maintain suitable plant spacing.",
            "Seek local agricultural guidance."
        ]
    },

    "Tomato___Late_blight": {
        "disease": "Tomato Late Blight",
        "status": "Diseased",
        "symptoms": [
            "Irregular water-soaked-looking leaf patches",
            "Brown or dark lesions",
            "Pale growth may appear around lesions in humid conditions"
        ],
        "management": [
            "Monitor plants frequently.",
            "Remove infected plant material where appropriate.",
            "Avoid prolonged leaf wetness.",
            "Consult a local agricultural expert promptly."
        ]
    },

    "Tomato___Leaf_Mold": {
        "disease": "Tomato Leaf Mold",
        "status": "Diseased",
        "symptoms": [
            "Pale green or yellow patches on upper leaf surfaces",
            "Olive-green growth may appear underneath leaves",
            "Affected leaves may curl and dry"
        ],
        "management": [
            "Improve ventilation around plants.",
            "Avoid excessive humidity where practical.",
            "Remove affected leaves where appropriate.",
            "Seek local agricultural guidance."
        ]
    },

    "Tomato___Septoria_leaf_spot": {
        "disease": "Tomato Septoria Leaf Spot",
        "status": "Diseased",
        "symptoms": [
            "Small circular spots with gray centers",
            "Dark margins around leaf spots",
            "Older leaves are often affected first"
        ],
        "management": [
            "Remove infected lower leaves where appropriate.",
            "Avoid overhead irrigation.",
            "Maintain good plant spacing.",
            "Consult a local agricultural expert."
        ]
    },

    "Tomato___Spider_mites Two-spotted_spider_mite": {
        "disease": "Tomato Spider Mites",
        "status": "Diseased",
        "symptoms": [
            "Tiny pale speckles on leaves",
            "Yellowing or bronzing of leaves",
            "Fine webbing may appear during heavier infestations"
        ],
        "management": [
            "Inspect the undersides of leaves.",
            "Monitor pest populations regularly.",
            "Protect beneficial insects where practical.",
            "Seek local agricultural pest-management advice."
        ]
    },

    "Tomato___Target_Spot": {
        "disease": "Tomato Target Spot",
        "status": "Diseased",
        "symptoms": [
            "Brown circular lesions with concentric rings",
            "Spots may occur on leaves and stems",
            "Affected leaves may yellow and drop"
        ],
        "management": [
            "Remove infected plant debris where appropriate.",
            "Maintain good air circulation.",
            "Avoid prolonged leaf wetness.",
            "Consult local agricultural guidance."
        ]
    },

    "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
        "disease": "Tomato Yellow Leaf Curl Virus",
        "status": "Diseased",
        "symptoms": [
            "Upward curling of leaves",
            "Yellowing of leaf margins",
            "Stunted plant growth"
        ],
        "management": [
            "Monitor for whitefly populations.",
            "Use healthy planting material.",
            "Remove severely affected plants where appropriate.",
            "Follow local agricultural vector-management guidance."
        ]
    },

    "Tomato___Tomato_mosaic_virus": {
        "disease": "Tomato Mosaic Virus",
        "status": "Diseased",
        "symptoms": [
            "Light and dark green mosaic patterns on leaves",
            "Leaf distortion",
            "Plant growth may become stunted"
        ],
        "management": [
            "Use certified disease-free seeds.",
            "Sanitize tools and hands between plants.",
            "Remove infected plants where appropriate.",
            "Consult a local agricultural expert."
        ]
    },

    "Tomato___healthy": {
        "disease": "Healthy",
        "status": "Healthy",
        "symptoms": ["No obvious disease symptoms detected in the image."],
        "management": [
            "Continue regular crop monitoring.",
            "Maintain balanced irrigation and nutrition.",
            "Monitor leaves, stems and fruits."
        ]
    }
}


def get_recommendation(disease_key):

    # Extract crop name directly from the model class
    crop = disease_key.split("___")[0]

    # Get disease information
    info = DISEASE_INFO.get(disease_key)

    # Always return the crop name, even if advice is unavailable
    if info is None:
        return {
            "crop": crop,
            "disease": disease_key.split("___")[-1].replace("_", " "),
            "status": "Information unavailable",
            "symptoms": [
                "Disease-specific information is not available yet."
            ],
            "management": [
                "Monitor the crop carefully.",
                "Consult a local agricultural expert."
            ]
        }

    # Add crop name to the returned information
    return {
        "crop": crop,
        **info
    }
