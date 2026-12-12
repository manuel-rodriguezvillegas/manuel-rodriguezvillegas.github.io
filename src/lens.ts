// Hovering the portrait tilts it and shows the feature maps of a 3×3 convolution layer with
// ReLU for the patch under the cursor, as a cascade of sheets receding from it, one per channel.
// The filters are set by hand, not trained.

const INPUT_WIDTH = 300;
/** Side of the patch, and of each sheet, in input pixels. */
const PATCH = 56;
const MAX_TILT_DEGREES = 12;
/** Time the picture takes to ease into and out of its tilt when the pointer crosses its edge. */
const SETTLE_MILLISECONDS = 420;
/** Sideways step between two sheets, depth of the first sheet behind the picture and
 *  depth between two sheets, all in sheet sides. */
const SHEET_STEP = 0.16;
const FIRST_SHEET_DEPTH = 0.1;
const SHEET_SPACING = 0.14;
/** Blur of the first sheet and blur added by each deeper one, in CSS pixels. */
const FIRST_SHEET_BLUR = 0.5;
const SHEET_BLUR_STEP = 0.3;

interface Plane {
    width: number;
    height: number;
    data: Float32Array;
}

const BLUR = [1, 2, 1, 2, 4, 2, 1, 2, 1].map(weight => weight / 16);
const SOBEL_X = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
const SOBEL_Y = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
const LAPLACIAN = [0, -1, 0, -1, 4, -1, 0, -1, 0];

interface Channel {
    kernel: number[];
    /** Share of the map's peak activation that is drawn at full brightness. */
    whiteLevel: number;
}

/** From the sheet right behind the picture, centred on the cursor, to the deepest one. */
const CHANNELS: Channel[] = [
    { kernel: SOBEL_X, whiteLevel: 0.4 },
    { kernel: SOBEL_Y, whiteLevel: 0.4 },
    { kernel: LAPLACIAN, whiteLevel: 0.3 },
    { kernel: BLUR, whiteLevel: 1 },
];

function convolveRelu(input: Plane, kernel: number[]): Plane {
    const { width, height } = input;
    const output = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            let sum = 0;
            for (let ky = -1; ky <= 1; ky++) {
                const row = Math.min(height - 1, Math.max(0, y + ky)) * width;
                for (let kx = -1; kx <= 1; kx++) {
                    const column = Math.min(width - 1, Math.max(0, x + kx));
                    sum += kernel[(ky + 1) * 3 + kx + 1]! * input.data[row + column]!;
                }
            }
            output[y * width + x] = Math.max(0, sum);
        }
    }
    return { width, height, data: output };
}

const COLOR_STOPS: [number, number, number][] = [[20, 17, 13], [212, 165, 116], [255, 248, 234]];
const DISPLAY_GAMMA = 0.7;

function paint(map: Plane, whiteLevel: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = map.width;
    canvas.height = map.height;
    const context = canvas.getContext('2d')!;
    const image = context.createImageData(map.width, map.height);
    const peak = map.data.reduce((max, value) => Math.max(max, value), 1e-6);
    for (let i = 0; i < map.data.length; i++) {
        const level = Math.min(1, map.data[i]! / peak / whiteLevel) ** DISPLAY_GAMMA * (COLOR_STOPS.length - 1);
        const lower = Math.min(COLOR_STOPS.length - 2, Math.floor(level));
        const from = COLOR_STOPS[lower]!;
        const to = COLOR_STOPS[lower + 1]!;
        for (let c = 0; c < 3; c++) image.data[4 * i + c] = from[c]! + (to[c]! - from[c]!) * (level - lower);
        image.data[4 * i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    return canvas;
}

/** Luminance of the part of the picture that `object-fit: cover` shows. */
function readInput(image: HTMLImageElement, width: number, height: number): Plane {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true })!;
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const sourceWidth = width / scale;
    const sourceHeight = height / scale;
    const [positionX = 50, positionY = 50] = getComputedStyle(image).objectPosition.split(' ').map(parseFloat);
    context.drawImage(image,
        (image.naturalWidth - sourceWidth) * positionX / 100, (image.naturalHeight - sourceHeight) * positionY / 100,
        sourceWidth, sourceHeight, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height).data;
    const luminance = new Float32Array(width * height);
    for (let i = 0; i < width * height; i++) {
        luminance[i] = (0.299 * pixels[4 * i]! + 0.587 * pixels[4 * i + 1]! + 0.114 * pixels[4 * i + 2]!) / 255;
    }
    return { width, height, data: luminance };
}

function buildStack(): { stack: HTMLElement; sheets: CanvasRenderingContext2D[] } {
    const stack = document.createElement('div');
    stack.className = 'lens-stack';
    stack.setAttribute('aria-hidden', 'true');
    const sheets = CHANNELS.map((_, order) => {
        const sheet = document.createElement('canvas');
        sheet.className = 'lens-sheet';
        sheet.width = sheet.height = PATCH;
        sheet.style.setProperty('--order', String(order));
        sheet.style.setProperty('--shift', String(order * SHEET_STEP));
        sheet.style.setProperty('--depth', String(FIRST_SHEET_DEPTH + order * SHEET_SPACING));
        sheet.style.setProperty('--blur', `${FIRST_SHEET_BLUR + order * SHEET_BLUR_STEP}px`);
        stack.append(sheet);
        return sheet.getContext('2d')!;
    });
    return { stack, sheets };
}

export function setupPortraitLens(frame: HTMLElement): void {
    const image = frame.querySelector('img');
    if (!image) return;
    const { stack, sheets } = buildStack();
    // The sheets tilt with the picture in a layer of their own, painted over it: inside the
    // picture's 3D scene their depth would hide them behind it.
    const stage = frame.parentElement!;
    const layer = document.createElement('div');
    layer.className = 'lens-layer';
    layer.append(stack);
    stage.append(layer);

    const maxTilt = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : MAX_TILT_DEGREES;
    let maps: HTMLCanvasElement[] | null = null;
    let inputHeight = 0;
    let pixelsPerInput = 0;
    let pointer: { x: number; y: number } | null = null;
    let frameRequest = 0;
    let settleTimer = 0;

    const prepare = (): void => {
        const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = frame;
        inputHeight = Math.round(INPUT_WIDTH * offsetHeight / offsetWidth);
        pixelsPerInput = offsetWidth / INPUT_WIDTH;
        layer.style.left = `${offsetLeft}px`;
        layer.style.top = `${offsetTop}px`;
        layer.style.width = `${offsetWidth}px`;
        layer.style.height = `${offsetHeight}px`;
        layer.style.setProperty('--side', `${PATCH * pixelsPerInput}px`);
        const input = readInput(image, INPUT_WIDTH, inputHeight);
        maps = CHANNELS.map(channel => paint(convolveRelu(input, channel.kernel), channel.whiteLevel));
    };

    const draw = (): void => {
        frameRequest = 0;
        const raised = pointer !== null && maps !== null;
        if (raised !== stage.classList.contains('is-raised')) {
            stage.classList.toggle('is-raised', raised);
            stage.classList.add('is-settling');
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => stage.classList.remove('is-settling'), SETTLE_MILLISECONDS);
        }
        stage.style.setProperty('--tilt-x', `${pointer ? (0.5 - pointer.y) * 2 * maxTilt : 0}deg`);
        stage.style.setProperty('--tilt-y', `${pointer ? (pointer.x - 0.5) * 2 * maxTilt : 0}deg`);
        if (!pointer || !maps) return;
        const corner = (center: number, limit: number): number =>
            Math.min(limit - PATCH, Math.max(0, Math.round(center - PATCH / 2)));
        const left = corner(pointer.x * INPUT_WIDTH, INPUT_WIDTH);
        const top = corner(pointer.y * inputHeight, inputHeight);
        stack.style.left = `${left * pixelsPerInput}px`;
        stack.style.top = `${top * pixelsPerInput}px`;
        // The cascade steps towards the middle of the picture, so it stays over it.
        layer.style.setProperty('--step-x', pointer.x > 0.5 ? '-1' : '1');
        layer.style.setProperty('--step-y', pointer.y > 0.5 ? '-1' : '1');
        sheets.forEach((sheet, order) => {
            sheet.drawImage(maps![order]!, left, top, PATCH, PATCH, 0, 0, PATCH, PATCH);
        });
    };

    const schedule = (): void => {
        if (!frameRequest) frameRequest = requestAnimationFrame(draw);
    };

    // The pointer is tracked on the parent, which keeps its place while the picture tilts.
    stage.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const box = stage.getBoundingClientRect();
        const x = (event.clientX - box.left - frame.offsetLeft) / frame.offsetWidth;
        const y = (event.clientY - box.top - frame.offsetTop) / frame.offsetHeight;
        const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
        if (inside && !maps && image.complete && image.naturalWidth) prepare();
        pointer = inside && maps ? { x, y } : null;
        schedule();
    });
    stage.addEventListener('pointerleave', () => {
        pointer = null;
        schedule();
    });
    new ResizeObserver(() => {
        maps = null;
        pointer = null;
        schedule();
    }).observe(frame);
}
