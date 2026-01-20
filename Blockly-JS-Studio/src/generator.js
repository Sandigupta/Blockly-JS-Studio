/**
 * JavaScript Generators for Custom Blocks
 */

// Expose globally
window.registerGenerators = function () {
    if (!javascript || !javascript.javascriptGenerator) {
        return;
    }

    const generator = javascript.javascriptGenerator;

    // Existing
    generator.forBlock['custom_print'] = function (block) {
        const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_ATOMIC) || "''";
        return `console.log(${message});\n`;
    };

    generator.forBlock['custom_alert'] = function (block) {
        const message = generator.valueToCode(block, 'MESSAGE', generator.ORDER_ATOMIC) || "''";
        return `alert(${message});\n`;
    };

    generator.forBlock['custom_text_input'] = function (block) {
        const text = block.getFieldValue('TEXT');
        return [generator.quote_(text), generator.ORDER_ATOMIC];
    };

    generator.forBlock['custom_number_input'] = function (block) {
        const num = block.getFieldValue('NUM');
        return [String(num), generator.ORDER_ATOMIC];
    };

    generator.forBlock['custom_add'] = function (block) {
        const a = generator.valueToCode(block, 'A', generator.ORDER_ATOMIC) || '0';
        const b = generator.valueToCode(block, 'B', generator.ORDER_ATOMIC) || '0';
        return [`${a} + ${b}`, generator.ORDER_ADDITION];
    };

    // --- CREATIVE BLOCKS GENERATORS ---

    // 1. Data: Random List
    generator.forBlock['data_random_list'] = function (block) {
        const count = block.getFieldValue('COUNT');
        const min = block.getFieldValue('MIN');
        const max = block.getFieldValue('MAX');
        // Generate array [r1, r2, r3...]
        const code = `Array.from({length: ${count}}, () => Math.floor(Math.random() * (${max} - ${min} + 1)) + ${min})`;
        return [code, generator.ORDER_FUNCTION_CALL];
    };

    // 2. Data: Stats
    generator.forBlock['data_stats'] = function (block) {
        const op = block.getFieldValue('OP');
        const list = generator.valueToCode(block, 'LIST', generator.ORDER_ATOMIC) || '[]';
        let code = '';

        switch (op) {
            case 'SUM':
                code = `(${list}).reduce((a, b) => a + b, 0)`;
                break;
            case 'AVG':
                // Check length to avoid divide by zero
                code = `((${list}).length > 0 ? (${list}).reduce((a, b) => a + b, 0) / (${list}).length : 0)`;
                break;
            case 'MIN':
                code = `Math.min(...(${list}))`;
                break;
            case 'MAX':
                code = `Math.max(...(${list}))`;
                break;
        }
        return [code, generator.ORDER_FUNCTION_CALL];
    };

    // 3. Visualization: Chart
    // We will generate a special string that the console logger can sniff and render as HTML
    // Or we use a global helper function 'renderChart' that we inject in main.js
    generator.forBlock['visual_chart'] = function (block) {
        const list = generator.valueToCode(block, 'LIST', generator.ORDER_ATOMIC) || '[]';
        const color = block.getFieldValue('COLOR');
        // Call a global helper function we'll define in main.js
        return `__drawChart(${list}, '${color}');\n`;
    };

    // 4. Visual: Styled Text
    generator.forBlock['visual_style_text'] = function (block) {
        const text = generator.valueToCode(block, 'TEXT', generator.ORDER_ATOMIC) || "''";
        const color = block.getFieldValue('COLOR');
        const bold = block.getFieldValue('BOLD') === 'TRUE';

        const style = `color: ${color}; font-weight: ${bold ? 'bold' : 'normal'};`;
        // Return a span string. Use single quotes for HTML attr.
        // We need to ensure we don't break JS string.
        // Easiest is to construct it:
        const code = `"<span style='${style}'>" + ${text} + "</span>"`;
        return [code, generator.ORDER_ADDITION]; // String concat
    };

    // 5. Interaction: Prompt
    generator.forBlock['interaction_prompt'] = function (block) {
        const msg = block.getFieldValue('MSG');
        // prompt returns string or null
        const code = `(prompt('${msg}') || '')`;
        return [code, generator.ORDER_ATOMIC];
    };

    // 6. Logic: Between
    generator.forBlock['logic_between'] = function (block) {
        const val = generator.valueToCode(block, 'VAL', generator.ORDER_ATOMIC) || '0';
        const min = generator.valueToCode(block, 'MIN', generator.ORDER_ATOMIC) || '0';
        const max = generator.valueToCode(block, 'MAX', generator.ORDER_ATOMIC) || '0';

        const code = `(${val} >= ${min} && ${val} <= ${max})`;
        return [code, generator.ORDER_LOGICAL_AND];
    };
}
