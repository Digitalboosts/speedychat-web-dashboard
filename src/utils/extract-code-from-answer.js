// utili
export const extractCodeFromAnswer = (answer = '') => {
    const parts = [];
    let lastIndex = 0;
  
    const completeCodeRegex = /```(\w*)\n([\s\S]*?)```/g;
    const incompleteCodeRegex = /```(\w*)\n([\s\S]*)$/;
  
    for (const match of answer.matchAll(completeCodeRegex)) {
      const codeStartIndex = match.index;
      const codeEndIndex = match.index + match[0].length;
      const language = match[1] || 'text';
      const codeContent = match[2];
  
      if (codeStartIndex > lastIndex) {
        const text = answer.slice(lastIndex, codeStartIndex).trimStart();
        if (text) {
          parts.push({
            type: 'text',
            content: text.trimStart(),
          });
        }
      }
  
      parts.push({
        type: 'code',
        content: codeContent.trimStart(), // Trim leading whitespace from code
        language,
        isIncomplete: false,
      });
  
      lastIndex = codeEndIndex;
    }
  
    const remaining = answer.slice(lastIndex);
  
    if (remaining.length > 0) {
      const incompleteMatch = remaining.match(incompleteCodeRegex);
      if (incompleteMatch) {
        const language = incompleteMatch[1] || 'text';
        const codeContent = incompleteMatch[2] || '';
  
        const textBeforeCode = remaining.slice(0, incompleteMatch.index).trimStart();
        if (textBeforeCode) {
          parts.push({
            type: 'text',
            content: textBeforeCode,
          });
        }
  
        parts.push({
          type: 'code',
          content: codeContent.trimStart(),
          language,
          isIncomplete: true,
        });
      } else {
        const trimmed = remaining.trimStart();
        if (trimmed) {
          parts.push({
            type: 'text',
            content: trimmed,
          });
        }
      }
    }
  
    return parts;
  };