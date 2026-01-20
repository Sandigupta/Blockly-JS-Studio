/**
 * Custom Theme for Blockly JS Studio
 * Implements a modern, flat design with specific color overrides.
 */

// We assume Blockly is loaded globally via CDN
const textPrimary = "#111827";
const textSecondary = "#4b5563";

// Block Styles
const blockStyles = {
    "logic_blocks": {
        "colourPrimary": "#8b5cf6", // Violet
        "colourSecondary": "#a78bfa",
        "colourTertiary": "#7c3aed"
    },
    "loop_blocks": {
        "colourPrimary": "#10b981", // Emerald
        "colourSecondary": "#34d399",
        "colourTertiary": "#059669"
    },
    "math_blocks": {
        "colourPrimary": "#3b82f6", // Blue
        "colourSecondary": "#60a5fa",
        "colourTertiary": "#2563eb"
    },
    "text_blocks": {
        "colourPrimary": "#f59e0b", // Amber
        "colourSecondary": "#fbbf24",
        "colourTertiary": "#d97706"
    },
    "procedure_blocks": {
        "colourPrimary": "#ec4899", // Pink
        "colourSecondary": "#f472b6",
        "colourTertiary": "#db2777"
    },
    // Custom Categories
    "input_blocks": {
        "colourPrimary": "#6366f1", // Indigo
        "colourSecondary": "#818cf8",
        "colourTertiary": "#4f46e5"
    },
    "output_blocks": {
        "colourPrimary": "#14b8a6", // Teal
        "colourSecondary": "#2dd4bf",
        "colourTertiary": "#0d9488"
    }
};

const categoryStyles = {
    "logic_category": { "colour": "#8b5cf6" },
    "loop_category": { "colour": "#10b981" },
    "math_category": { "colour": "#3b82f6" },
    "text_category": { "colour": "#f59e0b" },
    "input_category": { "colour": "#6366f1" },
    "output_category": { "colour": "#14b8a6" }
};

const componentStyles = {
    "workspaceBackgroundColour": "#ffffff",
    "toolboxBackgroundColour": "#f9fafb",
    "toolboxForegroundColour": "#111827",
    "flyoutBackgroundColour": "#ffffff",
    "flyoutForegroundColour": "#111827",
    "flyoutOpacity": 1,
    "scrollbarColour": "#d1d5db",
    "insertionMarkerColour": "#111827",
    "insertionMarkerOpacity": 0.2,
    "markerColour": "#000000",
    "cursorColour": "#000000"
};

// Expose globally for non-module usage
window.ModernTheme = Blockly.Theme.defineTheme('modern', {
    'base': Blockly.Themes.Classic,
    'blockStyles': blockStyles,
    'categoryStyles': categoryStyles,
    'componentStyles': componentStyles,
    'fontStyle': {
        'family': '"Inter", "Roboto", sans-serif',
        'weight': 'bold',
        'size': 10
    },
    'startHats': true
});
