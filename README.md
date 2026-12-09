# JavaScript DOM Assignments

This repository contains my JavaScript DOM assignments that I completed during my training at HashedBit Innovations.

While working on these assignments, I got a chance to practice how JavaScript works with HTML and CSS. I learned how to select elements from a webpage, change their content and styles, create new elements, and make a webpage respond to user actions.

I have divided the work into four small projects. Each project focuses on a different use of DOM manipulation. I have also added some extra styling and small features to make the pages easier and more interesting to use.

---

## About the Projects

### 1. Dark Theme Toggle

**Folder:** `01 - Dark Theme`

In this project, I created a simple webpage where users can switch between light mode and dark mode by clicking a button.

When the page is in light mode, clicking the button changes the background and text colors to the dark theme. Clicking it again brings the page back to its original appearance.

I also added a sun and moon icon to make it easier to identify the current theme. The button text and theme status change whenever the user switches modes.

**Features:**
- Switch between light and dark themes.
- Change background and text colors.
- Update button text based on the selected theme.
- Display a different icon for each theme.
- Smooth transition between themes.

**JavaScript concepts used:**
- `getElementById()`
- `classList.contains()`
- `classList.replace()`
- `textContent`
- Conditional statements (`if-else`)

### 2. Dynamic Div Creator

**Folder:** `02 - Dynamic Div Creator`

For this assignment, I created a webpage where users can generate new boxes by entering their preferred width, height, and text.

Instead of writing multiple div elements directly in HTML, JavaScript creates them whenever the user clicks the Create Box button.

I also added different background colors for the generated boxes so that each new box looks a little different. Users can create multiple boxes and remove all of them using the Clear All button.

**Features:**
- Enter custom width and height.
- Add text inside the generated box.
- Create multiple div elements dynamically.
- Apply different background colors to the boxes.
- Clear all generated boxes with one click.
- Basic input validation to avoid empty or invalid values.

**JavaScript concepts used:**
- `document.createElement()`
- `appendChild()`
- `getElementById()`
- `textContent`
- `style`
- Functions and input validation

### 3. Hide and Show Paragraph

**Folder:** `03 - Hide Show Paragraph`

In this project, I worked on showing and hiding HTML content using JavaScript.

The webpage contains a heading, some introductory text, and a paragraph. A button allows users to hide the paragraph when they don't want to see it.

When the paragraph is hidden, the button text changes to Show Paragraph. Clicking it again displays the paragraph and changes the button text back to Hide Paragraph.

I also added a small status message to show whether the paragraph is currently visible or hidden.

**Features:**
- Hide a paragraph with a button click.
- Show the paragraph again whenever required.
- Automatically change the button text.
- Display the current visibility status.
- Simple reading-focused layout.

**JavaScript concepts used:**
- `getElementById()`
- `classList.add()`
- `classList.remove()`
- `classList.contains()`
- `textContent`
- Event handling and conditional statements

### 4. Dynamic CSS Editor

**Folder:** `04 - Dynamic CSS Editor`

This was one of the more interesting assignments because it allowed me to experiment with changing CSS properties directly through JavaScript.

I created a small typography editor where users can enter a text color, adjust the font size, select a font family, and apply different text styles.

The changes are visible in the preview area, so users don't need to refresh the page to see the result.

I also added a Get CSS Properties button. It displays the current CSS properties and attempts to copy them to the clipboard.

**Features:**
- Change text color using a color value.
- Adjust font size with a slider.
- Apply bold, italic, and underline styles.
- Choose from different font families.
- See changes immediately in the preview section.
- Display the CSS properties of the selected styles.
- Copy the generated CSS properties when clipboard access is available.

**JavaScript concepts used:**
- `addEventListener()`
- `style`
- `textContent`
- `CSS.supports()`
- `classList.add()` and `classList.remove()`
- `Object.entries()`
- `navigator.clipboard.writeText()`

---

## Technologies Used

I used the following technologies to complete these assignments:

- **HTML5:** To create the basic structure and elements of each webpage.
- **CSS3:** To handle the design, colors, spacing, layouts, and responsiveness.
- **JavaScript:** To add functionality and make the webpages interactive.
- **DOM Manipulation:** To select, create, update, and remove HTML elements dynamically.

## Project Folder Structure

```text
Assignment 4 - JavaScript DOM/
│
├── README.md
│
├── 01 - Dark Theme/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── 02 - Dynamic Div Creator/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── 03 - Hide Show Paragraph/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── 04 - Dynamic CSS Editor/
    ├── index.html
    ├── style.css
    └── script.js
```

Each project has its own HTML, CSS, and JavaScript files, so they can be opened and run independently.

## How to Run the Projects

You can run any of these projects locally using Visual Studio Code.

1. Clone or download this repository.
2. Open the downloaded folder in VS Code.
3. Choose the project you want to run.
4. Open its `index.html` file.
5. Right-click and select **Open with Live Server**.
6. The webpage will open in your browser.

There is no need to install any additional JavaScript packages or dependencies.

## What I Learned

Working on these assignments helped me understand how JavaScript can be used to control different parts of a webpage.

Some of the things I practised during this work are:

- Selecting HTML elements using JavaScript.
- Changing text and CSS properties dynamically.
- Creating new HTML elements without writing them directly in HTML.
- Adding and removing CSS classes.
- Handling button clicks and other events.
- Using functions and conditions to control webpage behaviour.
- Taking user input and using it to update the page.
- Understanding how HTML, CSS, and JavaScript work together.

These assignments gave me a better understanding of DOM manipulation and helped me get more comfortable with writing JavaScript for interactive webpages.

---

GitHub: [Kritikakumrawat](https://github.com/Kritikakumrawat)