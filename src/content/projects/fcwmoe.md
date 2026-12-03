---
title: "Face Completion with Multi-Output Estimators"
summary: "Give a model the top half of a face and have it fill in the bottom half. Classic regressors compared with a deep inpainting model. Published with IEEE."
stack: ["Python", "scikit-learn", "PyTorch", "OpenCV", "MediaPipe", "Dask"]
repo: "https://github.com/nichofons/fcwmoe"
order: 1
draft: false
---

**Paper:** [Face Completion with Multi-Output Estimators (IEEE Xplore)](https://ieeexplore.ieee.org/document/10041640)

![Faces from the test set. Each row starts with the original, then shows each model's guess for the bottom half.](/projects/fcwmoe-completions.png)

## Why

Deep inpainting models are the usual way to fill in a missing part of an image, but they
need a lot of training time and data. This project tests how far plain multi-output
regressors can get when the faces are lined up first, so that every pixel always lands on the
same part of a face.

## How it works

1. **Line up the faces.** MediaPipe finds landmarks on each face. The pipeline then turns the
   image so the eyes are level, crops it to the face, and scales it to 128×128. It flips the
   image so the face always points the same way, then warps it so the halves split cleanly.
2. **Predict.** Each model takes the pixels of the visible half and predicts every pixel of
   the missing half at once. The models: linear regression, SVM, k-NN (k = 1, 5, 15), a
   decision tree, a random forest and an MLP. Dask handles reading the images in parallel.
3. **Compare with a deep model.** Pluralistic Image Completion (PIC), a published
   inpainting model, was adapted to run on the same faces as the deep-learning baseline.
4. **Score.** Mean absolute error (MAE) and mean squared error (MSE) on held-out faces from
   CelebA, a public dataset of celebrity photos, over 10 runs per model.

## Results

![Box plot of mean absolute error for each model over 10 runs](/projects/fcwmoe-mae.png)

| Model | Mean MAE (lower is better) |
|---|---|
| Random forest | **44.4** |
| k-NN, k = 15 | 44.5 |
| k-NN, k = 5 | 45.6 |
| MLP | 49.8 |
| PIC (deep inpainting) | 50.9 |
| k-NN, k = 1 | 51.3 |
| Decision tree | 54.9 |

The random forest and k-NN with large k had the lowest error. They beat the deep model, which
had little training here and was built to offer several possible completions, not one best
guess. Their low scores come from predicting a blurry "average" face, which per-pixel error
rewards. The decision tree and 1-NN copy one real face, so they look sharper but score worse.
The main lesson: MAE and MSE are poor ways to judge whether a filled-in face looks right.

## What didn't work

- **A landmark-only approach:** predicting the landmarks of the missing half and building the
  face from those. Turning the predicted points back into an image was too complicated.
- **DCGAN and conditional DCGAN:** the plain DCGAN learned to make faces, but the conditional
  version only ever produced noise.
