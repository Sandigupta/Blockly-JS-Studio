# Blockly JS Studio

A modern, web-based visual programming environment for JavaScript, inspired by Blockly's demos but reimagined with a clean, responsive UI and custom functionality.

## Features

- **Modern UI**: Clean typography (Inter/JetBrains Mono), flat design, and responsive layout.
- **Custom Blocks**: Tailored blocks for Input, Logic, and Output specific to JavaScript.
- **Live Execution**: Run your generated code securely within the browser sandbox.
- **Code Preview**: Real-time JavaScript code generation preview.
- **Console Output**: integrated results panel capturing logs and errors.

## Quick Start

1.  **Open the Application**:
    Simply execute or double-click `index.html` in your browser.
    *Note: An internet connection is required to load Blockly libraries via CDN.*

2.  **Build a Workflow**:
    - Drag blocks from the Toolbox on the left.
    - Connect them to create logic.
    - Example: `Input Text` -> `Print to Console`.

3.  **Generate & Run**:
    - Click **Generate Code** to see the JavaScript.
    - Click **Run** to execute it and see results in the bottom panel.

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
