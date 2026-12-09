function toggleVisibility() 
{
    // Selecting the paragraph and button from the page
    const paragraph = document.getElementById("useless-paragraph");
    const button = document.getElementById("toggleButton");
    const status = document.getElementById("status");

    // Checking whether the paragraph is already hidden
    if (paragraph.classList.contains("hidden"))
         {

        // Showing the paragraph again
        paragraph.classList.remove("hidden");

        button.textContent = "Hide Paragraph";
        status.textContent = "Paragraph is currently visible.";

    } else 
        {

        // Hiding the paragraph when it is visible
        paragraph.classList.add("hidden");

        button.textContent = "Show Paragraph";
        status.textContent = "Paragraph is currently hidden.";
    }
}
