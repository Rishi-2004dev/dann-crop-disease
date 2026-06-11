import torch
import torch.nn as nn
from torchvision import models


class GradientReversalFn(torch.autograd.Function):
    @staticmethod
    def forward(ctx, x, alpha):
        ctx.alpha = alpha
        return x.view_as(x)

    @staticmethod
    def backward(ctx, grad_output):
        output = grad_output.neg() * ctx.alpha
        return output, None


class DANN_ResNet(nn.Module):
    def __init__(self, num_classes=7):
        super(DANN_ResNet, self).__init__()

        resnet = models.resnet50(weights=None)
        self.feature_extractor = nn.Sequential(*list(resnet.children())[:-1])

        self.class_classifier = nn.Sequential(
            nn.Linear(2048, 512),
            nn.BatchNorm1d(512),
            nn.ReLU(inplace=True),
            nn.Dropout(0.3),
            nn.Linear(512, num_classes)
        )

        self.domain_classifier = nn.Sequential(
            nn.Linear(2048, 64),
            nn.BatchNorm1d(64),
            nn.ReLU(inplace=True),
            nn.Dropout(0.3),
            nn.Linear(64, 1)
        )

    def forward(self, input_data, alpha=0.0):
        features = self.feature_extractor(input_data)
        features = features.view(features.size(0), -1)
        class_output = self.class_classifier(features)
        reverse_features = GradientReversalFn.apply(features, alpha)
        domain_output = self.domain_classifier(reverse_features)
        domain_output = domain_output.squeeze()
        return class_output, domain_output