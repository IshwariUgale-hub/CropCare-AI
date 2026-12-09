
import streamlit as st
from PIL import Image

from ml.predict import predict_disease
from ml.recommendations import get_recommendation


# 1. Page configuration
st.set_page_config(
    page_title="CropCare AI",
    page_icon="🌱",
    layout="wide"
)


# 2. Application heading
st.title("🌱 CropCare AI")

st.subheader("AI-Powered Crop Disease Detection")

st.write(
    "Upload a photograph of your plant leaf "
    "to identify possible diseases and get management guidance."
)

st.divider()


# 3. Image upload section
st.header("Upload Plant Image")

uploaded_file = st.file_uploader(
    "Choose a leaf photograph",
    type=["jpg", "jpeg", "png"]
)


# 4. Process uploaded image
if uploaded_file is not None:

    image = Image.open(uploaded_file).convert("RGB")

    col1, col2 = st.columns(2)

    with col1:
        st.image(
            image,
            caption="Uploaded Plant Image",
            width=400
        )

    with col2:

        st.write("### Ready for Analysis")

        if st.button("🔍 Detect Disease", type="primary"):

            with st.spinner("Analyzing your plant image..."):

                try:

                    # Save uploaded image temporarily
                    import tempfile
                    import os

                    with tempfile.NamedTemporaryFile(
                        suffix=".jpg",
                        delete=False
                    ) as temp_file:

                        image.save(temp_file.name)
                        image_path = temp_file.name

                    try:
                        # Predict disease
                        prediction = predict_disease(image_path)

                    finally:
                        # Remove temporary image
                        os.remove(image_path)

                    # Get recommendation
                    recommendation = get_recommendation(
                        prediction["disease"]
                    )

                    # Display prediction
                    st.success("Analysis completed!")

                    st.divider()

                    st.header("🌿 Prediction Results")

                    st.metric(
                        "Prediction Confidence",
                        f'{prediction["confidence"]}%'
                    )

                    st.write(
                        "**Crop:**",
                        recommendation["crop"]
                    )

                    st.write(
                        "**Disease:**",
                        recommendation["disease"]
                    )

                    st.write(
                        "**Status:**",
                        recommendation["status"]
                    )

                    st.divider()

                    # Display symptoms
                    st.subheader("🔎 Symptoms")

                    for symptom in recommendation["symptoms"]:
                        st.write("•", symptom)

                    # Farmer-focused explanation and action plan
                    st.subheader("🤔 Why might this have happened?")
                    for cause in recommendation.get("possible_causes", []):
                        st.write("•", cause)

                    st.subheader("🚜 What should you do now?")
                    for action in recommendation.get("immediate_actions", recommendation["management"]):
                        st.write("•", action)

                    st.subheader("🛡️ How can you prevent it?")
                    for advice in recommendation.get("prevention", recommendation["management"]):
                        st.write("•", advice)

                    st.subheader("📅 Monitor recovery")
                    for step in recommendation.get("monitoring", []):
                        st.write("•", step)

                    st.subheader("👩‍🌾 When to seek expert help")
                    for step in recommendation.get("when_to_seek_help", []):
                        st.write("•", step)

                    st.caption(recommendation.get("guidance_note", "General crop-care guidance only."))

                    if recommendation["status"] == "Information unavailable":
                        st.warning(
                            "Detailed recommendations are not yet available "
                            "for this predicted class."
                        )

                    st.caption(
                        "AI predictions are indicative, not a confirmed "
                        "field diagnosis. Consult an agricultural expert "
                        "before taking crop-treatment decisions."
                    )

                except Exception as error:

                    st.error(
                        f"Something went wrong during prediction: {error}"
                    )


else:

    st.info("Please upload a plant image to continue.")
