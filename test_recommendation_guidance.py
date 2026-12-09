from ml.recommendations import DISEASE_INFO, get_recommendation

REQUIRED_FIELDS = {
    "overview", "possible_causes", "immediate_actions", "prevention",
    "monitoring", "when_to_seek_help", "symptoms", "information_available",
}


def test_all_38_model_classes_have_guidance():
    assert len(DISEASE_INFO) == 38
    for class_name in DISEASE_INFO:
        result = get_recommendation(class_name)
        assert REQUIRED_FIELDS.issubset(result)
        assert isinstance(result["immediate_actions"], list)
        assert isinstance(result["prevention"], list)


def test_healthy_class_has_healthy_care_advice():
    result = get_recommendation("Tomato___healthy")
    assert result["status"] == "Healthy"
    assert result["possible_causes"] == []
    assert result["immediate_actions"]


def test_unknown_class_is_handled_safely():
    result = get_recommendation("UnknownCrop___UnknownDisease")
    assert result["information_available"] is False
    assert result["when_to_seek_help"]

