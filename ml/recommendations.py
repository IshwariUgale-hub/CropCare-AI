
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


def _build_guidance(disease_key, info):
    """Return cautious, practical guidance for a PlantVillage class label.
n    Causes describe common disease-favouring conditions, not proof of the
    conditions on the farmer's field.
    """
    disease = info["disease"]
    lower = disease.lower()
    crop = disease_key.split("___", 1)[0].replace("_(maize)", " (maize)").replace("_", " ")

    if info["status"] == "Healthy":
        return {
            "overview": "No target disease pattern was identified by the model in this image. This does not guarantee that the whole plant or field is disease-free.",
            "possible_causes": [],
            "immediate_actions": [
                "Continue scouting several plants across the field, not just this leaf.",
                "Keep irrigation, drainage and crop nutrition appropriate for the crop and growth stage.",
                "Use clean tools and healthy planting material."
            ],
            "prevention": [
                "Inspect crops regularly, including leaf undersides and new growth.",
                "Avoid water stress and excessive fertilizer; follow local crop recommendations.",
                "Remove volunteer plants and crop debris when advised for the crop."
            ],
            "monitoring": [
                "Recheck representative plants in 5–7 days, and sooner if symptoms appear.",
                "Photograph any new symptoms in good light for comparison."
            ],
            "when_to_seek_help": ["Seek local agricultural advice if symptoms appear or the crop starts declining."],
        }

    if any(word in lower for word in ("virus", "mosaic", "yellow leaf curl", "citrus greening", "huanglongbing")):
        causes = [
            "The disease is associated with a plant virus or systemic pathogen; the image alone cannot confirm the infection.",
            "Insect vectors, infected planting material or contaminated tools can contribute, depending on the disease."
        ]
        actions = [
            "Separate suspect plants from routine handling where practical and avoid moving sap between plants.",
            "Disinfect pruning tools between plants using an approved method.",
            "Check for relevant insect vectors and follow local integrated pest-management advice.",
            "Ask an agricultural extension officer to confirm the diagnosis before removing valuable plants."
        ]
        prevention = [
            "Use certified disease-free seeds or planting material.",
            "Manage known insect vectors using locally approved integrated methods.",
            "Remove volunteer hosts and sanitize tools according to local guidance."
        ]
    elif any(word in lower for word in ("bacterial",)):
        causes = [
            "Bacterial diseases can spread through infected seed or planting material, splashing water, wounds and contaminated tools.",
            "Warm, wet conditions and handling plants while wet may favour spread for some bacterial diseases."
        ]
        actions = [
            "Avoid working among plants while foliage is wet.",
            "Remove badly affected plant parts only where appropriate and dispose of them according to local guidance.",
            "Clean tools between plants and avoid overhead irrigation where practical.",
            "Confirm the diagnosis before using any crop-protection product."
        ]
        prevention = [
            "Use healthy certified seed or planting material and resistant varieties where available.",
            "Improve spacing and drainage to reduce prolonged leaf wetness.",
            "Rotate crops where suitable and clean equipment after field work."
        ]
    elif any(word in lower for word in ("rust", "mildew", "blight", "scab", "rot", "leaf spot", "leaf scorch", "esca")):
        causes = [
            "This class is commonly associated with a fungal or fungus-like plant disease.",
            "Infection may be favoured by susceptible plants, infected crop residue or planting material, and suitable moisture and temperature conditions.",
            "The exact source and weather conditions on this farm cannot be determined from a leaf image alone."
        ]
        actions = [
            "Remove fallen or severely affected plant material where appropriate; do not compost diseased material unless local guidance permits.",
            "Water at the soil level where practical and avoid keeping foliage wet for long periods.",
            "Improve airflow with crop-appropriate spacing and pruning; avoid injuring plants.",
            "Check nearby plants and record whether symptoms are spreading."
        ]
        prevention = [
            "Use resistant or tolerant varieties where available.",
            "Rotate crops when suitable for the crop and pathogen; manage infected residues.",
            "Maintain recommended spacing, drainage and irrigation practices.",
            "Scout early and seek local advice on preventive crop protection when disease risk is high."
        ]
    elif "spider mite" in lower:
        causes = [
            "Spider mites are pests rather than an infectious disease; hot, dry and dusty conditions can favour outbreaks.",
            "Mites may spread between plants through contact, wind or infested planting material."
        ]
        actions = [
            "Inspect leaf undersides with a hand lens for mites, eggs and fine webbing.",
            "Avoid unnecessary broad-spectrum insecticides that may kill predatory mites.",
            "Reduce plant water stress and use locally recommended integrated mite management."
        ]
        prevention = [
            "Monitor leaf undersides regularly, especially during hot, dry weather.",
            "Manage dust and plant stress where practical and protect beneficial insects.",
            "Use only crop-labelled, locally approved controls after confirming the pest."
        ]
    else:
        causes = [
            "The model has identified a disease class, but an image cannot establish the exact cause or field conditions.",
            "Infection pressure, crop variety, weather, irrigation and field sanitation may all influence plant health."
        ]
        actions = [
            "Inspect several plants and compare symptoms with the listed signs.",
            "Remove clearly diseased debris where appropriate and keep tools clean.",
            "Avoid overhead watering where practical and monitor whether symptoms spread.",
            "Get local confirmation before applying a pesticide or removing plants."
        ]
        prevention = [
            "Use healthy planting material and crop varieties suited to the region.",
            "Maintain suitable spacing, irrigation, drainage and balanced nutrition.",
            "Scout regularly and follow crop-specific sanitation and rotation advice."
        ]

    return {
        "overview": f"{disease} is the disease class predicted for this {crop} image. Similar symptoms can have other causes, so treat this as an initial screening result rather than a confirmed field diagnosis.",
        "possible_causes": causes,
        "immediate_actions": actions,
        "prevention": prevention,
        "monitoring": [
            "Mark or photograph affected plants and check the same plants again in 3–5 days.",
            "Look for new lesions, increasing affected leaf area, wilting or spread to nearby plants.",
            "If symptoms spread rapidly or the crop is valuable, arrange an in-person diagnosis promptly."
        ],
        "when_to_seek_help": [
            "Seek an agricultural extension officer or qualified crop specialist if the diagnosis is uncertain, symptoms spread, or treatment is being considered.",
            "Use only products registered for the crop and disease in your location; follow the label, protective-equipment and pre-harvest instructions."
        ],
    }


def get_recommendation(disease_key):
    """Look up a model class and return farmer-facing guidance."""
    if not isinstance(disease_key, str) or "___" not in disease_key:
        return {
            "crop": "Unknown",
            "disease": str(disease_key or "Unknown").replace("_", " "),
            "status": "Information unavailable",
            "symptoms": ["The model class label is missing or invalid."],
            "management": ["Please verify the model output and consult a crop specialist."],
            "overview": "No recommendation can be generated for this label.",
            "possible_causes": [], "immediate_actions": [], "prevention": [],
            "monitoring": [], "when_to_seek_help": ["Verify the prediction before taking action."],
            "information_available": False,
        }

    crop, _ = disease_key.split("___", 1)
    info = DISEASE_INFO.get(disease_key)
    if info is None:
        return {
            "crop": crop,
            "disease": disease_key.split("___", 1)[1].replace("_", " "),
            "status": "Information unavailable",
            "symptoms": ["Disease-specific information is not available for this model class yet."],
            "management": ["Monitor the crop and seek local agricultural advice."],
            "overview": "This model class does not yet have a verified recommendation profile.",
            "possible_causes": [],
            "immediate_actions": ["Do not apply a treatment based only on this prediction.", "Get the result checked by an agricultural expert."],
            "prevention": ["Use healthy planting material and maintain good crop hygiene."],
            "monitoring": ["Photograph symptoms and monitor whether they spread."],
            "when_to_seek_help": ["Seek a qualified local crop specialist for diagnosis and treatment advice."],
            "information_available": False,
        }

    result = {"crop": crop, **info}
    result.update(_build_guidance(disease_key, info))
    result["information_available"] = True
    result["guidance_note"] = "General guidance only. Causes are possibilities, not a diagnosis of farm conditions."
    return result
