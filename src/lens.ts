// Hovering the portrait shows what the drone policy's convolutional encoder makes of the patch
// under the cursor: one sheet per layer, receding behind the patch. The feature maps are computed
// beforehand by scripts/feature_maps.py.

const FEATURE_MAPS = 'assets/pictures/feature_maps.png';
/** Side of each layer's map in the picture, where they lie side by side. */
const MAP_SIDES = [256, 128, 64, 32];
/** Side of the patch as a share of the portrait's. */
const PATCH = 3 / 16;
const CANVAS_PIXELS = 192;
const MAX_TILT_DEGREES = 5;
/** Time the picture takes to ease into and out of its tilt when the pointer crosses its edge. */
const SETTLE_MILLISECONDS = 420;

function createCanvas(className: string): CanvasRenderingContext2D {
    const canvas = document.createElement('canvas');
    canvas.className = className;
    canvas.width = canvas.height = CANVAS_PIXELS;
    return canvas.getContext('2d')!;
}

function buildLayer(): { layer: HTMLElement; patch: CanvasRenderingContext2D; sheets: CanvasRenderingContext2D[] } {
    const layer = document.createElement('div');
    layer.className = 'lens-layer';
    layer.setAttribute('aria-hidden', 'true');
    const stack = document.createElement('div');
    stack.className = 'lens-stack';
    const patch = createCanvas('lens-patch');
    const sheets = MAP_SIDES.map((_, order) => {
        const sheet = createCanvas('lens-sheet');
        sheet.canvas.style.setProperty('--order', String(order + 1));
        sheet.imageSmoothingEnabled = false;
        return sheet;
    });
    stack.append(...sheets.map(sheet => sheet.canvas).reverse(), patch.canvas);
    layer.append(stack);
    return { layer, patch, sheets };
}

export function setupPortraitLens(frame: HTMLElement): void {
    const portrait = frame.querySelector('img');
    if (!portrait) return;
    const stage = frame.parentElement!;
    const { layer, patch, sheets } = buildLayer();
    stage.append(layer);

    const maxTilt = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : MAX_TILT_DEGREES;
    const maps = new Image();
    let pointer: { x: number; y: number } | null = null;
    let frameRequest = 0;
    let settleTimer = 0;

    const placeOverPortrait = (): void => {
        layer.style.left = `${frame.offsetLeft}px`;
        layer.style.top = `${frame.offsetTop}px`;
        layer.style.width = `${frame.offsetWidth}px`;
        layer.style.height = `${frame.offsetHeight}px`;
        layer.style.setProperty('--side', `${PATCH * frame.offsetWidth}px`);
    };

    const draw = (): void => {
        frameRequest = 0;
        const target = maps.naturalWidth && portrait.naturalWidth ? pointer : null;
        const raised = target !== null;
        if (raised !== stage.classList.contains('is-raised')) {
            stage.classList.toggle('is-raised', raised);
            stage.classList.add('is-settling');
            clearTimeout(settleTimer);
            settleTimer = setTimeout(() => stage.classList.remove('is-settling'), SETTLE_MILLISECONDS);
        }
        stage.style.setProperty('--tilt-x', `${target ? (0.5 - target.y) * 2 * maxTilt : 0}deg`);
        stage.style.setProperty('--tilt-y', `${target ? (target.x - 0.5) * 2 * maxTilt : 0}deg`);
        if (!target) return;

        const corner = (center: number): number => Math.min(1 - PATCH, Math.max(0, center - PATCH / 2));
        const left = corner(target.x);
        const top = corner(target.y);
        layer.style.setProperty('--left', `${left * 100}%`);
        layer.style.setProperty('--top', `${top * 100}%`);

        // The cascade goes towards the middle of the picture, so it stays inside it.
        layer.style.setProperty('--direction-x', target.x > 0.5 ? '-1' : '1');
        layer.style.setProperty('--direction-y', target.y > 0.5 ? '-1' : '1');

        const portraitPixels = CANVAS_PIXELS / PATCH;
        patch.drawImage(portrait, -left * portraitPixels, -top * portraitPixels, portraitPixels, portraitPixels);
        let mapLeft = 0;
        sheets.forEach((sheet, order) => {
            const side = MAP_SIDES[order]!;
            sheet.drawImage(maps, mapLeft + left * side, top * side, PATCH * side, PATCH * side,
                0, 0, CANVAS_PIXELS, CANVAS_PIXELS);
            mapLeft += side;
        });
    };

    const schedule = (): void => {
        if (!frameRequest) frameRequest = requestAnimationFrame(draw);
    };
    maps.addEventListener('load', schedule);

    // The pointer is tracked on the parent, which keeps its place while the picture tilts.
    stage.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const box = stage.getBoundingClientRect();
        const x = (event.clientX - box.left - frame.offsetLeft) / frame.offsetWidth;
        const y = (event.clientY - box.top - frame.offsetTop) / frame.offsetHeight;
        pointer = x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null;
        if (pointer && !maps.src) maps.src = FEATURE_MAPS;
        schedule();
    });
    stage.addEventListener('pointerleave', () => {
        pointer = null;
        schedule();
    });
    new ResizeObserver(placeOverPortrait).observe(frame);
}
