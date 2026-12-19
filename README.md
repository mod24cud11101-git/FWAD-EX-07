# EX-07 – JavaScript Drawing Application

## AIM

To design and develop a web application to draw different shapes using HTML5 Canvas, CSS and JavaScript.

## SOFTWARE REQUIREMENTS

- Visual Studio Code
- HTML5
- CSS3
- JavaScript
- Google Chrome Web Browser
- Live Server Extension

## DESIGN STEPS

**Step 1:** Create an HTML5 web page named `index.html` with a Canvas element to provide the drawing area.

**Step 2:** Set the width and height of the Canvas to 800 × 500 pixels and create the required drawing controls.

**Step 3:** Use JavaScript to obtain the Canvas 2D context using the `getContext("2d")` method.

**Step 4:** Use JavaScript drawing methods such as `beginPath()`, `moveTo()`, `lineTo()`, `rect()`, `arc()` and `stroke()` to draw freehand lines, straight lines, rectangles and circles.

**Step 5:** Provide options to select different shapes, change drawing colors and adjust line width. Implement Eraser and Clear Canvas options.

**Step 6:** Use CSS to create an attractive webpage with proper alignment, background colors, buttons and a responsive layout.

**Step 7:** Validate the HTML, CSS and JavaScript code and execute the web application using Live Server on localhost.

## PROGRAM

The program consists of three files:

1. `index.html` – Defines the webpage structure, drawing toolbar and Canvas element.
2. `style.css` – Provides styling, colors, layout, buttons and responsive design.
3. `script.js` – Implements drawing operations, shape selection, color selection, line width adjustment, eraser and clear canvas functionality.

### Working Procedure

1. The user selects a drawing tool from the shape selection menu.
2. The user selects a drawing color and line width.
3. When the mouse pointer is pressed and moved over the Canvas, JavaScript captures the pointer coordinates.
4. Based on the selected tool, the application draws freehand lines, straight lines, rectangles or circles.
5. The Eraser option removes drawing marks by drawing in white color.
6. The Clear Canvas button clears the entire drawing area.

## PROGRAM OUTPUT

**Output 1: Application Interface**
<img width="955" height="920" alt="Screenshot 2026-12-19 124042" src="https://github.com/user-attachments/assets/3807d397-52b1-423b-a335-d90812255cce" />

**Output 2: Freehand Drawing**
<img width="951" height="931" alt="Screenshot 2026-12-19 124132" src="https://github.com/user-attachments/assets/2c462328-cf77-46c0-b645-e51b7927ea17" />

**Output 3: Different Shapes**
<img width="958" height="902" alt="Screenshot 2026-12-19 124822" src="https://github.com/user-attachments/assets/61546284-1f4a-4503-bc39-f9f720523fdb" />

**Output 4: Color and Line Width**

<img width="950" height="920" alt="Screenshot 2026-12-19 124528" src="https://github.com/user-attachments/assets/e75e8cee-cd21-4bd0-a5d2-11c206f9f845" />

**Output 5: Eraser and Clear Canvas**
<img width="952" height="916" alt="Screenshot 2026-12-19 124600" src="https://github.com/user-attachments/assets/71dc94b0-5789-4d42-983b-10bf9df73ae4" />

## TESTING

The following features were tested successfully:

1. Freehand drawing.
2. Straight line drawing.
3. Rectangle drawing.
4. Circle drawing.
5. Drawing color selection.
6. Line width adjustment.
7. Eraser functionality.
8. Clear Canvas functionality.

## RESULT

Thus, the JavaScript Drawing Application using HTML5 Canvas, CSS and JavaScript was successfully designed, developed and executed on localhost. The application supports drawing different shapes, changing colors, adjusting line width, erasing drawings and clearing the Canvas.

## GITHUB DETAILS

**GitHub Repository URL:**  
https://github.com/mod24cud11101-git/FWAD-EX-07

**Website URL:**  
https://mod24cud11101-git.github.io/FWAD-EX-07/
