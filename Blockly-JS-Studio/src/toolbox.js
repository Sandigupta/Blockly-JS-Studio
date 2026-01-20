/**
 * Toolbox Definition
 */
// Expose globally
window.AppToolbox = {
    "kind": "categoryToolbox",
    "contents": [
        {
            "kind": "category",
            "name": "Creativity",
            "categorystyle": "output_category",
            "contents": [
                { "kind": "block", "type": "visual_chart" },
                { "kind": "block", "type": "visual_style_text" },
                { "kind": "block", "type": "interaction_prompt" },
                { "kind": "block", "type": "custom_print" },
                { "kind": "block", "type": "custom_alert" }
            ]
        },
        {
            "kind": "category",
            "name": "Data & Logic",
            "categorystyle": "logic_category",
            "contents": [
                { "kind": "block", "type": "data_random_list" },
                { "kind": "block", "type": "data_stats" },
                { "kind": "block", "type": "logic_between" },
                { "kind": "block", "type": "logic_compare" },
                { "kind": "block", "type": "logic_operation" },
                { "kind": "block", "type": "logic_boolean" },
                { "kind": "block", "type": "logic_negate" }
            ]
        },
        {
            "kind": "category",
            "name": "Loops",
            "categorystyle": "loop_category",
            "contents": [
                {
                    "kind": "block", "type": "controls_repeat_ext",
                    "inputs": {
                        "TIMES": { "shadow": { "type": "custom_number_input", "fields": { "NUM": 5 } } }
                    }
                },
                { "kind": "block", "type": "controls_whileUntil" },
                { "kind": "block", "type": "controls_flow_statements" }
            ]
        },
        {
            "kind": "category",
            "name": "Math",
            "categorystyle": "math_category",
            "contents": [
                { "kind": "block", "type": "custom_add" },
                { "kind": "block", "type": "math_arithmetic" },
                { "kind": "block", "type": "math_number" },
                { "kind": "block", "type": "math_random_int" }
            ]
        },
        {
            "kind": "category",
            "name": "Lists",
            "categorystyle": "text_category", // Reusing text color or loop color
            "contents": [
                { "kind": "block", "type": "lists_create_with" },
                { "kind": "block", "type": "lists_length" },
                { "kind": "block", "type": "lists_isEmpty" },
                { "kind": "block", "type": "lists_indexOf" },
                { "kind": "block", "type": "lists_getIndex" },
                { "kind": "block", "type": "lists_setIndex" }
            ]
        },
        {
            "kind": "category",
            "name": "Variables",
            "categorystyle": "procedure_category", // Using pink/procedure style for variables custom
            "custom": "VARIABLE"
        },
        {
            "kind": "category",
            "name": "Functions",
            "categorystyle": "procedure_category",
            "custom": "PROCEDURE"
        }
    ]
};
