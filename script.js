let grid = document.querySelector("#grid-container");
let gridSize = 16 // The number of squares on one side of the square grid

generateGrid(gridSize);

// Set up reset button
let resetButton = document.querySelector("#reset-button");
resetButton.addEventListener("click", () => {
    let newSize = prompt("Select new grid size. Value must be between 10-100.")
    if (newSize == null) {
        // No value was entered (the prompt was cancelled)
        return;
    }
    if (Number(newSize) < 10 || newSize > 100) {
        alert("Given size is outside of legal bounds. Grid unchanged.");
        return;
    }

    generateGrid(newSize);
});

// Track mousedown status
let isMouseDown = false;
document.addEventListener('mousedown', () => isMouseDown = true);
document.addEventListener('mouseup', () => isMouseDown = false);

function generateGrid(gridSize) {
    grid.replaceChildren();

    for (let i = 0; i < gridSize; i++) {
        console.log(i);
        let row = document.createElement("div");
        row.classList.add("grid-row");

        for (let j = 0; j < gridSize; j++) {
            console.log(j);
            let gridSquare = document.createElement("div");
            gridSquare.classList.add("grid-square");
            row.appendChild(gridSquare);
        }

        grid.appendChild(row);
    }

    // Add event listeners

    /** @type {HTMLDivElement[]} */
    let gridSquares = document.querySelectorAll(".grid-square");
    gridSquares.forEach((gridSquare) => {
        gridSquare.addEventListener("mouseenter", () => {
            let greyOverlay = document.createElement("div");
            greyOverlay.classList.add("grey-overlay");
            gridSquare.appendChild(greyOverlay);

            if (isMouseDown) {
                squareSelected(gridSquare)
            }
        });

        gridSquare.addEventListener("mouseleave", () => {
            let greyOverlay = gridSquare.querySelector(".grey-overlay");
            gridSquare.removeChild(greyOverlay);
        });

        gridSquare.addEventListener("click", () => {
            squareSelected(gridSquare);
        });
    });
}

function squareSelected(gridSquare) {
    squareColor = randomRGB();
    gridSquare.style.backgroundColor = squareColor;
}

function randomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
};