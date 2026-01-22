# Blockly JS Studio

A modern, web-based visual programming environment for JavaScript, inspired by Blockly's demos but reimagined with a clean, responsive UI and custom functionality.

![Blockly JS Studio Interface](assets/project-screenshot.png)
> *Note: Please replace `assets/project-screenshot.png` with an actual screenshot of your application.*

## Features

- **Modern UI**: Clean typography (Inter/JetBrains Mono), flat design, and responsive layout.
- **Custom Blocks**: Tailored blocks for Input, Logic, and Output specific to JavaScript.
- **Live Execution**: Run your generated code securely within the browser sandbox.
- **Code Preview**: Real-time JavaScript code generation preview.
- **Console Output**: Integrated results panel capturing logs and errors.

## The 6 Custom Blocks

### 1. `data_random_list` (Data Source)
- **Role**: Generates raw data for the pipeline.
- **Function**: Creates an array of `N` random integers between `Min` and `Max`.
- **Why**: Eliminates manual list creation.

### 2. `data_stats` (Data Analysis)
- **Role**: Process the data.
- **Function**: Takes a list and calculates `Sum`, `Average`, `Min`, or `Max`.
- **Why**: Allows users to derive insights from raw data.

### 3. `visual_chart` (Visualization)
- **Role**: The end output.
- **Function**: Takes a list and a color, then renders a dynamic Bar Chart in the results panel.
- **Why**: Provides immediate visual feedback.

### 4. `visual_style_text` (Formatting)
- **Role**: Enhanced reporting.
- **Function**: Takes text and applies color/bold styling (returns HTML).
- **Why**: Makes textual output ("The average is...") visually distinct.

### 5. `interaction_prompt` (User Input)
- **Role**: Dynamic interactivity.
- **Function**: Pauses execution to ask the user a question via a browser prompt.
- **Why**: Makes the algorithm interactive (e.g., "How many items do you want?").

### 6. `logic_between` (Filtering Logic)
- **Role**: Validation.
- **Function**: Checks if a number is inclusive between two other numbers.
- **Why**: Simplifies complex boolean logic (`a >= min && a <= max`) into one readable block.

## Example Workflow

How they work together:

1.  **Prompt** user for "How many numbers?".
2.  **Generate** a `data_random_list` of that size.
3.  **Calculate** the `data_stats` (Average) of that list.
4.  **Check** if Average is `logic_between` 50 and 100.
5.  **Draw** a `visual_chart` of the list.
6.  **Print** a `visual_style_text` message with the result.

## How to Run

### Option 1: Simple (No Setup)
Simply double-click the `index.html` file to open it in your default web browser.

*Note: You must be connected to the internet to load the Blockly libraries.*

### Option 2: Local Server (Recommended for Development)
For the best experience (and to avoid potential browser security restrictions), run the project using a local server.

**Using VS Code:**
1.  Install the "Live Server" extension.
2.  Right-click `index.html` and select **"Open with Live Server"**.

**Using Python:**
1.  Open a terminal in the project folder.
2.  Run: `python -m http.server`
3.  Open `http://localhost:8000` in your browser.

## Workflow Example

## Deployment (Netlify)

This project is ready to be deployed as a static site.

### Recommended Settings

- **Base directory**: `Blockly-JS-Studio`
- **Build command**: `(Leave empty)`
- **Publish directory**: `.`

## Technical Details

- **Stack**: Vanilla JavaScript (ES6+), HTML5, CSS3.
- **Dependencies**: Blockly v10+ (loaded via Unpkg CDN).
- **Structure**:
    - `index.html`: Main entry point and layout.
    - `style.css`: All application styling (CSS Variables, Flexbox).
    - `src/main.js`: Core logic, initialization, and event handlers.
    - `src/theme.js`: Custom Blockly theme definition.
    - `src/blocks.js`: Custom block definitions (JSON).
    - `src/generator.js`: JavaScript code generation logic.
    - `src/toolbox.js`: Toolbox category configuration.

## Development

To modify the project:
1.  Edit `src/blocks.js` to add new block definitions.
2.  Update `src/generator.js` to define how they convert to code.
3.  Add them to `src/toolbox.js` to expose them in the UI.
