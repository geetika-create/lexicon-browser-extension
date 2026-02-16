let tooltip = null;

document.addEventListener('mouseup', async (e) => {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText && selectedText.split(' ').length === 1) {
        showTooltip(selectedText, e.pageX, e.pageY);
        }
    else {
        hideTooltip();
    }
}
);

async function showTooltip(word, x, y) {
    hideTooltip();

    tooltip = document.createElement('div');
    tooltip.className = 'lexicon-tooltip';
    tooltip.innerHTML = '<div class="loading">Loading...</div>';

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y + 20}px`;

    document.body.appendChild(tooltip);

    const definition = await fetchDefinition(word);

    tooltip.innerHTML = definition;
}

function hideTooltip() {
    if (tooltip) {
        tooltip.remove();
        tooltip = null;
    }
}

async function fetchDefinition(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        const data = await response.json();

        if (data[0]?.meanings[0]?.definitions[0]) {
            const def = data[0].meanings[0].definitions[0].definition;

            return `<strong>${word}</strong><br>${def}`;
        }

        return `No definition found for "${word}"`;
    } catch (error) {
        return `Error fetching definition`;
    }
}

document.addEventListener('mousedown', (e) => {
    if (tooltip && !tooltip.contains(e.target)) {
        hideTooltip();
    }
});