import torch
import torch.nn.functional as F
from torchvision import transforms
from PIL import Image
import io

# Exact same as training eval_transforms
preprocess = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

CLASS_NAMES = [
    "maize_healthy",
    "maize_leaf_blight",
    "maize_leaf_spot",
    "tomato_healthy",
    "tomato_leaf_blight",
    "tomato_leaf_curl",
    "tomato_septoria"
]

DOMAIN_WARNING = (
    "This model was trained on lab-controlled PlantVillage images and adapted "
    "to field conditions via DANN. Validated accuracy on real field images (CCMT Ghana): 47.44%. "
    "Predictions on field photos may be less reliable than lab images."
)


def predict(model, image_bytes: bytes, device: torch.device) -> dict:
    # Load and preprocess
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    tensor = preprocess(image).unsqueeze(0).to(device)  # (1, 3, 224, 224)

    # Inference — alpha=0.0, GRL is identity, no gradient reversal needed
    model.eval()
    with torch.no_grad():
        class_logits, _ = model(tensor, alpha=0.0)
        probabilities = F.softmax(class_logits, dim=1)[0]  # (7,)

    # Top-3
    top3_probs, top3_indices = torch.topk(probabilities, k=3)

    predictions = [
        {
            "class": CLASS_NAMES[idx.item()],
            "confidence": round(prob.item(), 4)
        }
        for prob, idx in zip(top3_probs, top3_indices)
    ]

    return {
        "predictions": predictions,
        "domain_warning": DOMAIN_WARNING
    }