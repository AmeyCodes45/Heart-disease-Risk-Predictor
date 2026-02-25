import torch
import torch.nn as nn


class TabularLSTM(nn.Module):
    def __init__(self, n_features: int = 10):
        super().__init__()
        self.feature_net = nn.Sequential(
            nn.Linear(n_features, 128),
            nn.ReLU(),
            nn.BatchNorm1d(128),
            nn.Dropout(0.3),
            nn.Linear(128, 64),
            nn.ReLU(),
        )
        self.lstm = nn.LSTM(1, 32, batch_first=True)
        self.classifier = nn.Sequential(
            nn.Linear(32 + 64, 64),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(64, 1),
        )

    def forward(self, x):
        dense_feat = self.feature_net(x.squeeze(-1))
        lstm_out, _ = self.lstm(x)
        lstm_feat = lstm_out[:, -1, :]
        combined = torch.cat([dense_feat, lstm_feat], dim=1)
        return torch.sigmoid(self.classifier(combined))


class WrappedModel(nn.Module):
    def __init__(self, model):
        super().__init__()
        self.model = model

    def forward(self, x):
        return self.model(x.unsqueeze(-1))
