function swapTheme() 
{
    // Getting the main container and the theme button
    const app = document.getElementById("app");
    const button = document.getElementById("swap");
    const icon = document.getElementById("themeIcon");
    const status = document.getElementById("themeStatus");

    // Checking which theme is currently active
    if (app.classList.contains("day")) {

        // Changing the page to night mode
        app.classList.replace("day", "night");
        button.classList.replace("button_day", "button_night");

        button.textContent = "Switch to Day Mode";
        icon.textContent = "🌙";
        status.textContent = "Currently using Night Mode";

    } else {

        // Switching everything back to day mode
        app.classList.replace("night", "day");
        button.classList.replace("button_night", "button_day");

        button.textContent = "Switch to Night Mode";
        icon.textContent = "☀️";
        status.textContent = "Currently using Light Mode";
    }
}
