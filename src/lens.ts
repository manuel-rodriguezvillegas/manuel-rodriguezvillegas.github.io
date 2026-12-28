// Hovering the portrait shows what the drone policy's convolutional encoder makes of the patch
// under the cursor: one sheet per layer, receding from the picture. The feature maps are computed
// beforehand by scripts/feature_maps.py.

const FEATURE_MAPS = 'assets/pictures/feature_maps.png';
/** Side of each layer's map in the picture, where they lie side by side. */
const MAP_SIDES = [256, 128, 64, 32];
/** Side of the patch as a share of the portrait's. */
const PATCH = 3 / 16;
const SHEET_PIXELS = 192;
const MAX_TILT_DEGREES = 5;
/** Time the picture takes to ease into and out of its tilt when the pointer crosses its edge. */
const SETTLE_MILLISECONDS = 420;
/** Distances between the patch and the sheets, in patch sides. */
const FIRST_SHEET_GAP = 0.15;
const MAX_SHEET_STEP = 0.6;

function buildLayer(): { layer: HTMLElement; sheets: CanvasRenderingContext2D[] } {
    const layer = document.createElement('div');
    layer.className = 'lens-layer';
    layer.setAttribute('aria-hidden', 'true');
    const stack = document.createElement('div');
    stack.className = 'lens-stack';
    const outline = document.createElement('div');
    outline.className = 'lens-patch';
    stack.append(outline);
    const sheets = MAP_SIDES.map((_, order) => {
        const sheet = document.createElement('canvas');
        sheet.className = 'lens-sheet';
        sheet.width = sheet.height = SHEET_PIXELS;
        sheet.style.setProperty('--order', String(order));
        stack.append(sheet);
        const context = sheet.getContext('2d')!;
        context.imageSmoothingEnabled = false;
        return context;
    });
    layer.append(stack);
    return { layer, sheets };
}

export function setupPortraitLens(frame: HTMLElement): void {
    const stage = frame.parentElement!;
    const { layer, sheets } = buildLayer();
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
        const target = maps.naturalWidth ? pointer : null;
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

        // The sheets go towards the wider side of the picture, as far apart as fits in it.
        const towardsLeft = target.x > 0.5;
        const room = (towardsLeft ? left : 1 - PATCH - left) / PATCH;
        const step = Math.min(MAX_SHEET_STEP, (room - FIRST_SHEET_GAP - 1) / (MAP_SIDES.length - 1));
        const direction = towardsLeft ? -1 : 1;
        layer.style.setProperty('--first-x', String(direction * (1 + FIRST_SHEET_GAP)));
        layer.style.setProperty('--step-x', String(direction * step));
        layer.style.setProperty('--direction-y', target.y > 0.5 ? '-1' : '1');

        let mapLeft = 0;
        sheets.forEach((sheet, order) => {
            const side = MAP_SIDES[order]!;
            sheet.drawImage(maps, mapLeft + left * side, top * side, PATCH * side, PATCH * side,
                0, 0, SHEET_PIXELS, SHEET_PIXELS);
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
