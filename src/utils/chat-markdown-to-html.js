export const markdownToHtml = (markdown) => {
    // Extract JSON data at the end before processing
    let imagesData = null;
    let linksData = null;
    
    // Extract images JSON
    const imagesMatch = markdown.match(/\{"type":\s*"images",\s*"data":\s*\[[\s\S]*?\]\}/);
    if (imagesMatch) {
        try {
            imagesData = JSON.parse(imagesMatch[0]);
        } catch (e) {
            console.warn('Failed to parse images JSON:', e);
        }
    }
    
    // Extract links JSON
    const linksMatch = markdown.match(/\{"type":\s*"links",\s*"data":\s*\[[\s\S]*?\]\}/);
    if (linksMatch) {
        try {
            linksData = JSON.parse(linksMatch[0]);
        } catch (e) {
            console.warn('Failed to parse links JSON:', e);
        }
    }
    
    // Remove JSON data from markdown
    markdown = markdown.replace(/\(Source:.*?\)\{"type"[\s\S]*$/g, '');
    markdown = markdown.replace(/\{"type":\s*"(images|links)"[\s\S]*$/g, '');
    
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
            .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width: 200px; max-height: 150px; object-fit: contain; border-radius: 4px; display: inline-block; margin: 4px 8px 4px 0; vertical-align: top; border: 1px solid #e0e0e0;" />')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    };

    // Handle tables
    const tableRegex = /\|(.+?)\|\n\|([-:| ]+?)\|\n([\s\S]*?)(?=\n\s*\n|\n\s*[^|]|$)/g;
    markdown = markdown.replace(tableRegex, (match, headers, separators, rows) => {
        // Split headers and rows
        const headerCells = headers.split('|').map(cell => cell.trim()).filter(cell => cell);
        const rowLines = rows.split('\n').filter(row => row.trim() && row.includes('|')).map(row => row.trim());

        // Start table with styling
        let tableHtml = '<table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">\n<thead>\n<tr>\n';

        // Add headers
        headerCells.forEach(cell => {
            tableHtml += `<th style="border: 1px solid #ddd; padding: 8px; background-color: #f5f5f5; text-align: left; font-weight: bold;">${processCellContent(cell)}</th>\n`;
        });
        tableHtml += '</tr>\n</thead>\n<tbody>\n';

        // Add rows
        rowLines.forEach(row => {
            const cells = row.split('|').map(cell => cell.trim()).filter(cell => cell);
            if (cells.length === headerCells.length) { // Ensure row has correct number of cells
                tableHtml += '<tr>\n';
                cells.forEach(cell => {
                    tableHtml += `<td style="border: 1px solid #ddd; padding: 8px; text-align: left;">${processCellContent(cell)}</td>\n`;
                });
                tableHtml += '</tr>\n';
            }
        });

        tableHtml += '</tbody>\n</table>';
        return tableHtml;
    });

    // Handle image-description patterns for product card layout
    let productCards = [];
    markdown = markdown.replace(/(!\[([^\]]*)\]\(([^)]+)\)\s*\n_([^_]+)_\s*\([^)]+\))/gm, (match, imageMarkdown, altText, imageUrl, description) => {
        const cardHtml = `<div style="flex: 0 0 260px; margin: 0 6px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.2s ease, box-shadow 0.2s ease; border: 1px solid rgba(0,0,0,0.06);" onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 8px 30px rgba(0,0,0,0.12)'" onmouseout="this.style.transform='translateY(0px)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.08)'">
            <div style="padding: 20px 16px 12px; text-align: center; background: white;">
                <img src="${imageUrl}" alt="${altText}" style="width: 100%; max-width: 180px; height: 180px; object-fit: contain; border-radius: 8px;" />
            </div>
            <div style="padding: 12px 16px 20px; text-align: center; background: linear-gradient(to bottom, #fafafa, #f5f5f5);">
                <h4 style="margin: 0; font-size: 15px; font-weight: 600; color: #1a1a1a; line-height: 1.3;">${description}</h4>
            </div>
        </div>`;
        productCards.push(cardHtml);
        return `__PRODUCT_CARD_${productCards.length - 1}__`;
    });

    // Replace product card placeholders with horizontal scrollable container
    if (productCards.length > 0) {
        const scrollableContainer = `<div style="display: flex; overflow-x: auto; gap: 12px; padding: 24px 16px; margin: 20px 0; scrollbar-width: none; -ms-overflow-style: none; background: linear-gradient(to right, #f8fafc, #e2e8f0, #f8fafc); border-radius: 20px; border: 1px solid #e2e8f0;">
            ${productCards.join('')}
        </div>
        <style>
            div::-webkit-scrollbar { display: none; }
        </style>`;
        
        productCards.forEach((card, index) => {
            markdown = markdown.replace(`__PRODUCT_CARD_${index}__`, index === 0 ? scrollableContainer : '');
        });
    }

    // Handle remaining consecutive images by wrapping them in a horizontal scrollable container
    markdown = markdown.replace(/(!\[([^\]]*)\]\(([^)]+)\)\s*\n?)+/gm, (match) => {
        return `<div style="display: flex; overflow-x: auto; gap: 12px; padding: 16px 8px; margin: 16px 0; scrollbar-width: thin; scrollbar-color: #ccc transparent;">${match}</div>`;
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
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/gm, '<div style="flex: 0 0 180px; margin: 0 6px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 12px; overflow: hidden; box-shadow: 0 3px 15px rgba(0,0,0,0.08); border: 1px solid rgba(0,0,0,0.06);"><div style="padding: 16px; text-align: center; background: white;"><img src="$2" alt="$1" style="width: 100%; max-width: 150px; height: 120px; object-fit: contain; border-radius: 6px;" /></div></div>')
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

    // Add extracted data sections at the end
    let additionalContent = '';
    
    if (imagesData && imagesData.data && imagesData.data.length > 0) {
        additionalContent += `
        <div style="margin: 32px 0 16px 0; padding: 0;">
            <button style="
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-weight: 600;
                font-size: 14px;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
                transition: all 0.2s ease;
                margin-bottom: 16px;
                display: inline-block;
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(102, 126, 234, 0.4)'" 
               onmouseout="this.style.transform='translateY(0px)'; this.style.boxShadow='0 4px 12px rgba(102, 126, 234, 0.3)'">
                📷 View Related Images (${imagesData.data.length})
            </button>
            <div style="
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                gap: 16px;
                margin-top: 16px;
            ">`;
        
        imagesData.data.forEach((image, index) => {
            additionalContent += `
                <div style="
                    background: white;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 16px rgba(0,0,0,0.1);
                    transition: transform 0.2s ease;
                    border: 1px solid #e5e7eb;
                " onmouseover="this.style.transform='translateY(-4px)'" 
                   onmouseout="this.style.transform='translateY(0px)'">
                    <img src="${image.url}" alt="${image.alt}" style="
                        width: 100%;
                        height: 200px;
                        object-fit: cover;
                        border-bottom: 1px solid #e5e7eb;
                    " />
                    <div style="padding: 16px;">
                        <h4 style="
                            margin: 0 0 8px 0;
                            font-size: 14px;
                            font-weight: 600;
                            color: #1f2937;
                            line-height: 1.4;
                        ">${image.alt}</h4>
                        <p style="
                            margin: 0;
                            font-size: 12px;
                            color: #6b7280;
                            font-style: italic;
                        ">Source: ${image.source}</p>
                    </div>
                </div>`;
        });
        
        additionalContent += `
            </div>
        </div>`;
    }
    
    if (linksData && linksData.data && linksData.data.length > 0) {
        additionalContent += `
        <div style="margin: 32px 0 16px 0; padding: 0;">
            <button style="
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-weight: 600;
                font-size: 14px;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(245, 87, 108, 0.3);
                transition: all 0.2s ease;
                margin-bottom: 16px;
                display: inline-block;
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(245, 87, 108, 0.4)'" 
               onmouseout="this.style.transform='translateY(0px)'; this.style.boxShadow='0 4px 12px rgba(245, 87, 108, 0.3)'">
                🔗 Related Links (${linksData.data.length})
            </button>
            <div style="
                display: flex;
                flex-direction: column;
                gap: 12px;
                margin-top: 16px;
            ">`;
        
        linksData.data.forEach((link, index) => {
            additionalContent += `
                <a href="${link.url}" target="_blank" style="
                    display: block;
                    padding: 16px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 10px;
                    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
                    transition: all 0.2s ease;
                    border: 1px solid rgba(255,255,255,0.1);
                " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(102, 126, 234, 0.3)'" 
                   onmouseout="this.style.transform='translateY(0px)'; this.style.boxShadow='0 4px 12px rgba(102, 126, 234, 0.2)'">
                    <div style="
                        display: flex;
                        align-items: center;
                        gap: 12px;
                    ">
                        <span style="
                            font-size: 18px;
                            opacity: 0.9;
                        ">🔗</span>
                        <div>
                            <div style="
                                font-weight: 600;
                                font-size: 15px;
                                margin-bottom: 4px;
                                line-height: 1.3;
                            ">${link.title}</div>
                            <div style="
                                font-size: 12px;
                                opacity: 0.8;
                                word-break: break-all;
                            ">${link.url}</div>
                        </div>
                        <span style="
                            margin-left: auto;
                            font-size: 16px;
                            opacity: 0.7;
                        ">→</span>
                    </div>
                </a>`;
        });
        
        additionalContent += `
            </div>
        </div>`;
    }
    
    return html + additionalContent;
};

// New function that returns structured data for tabbed interface
export const markdownToStructuredData = (markdown) => {
    // Extract JSON data at the end before processing
    let imagesData = null;
    let linksData = null;
    
    // Extract images JSON
    const imagesMatch = markdown.match(/\{"type":\s*"images",\s*"data":\s*\[[\s\S]*?\]\}/);
    if (imagesMatch) {
        try {
            imagesData = JSON.parse(imagesMatch[0]);
        } catch (e) {
            console.warn('Failed to parse images JSON:', e);
        }
    }
    
    // Extract links JSON
    const linksMatch = markdown.match(/\{"type":\s*"links",\s*"data":\s*\[[\s\S]*?\]\}/);
    if (linksMatch) {
        try {
            linksData = JSON.parse(linksMatch[0]);
        } catch (e) {
            console.warn('Failed to parse links JSON:', e);
        }
    }
    
    // Remove JSON data from markdown
    const cleanMarkdown = markdown
        .replace(/\(Source:.*?\)\{"type"[\s\S]*$/g, '')
        .replace(/\{"type":\s*"(images|links)"[\s\S]*$/g, '');
    
    // Process the cleaned markdown to HTML (without the additional content)
    const processedHtml = processMarkdownToHtml(cleanMarkdown);
    
    const hasAdditionalContent = !!(imagesData?.data?.length || linksData?.data?.length);
    
    return {
        answerHtml: processedHtml, // for backward compatibility
        content: processedHtml, // main content property
        images: imagesData?.data || [],
        links: linksData?.data || [],
        hasExtraContent: hasAdditionalContent, // for backward compatibility
        hasAdditionalContent: hasAdditionalContent // new property name
    };
};

// Helper function to process markdown without additional content
const processMarkdownToHtml = (markdown) => {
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
            .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width: 200px; max-height: 150px; object-fit: contain; border-radius: 4px; display: inline-block; margin: 4px 8px 4px 0; vertical-align: top; border: 1px solid #e0e0e0;" />')
            .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
    };

    // Handle tables
    const tableRegex = /\|(.+?)\|\n\|([-:| ]+?)\|\n([\s\S]*?)(?=\n\s*\n|\n\s*[^|]|$)/g;
    markdown = markdown.replace(tableRegex, (match, headers, separators, rows) => {
        // Split headers and rows
        const headerCells = headers.split('|').map(cell => cell.trim()).filter(cell => cell);
        const rowLines = rows.split('\n').filter(row => row.trim() && row.includes('|')).map(row => row.trim());

        // Start table with styling
        let tableHtml = '<table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">\n<thead>\n<tr>\n';

        // Add headers
        headerCells.forEach(cell => {
            tableHtml += `<th style="border: 1px solid #ddd; padding: 8px; background-color: #f5f5f5; text-align: left; font-weight: bold;">${processCellContent(cell)}</th>\n`;
        });
        tableHtml += '</tr>\n</thead>\n<tbody>\n';

        // Add rows
        rowLines.forEach(row => {
            const cells = row.split('|').map(cell => cell.trim()).filter(cell => cell);
            if (cells.length === headerCells.length) { // Ensure row has correct number of cells
                tableHtml += '<tr>\n';
                cells.forEach(cell => {
                    tableHtml += `<td style="border: 1px solid #ddd; padding: 8px; text-align: left;">${processCellContent(cell)}</td>\n`;
                });
                tableHtml += '</tr>\n';
            }
        });

        tableHtml += '</tbody>\n</table>';
        return tableHtml;
    });

    // Handle image with caption pattern (image followed by italic text)
    let productCards = [];
    markdown = markdown.replace(/(!\[([^\]]*)\]\(([^)]+)\)\s*\n\*([^*]+)\*)/gm, (match, imageMarkdown, altText, imageUrl, description) => {
        const cardHtml = `<div style="flex: 0 0 300px; margin: 16px 8px; background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform 0.2s ease, box-shadow 0.2s ease; border: 1px solid rgba(0,0,0,0.06);" onmouseover="this.style.transform='translateY(-4px)'; this.style.boxShadow='0 8px 30px rgba(0,0,0,0.12)'" onmouseout="this.style.transform='translateY(0px)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.08)'">
            <div style="padding: 20px 16px 12px; text-align: center; background: white;">
                <img src="${imageUrl}" alt="${altText}" style="width: 100%; max-width: 250px; height: 200px; object-fit: cover; border-radius: 8px;" />
            </div>
            <div style="padding: 12px 16px 20px; text-align: center; background: linear-gradient(to bottom, #fafafa, #f5f5f5);">
                <h4 style="margin: 0; font-size: 14px; font-weight: 500; color: #666; line-height: 1.3; font-style: italic;">${description}</h4>
            </div>
        </div>`;
        productCards.push(cardHtml);
        return `__PRODUCT_CARD_${productCards.length - 1}__`;
    });

    // Replace product card placeholders with horizontal scrollable container
    if (productCards.length > 0) {
        const scrollableContainer = `<div style="display: flex; overflow-x: auto; gap: 12px; padding: 24px 16px; margin: 20px 0; scrollbar-width: thin; scrollbar-color: #ccc transparent; background: linear-gradient(to right, #f8fafc, #e2e8f0, #f8fafc); border-radius: 20px; border: 1px solid #e2e8f0;">
            ${productCards.join('')}
        </div>`;
        
        productCards.forEach((card, index) => {
            markdown = markdown.replace(`__PRODUCT_CARD_${index}__`, index === 0 ? scrollableContainer : '');
        });
    }

    // Handle remaining consecutive images by wrapping them in a horizontal scrollable container
    markdown = markdown.replace(/(!\[([^\]]*)\]\(([^)]+)\)\s*\n?)+/gm, (match) => {
        return `<div style="display: flex; overflow-x: auto; gap: 12px; padding: 16px 8px; margin: 16px 0; scrollbar-width: thin; scrollbar-color: #ccc transparent;">${match}</div>`;
    });

    let html = markdown
        // Headings with styling
        .replace(/^###### (.*)$/gm, '<h6 style="font-size: 14px; font-weight: 600; color: #374151; margin: 12px 0 8px 0;">$1</h6>')
        .replace(/^##### (.*)$/gm, '<h5 style="font-size: 16px; font-weight: 600; color: #374151; margin: 16px 0 8px 0;">$1</h5>')
        .replace(/^#### (.*)$/gm, '<h4 style="font-size: 18px; font-weight: 600; color: #1f2937; margin: 18px 0 10px 0;">$1</h4>')
        .replace(/^### (.*)$/gm, '<h3 style="font-size: 20px; font-weight: 700; color: #1f2937; margin: 20px 0 12px 0; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;">$1</h3>')
        .replace(/^## (.*)$/gm, '<h2 style="font-size: 24px; font-weight: 700; color: #111827; margin: 24px 0 16px 0;">$1</h2>')
        .replace(/^# (.*)$/gm, '<h1 style="font-size: 28px; font-weight: 800; color: #111827; margin: 32px 0 20px 0;">$1</h1>')

        // Bold, italic, strikethrough
        .replace(/\*\*(.*?)\*\*/gm, '<strong style="font-weight: 600;">$1</strong>')
        .replace(/\*(.*?)\*/gm, '<em style="font-style: italic; color: #6b7280;">$1</em>')
        .replace(/~(.*?)~/gm, '<del style="text-decoration: line-through; color: #9ca3af;">$1</del>')

        // Inline code
        .replace(/`([^`]+)`/gm, '<code style="background: #f3f4f6; padding: 2px 4px; border-radius: 4px; font-family: monospace; font-size: 14px; color: #374151;">$1</code>')

        // Code block
        .replace(/```([\s\S]*?)```/gm, '<pre style="background: #1f2937; color: #f9fafb; padding: 16px; border-radius: 8px; overflow-x: auto; margin: 16px 0;"><code style="font-family: monospace; font-size: 14px;">$1</code></pre>')

        // Links and images (standalone images not in product cards)
        .replace(/!\[([^\]]*)\]\(([^)]+)\)/gm, '<div style="margin: 16px 0; text-align: center;"><img src="$2" alt="$1" style="max-width: 100%; height: auto; max-height: 400px; object-fit: contain; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); border: 1px solid #e0e0e0;" /></div>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/gm, '<a href="$2" target="_blank" style="color: #2563eb; text-decoration: underline; font-weight: 500;">$1</a>')

        // Blockquotes
        .replace(/^> (.*)$/gm, '<blockquote style="border-left: 4px solid #e5e7eb; padding-left: 16px; margin: 16px 0; font-style: italic; color: #6b7280; background: #f9fafb; padding: 12px 16px; border-radius: 0 8px 8px 0;">$1</blockquote>')

        // Horizontal rule
        .replace(/^[-*_]{3,}$/gm, '<hr style="border: none; height: 2px; background: linear-gradient(to right, transparent, #d1d5db, transparent); margin: 24px 0;" />')

        // Lists with better styling
        .replace(/^\d+\. (.*)$/gm, '<li style="margin: 8px 0; line-height: 1.6;">$1</li>')
        .replace(/^- (.*)$/gm, '<li style="margin: 8px 0; line-height: 1.6;">$1</li>')
        .replace(/(<li.*<\/li>)/gms, (match) => {
            const isOrdered = markdown.match(/^\d+\. /m);
            const listStyle = isOrdered 
                ? 'style="padding-left: 20px; margin: 16px 0; counter-reset: item;"'
                : 'style="padding-left: 20px; margin: 16px 0; list-style-type: disc;"';
            return isOrdered ? `<ol ${listStyle}>${match}</ol>` : `<ul ${listStyle}>${match}</ul>`;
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
const test = "https://www.myntra.com/shampoo/love+beauty+%26+planet/love-beauty--planet-argan-oil-and-lavender-shampoo-for-frizzy-hair---200ml/16412616/buy?utm_source=chatgpt.com"