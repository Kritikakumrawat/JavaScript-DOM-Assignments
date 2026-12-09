const colors = [
    "#2563eb",
    "#9333ea",
    "#059669",
    "#ea580c",
    "#db2777",
    "#0891b2"
];
let colorIndex = 0;
// This function creates a new div with the given size and text
function createDiv(width, height, text) 
{
    const newDiv = document.createElement("div");
    // Adding the dimensions and text to the new div
    newDiv.style.width = width + "px";
    newDiv.style.height = height + "px";
    newDiv.textContent = text;
    // Giving each new box a different background color
    newDiv.className = "created-box";
    newDiv.style.backgroundColor = colors[colorIndex % colors.length];
    colorIndex++;
    // Adding the new box inside the main container
    document.getElementById("container").appendChild(newDiv);
}
// This function takes values from the input fields
function handleCreate()
 {
    const width = Number(document.getElementById("width").value);
    const height = Number(document.getElementById("height").value);
    const text = document.getElementById("boxText").value.trim();
    // Checking that the user has entered valid details
    if (width < 50 || height < 50 || !text) {
        alert("Please enter a valid width, height and text.");
        return;
    }
    // Calling the main function to create the box
    createDiv(width, height, text);
    // Clearing the fields after creating the box
    document.getElementById("width").value = "";
    document.getElementById("height").value = "";
    document.getElementById("boxText").value = "";
}
// Removing all the boxes from the container
function clearBoxes()
 {
    document.getElementById("container").innerHTML = "";
    colorIndex = 0;
}
// Keeping the original assignment function accessible
window.createDiv = createDiv;
