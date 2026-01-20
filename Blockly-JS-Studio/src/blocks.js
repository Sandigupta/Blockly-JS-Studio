/**
 * Custom Blocks Definitions
 */

// Expose globally but also keep local const
const customBlocks = [
    // Output Blocks
    {
        "type": "custom_print",
        "message0": "print %1",
        "args0": [
            { "type": "input_value", "name": "MESSAGE" }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#14b8a6",
        "tooltip": "Print to console",
        "helpUrl": ""
    },
    {
        "type": "custom_alert",
        "message0": "alert %1",
        "args0": [
            { "type": "input_value", "name": "MESSAGE" }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#14b8a6",
        "tooltip": "Browser Alert",
        "helpUrl": ""
    },

    // --- CREATIVE BLOCKS ---

    // 1. Data: Random List Generator
    {
        "type": "data_random_list",
        "message0": "generate list of %1 random numbers (min %2 max %3)",
        "args0": [
            { "type": "field_number", "name": "COUNT", "value": 5, "min": 1, "max": 100 },
            { "type": "field_number", "name": "MIN", "value": 1 },
            { "type": "field_number", "name": "MAX", "value": 100 }
        ],
        "output": "Array",
        "colour": "#eab308", // Yellow-ish
        "tooltip": "Creates a list of random numbers",
        "helpUrl": ""
    },

    // 2. Data: Statistics
    {
        "type": "data_stats",
        "message0": "calculate %1 of list %2",
        "args0": [
            {
                "type": "field_dropdown",
                "name": "OP",
                "options": [
                    ["sum", "SUM"],
                    ["average", "AVG"],
                    ["minimum", "MIN"],
                    ["maximum", "MAX"]
                ]
            },
            { "type": "input_value", "name": "LIST", "check": "Array" }
        ],
        "output": "Number",
        "colour": "#eab308",
        "tooltip": "Calculate statistics for a list of numbers",
        "helpUrl": ""
    },

    // 3. Visualization: Bar Chart
    {
        "type": "visual_chart",
        "message0": "draw bar chart for valid list %1 with color %2",
        "args0": [
            { "type": "input_value", "name": "LIST", "check": "Array" },
            { "type": "field_colour", "name": "COLOR", "colour": "#3b82f6" }
        ],
        "previousStatement": null,
        "nextStatement": null,
        "colour": "#8b5cf6", // Violet
        "tooltip": "Draws a visual bar chart in the results panel",
        "helpUrl": ""
    },

    // 4. Visualization: Styled Text
    {
        "type": "visual_style_text",
        "message0": "styled text %1 color %2 bold %3",
        "args0": [
            { "type": "input_value", "name": "TEXT" },
            { "type": "field_colour", "name": "COLOR", "colour": "#ef4444" },
            { "type": "field_checkbox", "name": "BOLD", "checked": true }
        ],
        "output": "String",
        "colour": "#8b5cf6",
        "tooltip": "Returns HTML formatted text string",
        "helpUrl": ""
    },

    // 5. Interaction: Prompt
    {
        "type": "interaction_prompt",
        "message0": "ask user %1",
        "args0": [
            { "type": "field_input", "name": "MSG", "text": "What is your name?" }
        ],
        "output": "String",
        "colour": "#ec4899", // Pink
        "tooltip": "Prompts the user for input",
        "helpUrl": ""
    },

    // 6. Logic: Between
    {
        "type": "logic_between",
        "message0": "is %1 between %2 and %3",
        "args0": [
            { "type": "input_value", "name": "VAL", "check": "Number" },
            { "type": "input_value", "name": "MIN", "check": "Number" },
            { "type": "input_value", "name": "MAX", "check": "Number" }
        ],
        "output": "Boolean",
        "inputsInline": true,
        "colour": "#6366f1", // Indigo
        "tooltip": "Checks if value is in range (inclusive)",
        "helpUrl": ""
    },

    // --- EXISTING HELPER BLOCKS ---
    {
        "type": "custom_text_input",
        "message0": "%1",
        "args0": [{ "type": "field_input", "name": "TEXT", "text": "abc" }],
        "output": "String",
        "colour": "#6366f1"
    },
    {
        "type": "custom_number_input",
        "message0": "%1",
        "args0": [{ "type": "field_number", "name": "NUM", "value": 0 }],
        "output": "Number",
        "colour": "#6366f1"
    },
    {
        "type": "custom_add",
        "message0": "%1 + %2",
        "args0": [
            { "type": "input_value", "name": "A", "check": "Number" },
            { "type": "input_value", "name": "B", "check": "Number" }
        ],
        "output": "Number",
        "colour": "#3b82f6"
    }
];

// Expose globally
window.registerCustomBlocks = function () {
    Blockly.common.defineBlocks(Blockly.common.createBlockDefinitionsFromJsonArray(customBlocks));
};
