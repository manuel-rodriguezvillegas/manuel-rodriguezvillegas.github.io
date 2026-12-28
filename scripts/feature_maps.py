"""Feature maps of the portrait in the four convolutional layers of the drone policy's encoder.

Usage: python scripts/feature_maps.py <checkpoint>/state.npz
Needs numpy and Pillow. Writes the picture that src/lens.ts reads: one channel per layer, side by
side, each half the size of the one before.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image

PICTURES = Path(__file__).resolve().parents[1] / "assets/pictures"
INPUT_SIZE = 512
MARGIN = 64
CHANNELS = (9, 23, 24, 11)
DISPLAY_RANGE_PERCENTILES = (1, 99.5)
DISPLAY_GAMMA = 0.7
COLOR_STOPS = np.array([[20, 17, 13], [212, 165, 116], [255, 248, 234]])


def encoder_layers(checkpoint: str) -> list[tuple[np.ndarray, np.ndarray]]:
    """Kernel (height, width, in, out) and bias of each layer. The actor's arrays come first in
    the checkpoint, each bias right before its kernel."""
    with np.load(checkpoint, allow_pickle=False) as data:
        arrays = [data[f"arr_{i}"] for i in range(len(data.files))]
    kernels = [i for i, array in enumerate(arrays) if array.ndim == 4][: len(CHANNELS)]
    return [(arrays[i], arrays[i - 1]) for i in kernels]


def convolve(image: np.ndarray, kernel: np.ndarray, bias: np.ndarray) -> np.ndarray:
    """Convolution of stride 2 with flax's SAME padding, for an image of even size."""
    size = kernel.shape[0]
    low = (size - 2) // 2
    high = size - 2 - low
    padded = np.pad(image, ((low, high), (low, high), (0, 0)))
    height, width = image.shape[0] // 2, image.shape[1] // 2
    output = np.tile(bias, (height, width, 1))
    for y in range(size):
        for x in range(size):
            output += padded[y : y + 2 * height : 2, x : x + 2 * width : 2] @ kernel[y, x]
    return output


def silu(x: np.ndarray) -> np.ndarray:
    return x * (1 + np.tanh(x / 2)) / 2


def paint(feature_map: np.ndarray) -> np.ndarray:
    low, high = np.percentile(feature_map, DISPLAY_RANGE_PERCENTILES)
    level = np.clip((feature_map - low) / (high - low), 0, 1) ** DISPLAY_GAMMA
    stops = np.linspace(0, 1, len(COLOR_STOPS))
    return np.stack([np.interp(level, stops, c) for c in COLOR_STOPS.T], -1).round().astype(np.uint8)


def main() -> None:
    portrait = Image.open(PICTURES / "profile.jpg").convert("RGB")
    portrait = portrait.resize((INPUT_SIZE, INPUT_SIZE), Image.Resampling.BOX)
    image = np.asarray(portrait, np.float32) / 255 - 0.5
    x = np.pad(image, ((MARGIN, MARGIN), (MARGIN, MARGIN), (0, 0)), mode="reflect")

    sheet = Image.new("RGB", (sum(INPUT_SIZE >> n for n in range(1, 5)), INPUT_SIZE // 2))
    left, margin = 0, MARGIN
    for (kernel, bias), channel in zip(encoder_layers(sys.argv[1]), CHANNELS, strict=True):
        x = silu(convolve(x, kernel, bias))
        margin //= 2
        painted = Image.fromarray(paint(x[margin:-margin, margin:-margin, channel]))
        sheet.paste(painted, (left, 0))
        left += painted.width
    sheet.save(PICTURES / "feature_maps.png", optimize=True)


if __name__ == "__main__":
    main()
