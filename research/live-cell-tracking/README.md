# Live-cell segmentation and tracking baseline

Reproducible PyTorch starter for 2D projections of time-lapse microscopy. A compact U-Net predicts foreground and per-pixel instance embeddings; marker-controlled watershed separates instances and gated Hungarian assignment links them through time.

This code is a baseline release, not a reproduction of the research metrics on the portfolio. It does not include private lab data, trained weights, or the described Siamese/ConvLSTM/Attention U-Net model.

## Data

Each .npz sequence contains images [T,H,W] and labels [T,H,W]. Labels are integer masks: 0=background and stable identity IDs across time. Alternatively, each sequence directory contains images.tif and labels.tif with those shapes. For z-stacks, prepare and document a projection first; this baseline does not model z-depth. Split by spheroid/biological replicate, not by adjacent frames.

Put sequence files in data/train and data/val. Keep data you do not have permission to share out of public Git history.

## Train

Install Python 3.10+, PyTorch for your hardware, then pip install -r requirements.txt. Run:

    python train.py --train data/train --val data/val --output runs/baseline --epochs 50 --patch-size 256

The best foreground-Dice checkpoint and per-epoch metrics are saved under runs/baseline. Set --seed for repeatable runs.

## Predict

    python predict.py --input data/example_sequence.npz --checkpoint runs/baseline/best.pt --output runs/prediction.npz

The output has instance and persistent track label volumes [T,H,W]. Tune watershed and association parameters on validation sequences.

## Evaluation and limitations

Report instance metrics (AJI/PQ), foreground Dice, tracking metrics (IDF1/HOTA/identity switches), replicate-level splits, preprocessing, thresholds, and hardware. Dice alone does not measure cell separation or identity tracking. This baseline is 2D, has no Siamese pair/ConvLSTM/Attention U-Net module, and may fail on overlap, division, long occlusion, and strong brightness changes.
