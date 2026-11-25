import { useRef, useEffect, useCallback } from 'react';

/**
 * Reusable hook to add placeholder behavior to a contentEditable element.
 * Adds/removes the 'is-empty' class so CSS can show a placeholder via ::before.
 *
 * @param {Object} options
 * @param {string} options.placeholder - Placeholder text to show when empty.
 * @param {string} [options.initialValue] - Initial text content.
 * @param {string} [options.className] - Additional class names.
 */
export function useContentEditablePlaceholder({
  placeholder,
  initialValue = '',
  className = '',
  singleLine = false,
}) {
  const ref = useRef(null);

  const applyState = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    // Normalize content (remove zero-width + non-breaking spaces)
    let text = el.textContent
      .replace(/\u200B/g, '')
      .replace(/\u00A0/g, ' ')
      .trim();
    // Browsers sometimes leave a lone <br> after clearing
    if (el.innerHTML === '<br>' || /^<br\s*\/?>(?:<br\s*\/?>)?$/.test(el.innerHTML.trim())) {
      el.innerHTML = '';
      text = '';
    }
    if (text === '') {
      el.classList.add('is-empty');
      // Ensure no residual nodes so :empty works if CSS depends on it
      if (el.innerHTML !== '') el.innerHTML = '';
    } else {
      el.classList.remove('is-empty');
    }
  }, []);

  // Initialize & react to initialValue changes
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (initialValue) {
      if (el.textContent !== initialValue) {
        el.textContent = initialValue;
      }
    } else if (el.textContent && el.textContent.trim() !== '') {
      // keep existing user input
    } else {
      el.textContent = '';
    }
    applyState();
  }, [initialValue, applyState]);

  const onInput = useCallback(() => {
    applyState();
  }, [applyState]);

  const onKeyDown = useCallback(
    (e) => {
      if (singleLine && e.key === 'Enter') {
        e.preventDefault();
      }
    },
    [singleLine]
  );

  // Props to spread on the element
  const editableProps = {
    ref,
    onInput,
    onKeyDown,
    'data-placeholder': placeholder,
    className: `placeholderable ${className}`.trim(),
    suppressContentEditableWarning: true,
    contentEditable: true,
  };

  return { ref, onInput, editableProps };
}

export default useContentEditablePlaceholder;
