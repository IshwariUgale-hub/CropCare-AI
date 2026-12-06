
from pathlib import Path
from uuid import uuid4

import numpy as np
import tensorflow as tf
from PIL import Image, ImageOps

from app.services.prediction_service import model


BASE_DIR = Path(__file__).resolve().parents[3]

HEATMAP_DIR = BASE_DIR / "backend" / "uploads" / "heatmaps"
HEATMAP_DIR.mkdir(parents=True, exist_ok=True)


# Get MobileNetV2 inside the main model
backbone = model.get_layer("mobilenetv2_1.00_224")

# Select MobileNetV2's final spatial feature layer
target_layer = backbone.get_layer("out_relu")

# Build a model that exposes the feature map and backbone output
feature_model = tf.keras.Model(
    inputs=backbone.input,
    outputs=[target_layer.output, backbone.output]
)


# Rebuild the model graph while exposing internal feature maps
inputs = tf.keras.Input(shape=(224, 224, 3))

x = model.get_layer("sequential")(inputs, training=False)
x = model.get_layer("rescaling")(x)

feature_maps, backbone_output = feature_model(x, training=False)

x = model.get_layer("global_average_pooling2d")(backbone_output)
x = model.get_layer("dropout")(x, training=False)
predictions = model.get_layer("dense")(x)

grad_model = tf.keras.Model(
    inputs=inputs,
    outputs=[feature_maps, predictions]
)


def generate_gradcam(image_path):

    original_image = Image.open(image_path).convert("RGB")

    image = original_image.resize((224, 224))

    image_array = np.array(image, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)

    input_tensor = tf.convert_to_tensor(image_array)

    with tf.GradientTape() as tape:

        conv_outputs, predictions = grad_model(
            input_tensor,
            training=False
        )

        predicted_index = tf.argmax(predictions[0])
        class_score = predictions[:, predicted_index]

    gradients = tape.gradient(class_score, conv_outputs)

    if gradients is None:
        raise RuntimeError("Could not calculate Grad-CAM gradients.")

    pooled_gradients = tf.reduce_mean(
        gradients,
        axis=(0, 1, 2)
    )

    conv_outputs = conv_outputs[0]

    heatmap = tf.reduce_sum(
        conv_outputs * pooled_gradients,
        axis=-1
    )

    heatmap = tf.maximum(heatmap, 0)

    heatmap = heatmap / (
        tf.reduce_max(heatmap) + tf.keras.backend.epsilon()
    )

    heatmap = heatmap.numpy()

    heatmap_image = Image.fromarray(
        np.uint8(heatmap * 255)
    )

    heatmap_image = heatmap_image.resize(
        original_image.size,
        Image.Resampling.BILINEAR
    )

    colored_heatmap = ImageOps.colorize(
        heatmap_image,
        black="#000000",
        white="#ff0000"
    )

    overlay = Image.blend(
        original_image,
        colored_heatmap,
        alpha=0.4
    )

    filename = f"{uuid4().hex}_gradcam.jpg"
    output_path = HEATMAP_DIR / filename

    overlay.save(output_path, format="JPEG")

    return str(output_path.relative_to(BASE_DIR))
