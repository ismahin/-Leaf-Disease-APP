import json
from dataclasses import dataclass
from pathlib import Path
from threading import Lock
from typing import Any, Dict, List

import numpy as np
from PIL import Image
from tensorflow.keras.models import load_model


@dataclass
class PlantDiseaseModel:
    model_path: Path
    class_indices_path: Path
    image_size: tuple[int, int]
    normalize_pixels: bool

    def __post_init__(self) -> None:
        self.model = None
        self.class_labels = self._load_class_labels()
        self._load_lock = Lock()
        self._prediction_lock = Lock()

    def _get_model(self):
        if self.model is None:
            with self._load_lock:
                if self.model is None:
                    loaded_model = load_model(self.model_path, compile=False)
                    output_classes = int(loaded_model.output_shape[-1])
                    if output_classes != len(self.class_labels):
                        raise ValueError(
                            f"Model outputs {output_classes} classes, but "
                            f"{self.class_indices_path.name} defines {len(self.class_labels)}."
                        )
                    self.model = loaded_model
        return self.model

    def _load_class_labels(self) -> List[str]:
        with self.class_indices_path.open("r", encoding="utf-8") as file:
            class_indices = json.load(file)

        if all(str(index).isdigit() for index in class_indices):
            indexed_labels = [(int(index), label) for index, label in class_indices.items()]
        elif all(isinstance(index, int) for index in class_indices.values()):
            indexed_labels = [(index, label) for label, index in class_indices.items()]
        else:
            raise ValueError(
                "Class indices must map numeric indices to labels or labels to numeric indices."
            )

        indexed_labels.sort(key=lambda item: item[0])
        expected_indices = list(range(len(indexed_labels)))
        actual_indices = [index for index, _ in indexed_labels]
        if actual_indices != expected_indices:
            raise ValueError("Class indices must be contiguous and start at zero.")

        return [label for _, label in indexed_labels]

    def _preprocess(self, image: Image.Image) -> np.ndarray:
        resized = image.resize(self.image_size)
        array = np.asarray(resized, dtype=np.float32)
        if self.normalize_pixels:
            array /= 255.0
        return np.expand_dims(array, axis=0)

    def predict(self, image: Image.Image) -> Dict[str, Any]:
        input_tensor = self._preprocess(image)
        with self._prediction_lock:
            probabilities = self._get_model().predict(input_tensor, verbose=0)[0]
        top_index = int(np.argmax(probabilities))
        return {
            "label": self.class_labels[top_index],
            "confidence": round(float(probabilities[top_index]) * 100, 2),
        }
