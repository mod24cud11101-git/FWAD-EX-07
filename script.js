
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");
const colorInput = document.getElementById("color");
const widthInput = document.getElementById("width");
const widthValue = document.getElementById("widthValue");
const eraserButton = document.getElementById("eraser");
const clearButton = document.getElementById("clear");

let isDrawing = false;
let startX = 0;
let startY = 0;
let snapshot = null;
let eraserMode = false;

// Canvas drawing settings
ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.strokeStyle = colorInput.value;
ctx.lineWidth = widthInput.value;

// Get accurate canvas coordinates
function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
    };
}

// Start drawing
canvas.addEventListener("pointerdown", (event) => {
    isDrawing = true;

    const position = getPosition(event);
    startX = position.x;
    startY = position.y;

    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);

    canvas.setPointerCapture(event.pointerId);

    ctx.beginPath();
    ctx.moveTo(startX, startY);
});

// Draw while moving
canvas.addEventListener("pointermove", (event) => {
    if (!isDrawing) return;

    const position = getPosition(event);
    const currentX = position.x;
    const currentY = position.y;

    const selectedShape = eraserMode ? "freehand" : shapeSelect.value;

    ctx.strokeStyle = eraserMode ? "#ffffff" : colorInput.value;
    ctx.lineWidth = widthInput.value;

    if (selectedShape === "freehand") {
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
    } else {
        ctx.putImageData(snapshot, 0, 0);

        ctx.beginPath();

        if (selectedShape === "line") {
            ctx.moveTo(startX, startY);
            ctx.lineTo(currentX, currentY);
        }

        else if (selectedShape === "rectangle") {
            ctx.rect(
                startX,
                startY,
                currentX - startX,
                currentY - startY
            );
        }

        else if (selectedShape === "circle") {
            const radius = Math.hypot(
                currentX - startX,
                currentY - startY
            );

            ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        }

        ctx.stroke();
    }
});

// Finish drawing
function stopDrawing() {
    if (!isDrawing) return;

    isDrawing = false;
    ctx.closePath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

// Change drawing color
colorInput.addEventListener("input", () => {
    eraserMode = false;
});

// Change line width
widthInput.addEventListener("input", () => {
    widthValue.textContent = widthInput.value + " px";
});

// Eraser option
eraserButton.addEventListener("click", () => {
    eraserMode = true;
    shapeSelect.value = "freehand";
});

// Clear entire canvas
clearButton.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    eraserMode = false;
});

console.log("Creative Drawing Studio is ready!");
