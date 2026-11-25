export const markdownToHtml = (markdown) => {
    // ✅ Remove extra line breaks (normalize to single)
    markdown = markdown.replace(/(\r?\n){2,}/g, '\n');

    // Function to process Markdown within table cells
    const processCellContent = (content) => {
        return content
            // Bold, italic, strikethrough
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/~(.*?)~/g, '<del>$1</del>')
            // Inline code
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            // Links and images
            .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    };

    // Handle tables
    const tableRegex = /\|(.+?)\|\n\|([-:| ]+?)\|\n([\s\S]*?)(?=\n\n|$)/g;
    markdown = markdown.replace(tableRegex, (match, headers, separators, rows) => {
        // Split headers and rows
        const headerCells = headers.split('|').map(cell => cell.trim()).filter(cell => cell);
        const rowLines = rows.split('\n').filter(row => row.trim() && row.includes('|')).map(row => row.trim());

        // Start table
        let tableHtml = '<table>\n<thead>\n<tr>\n';

        // Add headers
        headerCells.forEach(cell => {
            tableHtml += `<th>${processCellContent(cell)}</th>\n`;
        });
        tableHtml += '</tr>\n</thead>\n<tbody>\n';

        // Add rows
        rowLines.forEach(row => {
            const cells = row.split('|').map(cell => cell.trim()).filter(cell => cell);
            if (cells.length === headerCells.length) { // Ensure row has correct number of cells
                tableHtml += '<tr>\n';
                cells.forEach(cell => {
                    tableHtml += `<td>${processCellContent(cell)}</td>\n`;
                });
                tableHtml += '</tr>\n';
            }
        });

        tableHtml += '</tbody>\n</table>';
        return tableHtml;
    });

    let html = markdown
        // Headings
        .replace(/^###### (.*)$/gm, '<h6>$1</h6>')
        .replace(/^##### (.*)$/gm, '<h5>$1</h5>')
        .replace(/^#### (.*)$/gm, '<h4>$1</h4>')
        .replace(/^### (.*)$/gm, '<h3>$1</h3>')
        .replace(/^## (.*)$/gm, '<h2>$1</h2>')
        .replace(/^# (.*)$/gm, '<h1>$1</h1>')

        // Bold, italic, strikethrough
        .replace(/\*\*(.*?)\*\*/gm, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/gm, '<em>$1</em>')
        .replace(/~(.*?)~/gm, '<del>$1</del>')

        // Inline code
        .replace(/`([^`]+)`/gm, '<code>$1</code>')

        // Code block
        .replace(/```([\s\S]*?)```/gm, '<pre><code>$1</code></pre>')

        // Links and images
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/gm, '<img src="$2" alt="$1" />')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/gm, '<a href="$2" target="_blank">$1</a>')

        // Blockquotes
        .replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')

        // Horizontal rule
        .replace(/^[-*_]{3,}$/gm, '<hr />')

        // Lists
        .replace(/^\d+\. (.*)$/gm, '<li>$1</li>')
        .replace(/^- (.*)$/gm, '<li>$1</li>')
        .replace(/(<li>.*<\/li>)/gms, (match) => {
            const isOrdered = markdown.match(/^\d+\. /m);
            return isOrdered ? `<ol>${match}</ol>` : `<ul>${match}</ul>`;
        });

    return html;
};

export const markdownToPlainText = (markdown) => {
    if (!markdown) return '';

    return markdown
        // Remove code blocks
        .replace(/```[\s\S]*?```/gm, '')
        // Remove inline code
        .replace(/`([^`]+)`/gm, '$1')
        // Remove images
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/gm, '$1')
        // Remove links but keep text
        .replace(/\[([^\]]+)\]\(([^)]+)\)/gm, '$1')
        // Remove bold/italic formatting
        .replace(/\*\*(.*?)\*\*/gm, '$1')
        .replace(/\*(.*?)\*/gm, '$1')
        .replace(/__(.*?)__/gm, '$1')
        .replace(/_(.*?)_/gm, '$1')
        // Remove strikethrough
        .replace(/~(.*?)~/gm, '$1')
        // Remove headers
        .replace(/^#{1,6}\s+/gm, '')
        // Remove blockquotes
        .replace(/^>\s+/gm, '')
        // Remove horizontal rules
        .replace(/^[-*_]{3,}$/gm, '')
        // Remove list markers
        .replace(/^\s*[-*+]\s+/gm, '')
        .replace(/^\s*\d+\.\s+/gm, '')
        // Remove HTML tags
        .replace(/<[^>]*>/g, '')
        // Clean up multiple newlines
        .replace(/\n\s*\n/g, '\n\n')
        // Trim whitespace
        .trim();
};