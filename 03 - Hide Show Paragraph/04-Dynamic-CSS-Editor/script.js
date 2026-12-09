// Selecting the text that we want to customize
const textContainer = document.getElementById("text-container");
// Keeping the selected color so we can show its actual name in the CSS output
let selectedColor = "black";
// Getting the color entered by the user
document.getElementById("colorchange").addEventListener("click", function () 
{
    const colorInput = document.getElementById("colorbox").value.trim();
    // Checking whether the entered color is valid
    if (!CSS.supports("color", colorInput)) 
        {
        alert("Please enter a valid CSS color.");
        return;
    }
    // Applying the selected color to the preview text
    textContainer.style.color = colorInput;
    selectedColor = colorInput;
});
// Changing the font size whenever the slider moves
document.getElementById("fontsize").addEventListener("input", function ()
 {
    const size = this.value;

    textContainer.style.fontSize = size + "px";
    document.getElementById("sizeValue").textContent = size;
});
// A small function to turn text styles on and off
function toggleStyle(buttonId, cssProperty, firstValue, secondValue) 
{
    const button = document.getElementById(buttonId);

    button.addEventListener("click", function () 
    {

        // Checking if this style is already active
        if (button.classList.contains("active")) 
            {

            textContainer.style[cssProperty] = secondValue;
            button.classList.remove("active");

        } else 
            {

            textContainer.style[cssProperty] = firstValue;
            button.classList.add("active");
        }
    });
}
// Adding the three text style buttons
toggleStyle("bold", "fontWeight", "bold", "normal");
toggleStyle("italic", "fontStyle", "italic", "normal");
toggleStyle("underline", "textDecoration", "underline", "none");
// Changing the font family based on the dropdown selection
document.getElementById("list").addEventListener("change", function ()
 {
    textContainer.style.fontFamily = this.value;
});
// Getting the current CSS properties of the preview text
document.getElementById("getstyle").addEventListener("click", function ()
 {

    const styles =
     {
        "color": selectedColor,
        "font-size": textContainer.style.fontSize || "55px",
        "font-family": document.getElementById("list").value,
        "font-weight": textContainer.style.fontWeight || "normal",
        "font-style": textContainer.style.fontStyle || "normal",
        "text-decoration": textContainer.style.textDecoration || "none"
    };
    // Converting the properties into the required CSS format
    const cssText = Object.entries(styles)
        .map(([property, value]) => property + ": " + value + ";")
        .join(" ");

    document.getElementById("css-props").textContent = cssText;
    // Copying the generated CSS so it can be reused
    if (navigator.clipboard && window.isSecureContext)
         {
        navigator.clipboard.writeText(cssText)
            .then(() => alert("CSS properties copied!"))
            .catch(() => alert("CSS displayed below. Please copy it manually."));
    } else {
        alert("CSS properties are displayed below. You can copy them manually.");
    }
});
