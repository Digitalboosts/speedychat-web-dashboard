import { common, createLowlight } from 'lowlight';
import LinkExtension from '@tiptap/extension-link';
import ImageExtension from '@tiptap/extension-image';
import StarterKitExtension from '@tiptap/starter-kit';
import TextAlignExtension from '@tiptap/extension-text-align';
import PlaceholderExtension from '@tiptap/extension-placeholder';
import TextStyle from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import { useState, useEffect, forwardRef, useCallback } from 'react';
import CodeBlockLowlightExtension from '@tiptap/extension-code-block-lowlight';
import { useEditor, EditorContent, ReactNodeViewRenderer } from '@tiptap/react';
import { Controller } from 'react-hook-form';

import Stack from '@mui/material/Stack';
import Portal from '@mui/material/Portal';
import Backdrop from '@mui/material/Backdrop';
import FormHelperText from '@mui/material/FormHelperText';

import { Toolbar } from './toolbar';
import { StyledRoot } from './styles';
import { editorClasses } from './classes';
import { CodeHighlightBlock } from './components/code-highlight-block';

import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import { ChipDeleteIcon } from 'src/theme/core/components/chip';
import { Mark, mergeAttributes } from '@tiptap/core';
import { GrammarSuggestionTooltip } from '../grammarSuggestionTooltip/grammarSuggestionTooltip';
import { logger } from 'src/utils/logger';

const emails = ['username@gmail.com', 'user02@gmail.com'];

function SimpleDialog({ onClose, selectedValue, open }) {
  const handleClose = () => {
    onClose(selectedValue);
  };

  const handleListItemClick = (value) => {
    onClose(value);
  };

  return (
    <Dialog onClose={handleClose} open={open}>
      <DialogTitle>Magic Suggestions</DialogTitle>
      <List sx={{ pt: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ListItem disablePadding>
          <ListItemButton onClick={() => logger.log('Fix Grammar')}>
            <ListItemText primary="Fix Grammar" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => logger.log('Rewrite')}>
            <ListItemText primary="Rewrite" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton autoFocus onClick={() => handleListItemClick('addAccount')}>
            <ListItemAvatar>
              <Avatar>
                <ChipDeleteIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Delete" />
          </ListItemButton>
        </ListItem>
      </List>
    </Dialog>
  );
}

// Updated GrammarErrorMark to handle missing word cases
const GrammarErrorMark = Mark.create({
  name: 'grammarError',

  addAttributes() {
    return {
      title: {
        default: null,
      },
      'data-error-index': {
        default: null,
      },
      'data-sentence-index': {
        default: null,
      },
      'data-is-missing-word': {
        default: false,
      },
      'data-missing-word': {
        default: null,
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-grammar-error]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const isMissingWord = HTMLAttributes['data-is-missing-word'] === 'true';
    const missingWord = HTMLAttributes['data-missing-word'];
    
    return [
      'span',
      mergeAttributes(HTMLAttributes, {
        'data-grammar-error': 'true',
        style: isMissingWord 
          ? 'text-decoration: underline; text-decoration-color: orange; text-decoration-thickness: 2px; text-underline-offset: 3px; cursor: pointer; background-color: rgba(255, 152, 0, 0.1); padding: 1px 2px; border-radius: 2px;'
          : 'text-decoration: underline; text-decoration-color: red; text-decoration-thickness: 2px; text-underline-offset: 3px; cursor: pointer;',
        title: isMissingWord 
          ? `Missing word before this: "${missingWord}"`
          : HTMLAttributes.title,
      }),
      0,
    ];
  },
});

export const Editor = forwardRef(
  (
    {
      difficultyData,
      sx,
      error,
      onChange,
      slotProps,
      helperText,
      resetValue,
      editable = true,
      fullItem = false,
      value: content = '',
      placeholder = '',
      ...other
    },
    ref
  ) => {
    const [fullScreen, setFullScreen] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const [lastContent, setLastContent] = useState('');
    const [open, setOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(emails[1]);
    const [selectedGrammarError, setSelectedGrammarError] = useState(null);
    const [grammarAnchorEl, setGrammarAnchorEl] = useState(null);
    const [selectedSentenceIndex, setSelectedSentenceIndex] = useState(null);
    logger.log("other:", other);
    logger.log("grammarAnchorEl:", grammarAnchorEl);
    logger.log("selectedSentenceIndex:", selectedSentenceIndex);

    const handleClose = (value) => {
      setOpen(false);
      setSelectedValue(value);
    };

    const handleToggleFullScreen = useCallback(() => {
      setFullScreen((prev) => !prev);
    }, []);

    const lowlight = createLowlight(common);

    const editor = useEditor({
      content,
      editable,
      extensions: [
        StarterKitExtension.configure({
          codeBlock: false,
          code: { HTMLAttributes: { class: editorClasses.content.codeInline } },
          heading: { HTMLAttributes: { class: editorClasses.content.heading } },
          horizontalRule: { HTMLAttributes: { class: editorClasses.content.hr } },
          listItem: { HTMLAttributes: { class: editorClasses.content.listItem } },
          blockquote: { HTMLAttributes: { class: editorClasses.content.blockquote } },
          bulletList: { HTMLAttributes: { class: editorClasses.content.bulletList } },
          orderedList: { HTMLAttributes: { class: editorClasses.content.orderedList } },
        }),
        GrammarErrorMark,
        TextStyle.configure({ types: ['textStyle', 'paragraph'] }),
        Highlight.configure({ multicolor: true }),
        PlaceholderExtension.configure({
          placeholder,
          emptyEditorClass: editorClasses.content.placeholder,
        }),
        ImageExtension.configure({ HTMLAttributes: { class: editorClasses.content.image } }),
        TextAlignExtension.configure({ types: ['heading', 'paragraph'] }),
        LinkExtension.configure({
          autolink: true,
          openOnClick: false,
          HTMLAttributes: { class: editorClasses.content.link },
        }),
        CodeBlockLowlightExtension.extend({
          addNodeView() {
            return ReactNodeViewRenderer(CodeHighlightBlock);
          },
        }).configure({ lowlight, HTMLAttributes: { class: editorClasses.content.codeBlock } }),
      ],
      onUpdate({ editor: _editor }) {
        const html = _editor.getHTML();
        setLastContent(html);
        onChange?.(html);
      },
      onCreate({ editor: _editor }) {
        setIsInitialized(true);
      },
      ...other,
    });

    // Updated highlightGrammarErrors function with better validation
    const highlightGrammarErrors = useCallback(
      (grammarData) => {
        if (!editor || !editor.isEditable) return;

        // Don't interfere with user typing
        if (editor.isFocused) return;

        // Remove previous grammar error marks
        editor.commands.unsetMark('grammarError');

        if (!grammarData) return;
        logger.log("grammarData:", grammarData);
        
        // Get plain text from editor
        const textContent = editor.getText();

        grammarData.forEach((entry, entryIdx) => {
          logger.log("entryIdx:", entryIdx)
          const sentence = entry.original;
          
          const getAllIndices = (str, search) => {
            const indices = [];
            let startIndex = 0;
            while (startIndex < str.length) {
              const index = str.indexOf(search, startIndex);
              if (index === -1) break;
              indices.push(index);
              startIndex = index + 1;
            }
            return indices;
          };

          const sentenceIndices = getAllIndices(textContent, sentence);
          logger.log("sentenceIndices:", sentenceIndices);
          
          sentenceIndices.forEach((sentenceStart) => {
            entry.grammar_spelling_errors.forEach((error, errorIdx) => {
              const { misspelled_word_position, misspelled_word, suggested_correction } = error;
              
              // Handle missing word case (when misspelled_word is empty)
              if (!misspelled_word || misspelled_word.trim() === '') {
                // Find the next word after the missing position to highlight
                const remainingText = sentence.slice(misspelled_word_position);
                const nextWordMatch = remainingText.match(/^\s*(\S+)/);
                
                if (nextWordMatch) {
                  const leadingSpaces = remainingText.match(/^\s*/)[0];
                  const nextWord = nextWordMatch[1];
                  
                  // Find the position of the next word in the full text
                  const nextWordStartInSentence = misspelled_word_position + leadingSpaces.length;
                  const nextWordEndInSentence = nextWordStartInSentence + nextWord.length;
                  
                  const absStart = sentenceStart + nextWordStartInSentence;
                  const absEnd = sentenceStart + nextWordEndInSentence;
                  
                  // Verify the word exists at this position before highlighting
                  if (absStart < textContent.length && absEnd <= textContent.length) {
                    const actualWord = textContent.substr(absStart, nextWord.length);
                    if (actualWord === nextWord) {
                      editor
                        .chain()
                        .setTextSelection({ from: absStart + 1, to: absEnd + 1 })
                        .setMark('grammarError', {
                          title: `Missing word before "${nextWord}": ${suggested_correction}`,
                          'data-error-index': `${entryIdx}-${errorIdx}`,
                          'data-sentence-index': entryIdx,
                          'data-is-missing-word': 'true',
                          'data-missing-word': suggested_correction,
                        })
                        .run();
                    } else {
                      logger.log(`Skipping missing word highlight - word mismatch: expected "${nextWord}", got "${actualWord}"`);
                    }
                  }
                }
              } else {
                // Handle regular spelling/grammar errors (including multi-word)
                const misspelledText = misspelled_word.trim();
                
                // For multi-word errors, we need to find the exact span
                let absStart, absEnd;
                
                if (misspelledText.includes(' ')) {
                  // Multi-word error - find the exact match in the sentence
                  const errorStart = sentence.indexOf(misspelledText, misspelled_word_position);
                  if (errorStart !== -1) {
                    absStart = sentenceStart + errorStart;
                    absEnd = absStart + misspelledText.length;
                  } else {
                    // Fallback: use position-based approach
                    absStart = sentenceStart + misspelled_word_position;
                    absEnd = absStart + misspelledText.length;
                  }
                } else {
                  // Single word error - use original logic
                  absStart = sentenceStart + misspelled_word_position;
                  absEnd = absStart + misspelledText.length;
                }

                // Verify the text matches and position is valid before highlighting
                if (absStart >= 0 && absEnd <= textContent.length && absStart < absEnd) {
                  const actualText = textContent.substr(absStart, misspelledText.length);
                  if (actualText === misspelledText) {
                    editor
                      .chain()
                      .setTextSelection({ from: absStart + 1, to: absEnd + 1 })
                      .setMark('grammarError', {
                        title: `Suggestion: ${suggested_correction}`,
                        'data-error-index': `${entryIdx}-${errorIdx}`,
                        'data-sentence-index': entryIdx,
                        'data-is-missing-word': 'false',
                      })
                      .run();
                  } else {
                    logger.log(`Skipping highlight - text mismatch: expected "${misspelledText}", got "${actualText}"`);
                  }
                }
              }
            });
          });
        });

        // Remove selection after marking
        editor.commands.setTextSelection(1);
      },
      [editor]
    );

    // Only highlight grammar errors when data changes and editor is not focused
    useEffect(() => {
      if (editor && other.grammarData && !editor.isFocused) {
        const timeoutId = setTimeout(() => {
          highlightGrammarErrors(other.grammarData);
        }, 300);
        return () => clearTimeout(timeoutId);
      }
    }, [editor, other.grammarData, highlightGrammarErrors]);

    // Initialize content only once
    useEffect(() => {
      if (editor && isInitialized && content && content !== lastContent && !editor.isFocused && !resetValue) {
        const timeoutId = setTimeout(() => {
          if (editor.getHTML() !== content) {
            editor.commands.setContent(content);
          }
        }, 100);
        return () => clearTimeout(timeoutId);
      }
    }, [editor, content, isInitialized, lastContent, resetValue]);

    // Handle reset value
    useEffect(() => {
      if (resetValue && editor && !editor.isFocused) {
        editor.commands.clearContent();
        setLastContent('');
      }
    }, [resetValue, editor]);

    // Handle fullscreen
    useEffect(() => {
      document.body.style.overflow = fullScreen ? 'hidden' : '';
      return () => {
        document.body.style.overflow = '';
      };
    }, [fullScreen]);

    // Handle mouse events
    useEffect(() => {
      const handleMouseOver = (e) => {
        const target = e.target;

        if (target && target.tagName === 'MARK') {
          const color = target.style.backgroundColor;

          switch (color) {
            case 'rgb(255, 172, 130)':
              logger.log('Hovered RED highlight: Very Difficult to Read');
              setOpen(true);
              break;
            case 'rgb(255, 214, 102)':
              logger.log('Hovered YELLOW highlight: Difficult to Read');
              break;
            case 'rgb(119, 237, 139)':
              logger.log('Hovered GREEN highlight: Easy to Read');
              break;
            default:
              break;
          }
        }
      };

      const editorRoot = document.querySelector(`.${editorClasses.content.root}`);
      if (editorRoot) {
        editorRoot.addEventListener('mouseover', handleMouseOver);
      }

      return () => {
        if (editorRoot) {
          editorRoot.removeEventListener('mouseover', handleMouseOver);
        }
      };
    }, []);

    // Updated click handler to handle missing word cases
    useEffect(() => {
      const handleClick = (e) => {
        const grammarTarget = e.target.closest('[data-grammar-error="true"]');
        if (grammarTarget) {
          let errorIndex = grammarTarget.getAttribute('data-error-index');
          const isMissingWord = grammarTarget.getAttribute('data-is-missing-word') === 'true';
          const missingWord = grammarTarget.getAttribute('data-missing-word');
          
          logger.log('errorIndex:', errorIndex);
          logger.log('isMissingWord:', isMissingWord);
          logger.log('missingWord:', missingWord);
          
          let suggestion = '';
          let sentenceIndex = Number(grammarTarget.getAttribute('data-sentence-index'));

          // Get full sentence
          const sentenceText = other.grammarData?.[sentenceIndex]?.original || '';
          logger.log('Selected sentence text:', sentenceText);

          if (!errorIndex) {
            const word = grammarTarget.textContent;
            const found = (other.grammarData || [])
              .flatMap((entry, entryIdx) =>
                entry.grammar_spelling_errors.map((error, errorIdx) => ({
                  entryIdx,
                  errorIdx,
                  entry,
                  error,
                }))
              )
              .find(({ error }) => {
                if (isMissingWord) {
                  return error.suggested_correction === missingWord;
                }
                return error.misspelled_word === word;
              });

            if (found) {
              errorIndex = `${found.entryIdx}-${found.errorIdx}`;
              suggestion = found.error?.suggested_correction || '';
              sentenceIndex = found.entryIdx;
            }
          }

          if (errorIndex && !suggestion) {
            const [entryIdx, errorIdx] = errorIndex.split('-').map(Number);
            suggestion =
              other.grammarData?.[entryIdx]?.grammar_spelling_errors?.[errorIdx]?.suggested_correction || '';
            sentenceIndex = entryIdx;
          }

          const incorrect = isMissingWord ? '' : grammarTarget.textContent;

          setSelectedGrammarError({
            incorrect,
            suggestion,
            errorIndex,
            isMissingWord,
            nextWord: isMissingWord ? grammarTarget.textContent : null,
          });
          setSelectedSentenceIndex(sentenceIndex);
          setGrammarAnchorEl(grammarTarget);
          return;
        }

        const highlightTarget = e.target.closest('mark[data-type="highlight"]');
        if (highlightTarget) {
          setOpen(true);
          return;
        }

        setGrammarAnchorEl(null);
      };

      const editorRoot = document.querySelector(`.${editorClasses.content.root}`);
      if (editorRoot) {
        editorRoot.addEventListener('click', handleClick);
      }
      return () => {
        if (editorRoot) {
          editorRoot.removeEventListener('click', handleClick);
        }
      };
    }, [other.grammarData]);

    // Updated CSS styles to handle both cases
    useEffect(() => {
      const style = document.createElement('style');
      style.textContent = `
        .ProseMirror span[data-grammar-error="true"] {
          cursor: pointer !important;
        }
        
        .ProseMirror span[data-grammar-error="true"][data-is-missing-word="false"] {
          text-decoration: underline !important;
          text-decoration-color: red !important;
          text-decoration-thickness: 2px !important;
          text-underline-offset: 3px !important;
        }
        
        .ProseMirror span[data-grammar-error="true"][data-is-missing-word="true"] {
          text-decoration: underline !important;
          text-decoration-color: orange !important;
          text-decoration-thickness: 2px !important;
          text-underline-offset: 3px !important;
          background-color: rgba(255, 152, 0, 0.1) !important;
          padding: 1px 2px !important;
          border-radius: 2px !important;
        }
        
        .ProseMirror span[data-grammar-error="true"]:hover {
          text-decoration-thickness: 3px !important;
        }
        
        .ProseMirror span[data-grammar-error="true"][data-is-missing-word="false"]:hover {
          background-color: rgba(255, 0, 0, 0.1);
        }
        
        .ProseMirror span[data-grammar-error="true"][data-is-missing-word="true"]:hover {
          background-color: rgba(255, 152, 0, 0.2) !important;
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.head.removeChild(style);
      };
    }, []);

    return (
      <Portal disablePortal={!fullScreen}>
        {fullScreen && <Backdrop open sx={{ zIndex: (theme) => theme.zIndex.modal - 1 }} />}

        <Stack sx={{ ...(!editable && { cursor: 'not-allowed' }), ...slotProps?.wrap }}>
          <StyledRoot
            error={!!error}
            disabled={!editable}
            fullScreen={fullScreen}
            className={editorClasses.root}
            sx={sx}
          >
            <Toolbar
              editor={editor}
              fullItem={fullItem}
              fullScreen={fullScreen}
              onToggleFullScreen={handleToggleFullScreen}
            />

            <EditorContent
              ref={ref}
              spellCheck="false"
              autoComplete="off"
              autoCapitalize="off"
              editor={editor}
              className={editorClasses.content.root}
            />
          </StyledRoot>

          {helperText && (
            <FormHelperText error={!!error} sx={{ px: 2 }}>
              {helperText}
            </FormHelperText>
          )}
        </Stack>

        <SimpleDialog selectedValue={selectedValue} open={open} onClose={handleClose} />

        <GrammarSuggestionTooltip
          anchorEl={grammarAnchorEl}
          suggestion={
            selectedGrammarError?.isMissingWord ? (
              <span style={{ color: 'orange', fontWeight: 'bold' }}>
                Insert "{selectedGrammarError?.suggestion}" before "{selectedGrammarError?.nextWord}"
              </span>
            ) : selectedGrammarError?.suggestion === '' ? (
              <span
                style={{
                  color: 'red',
                  textDecoration: 'line-through',
                  textDecorationColor: 'red',
                  fontWeight: 'bold',
                }}
              >
                {selectedGrammarError?.incorrect}
              </span>
            ) : (
              selectedGrammarError?.suggestion
            )
          }
          label={selectedGrammarError?.isMissingWord ? "Missing word" : "Correct usage"}
          onApply={() => {
            if (!selectedGrammarError) return;
            const { incorrect, suggestion, errorIndex, isMissingWord, nextWord } = selectedGrammarError;

            if (!errorIndex) {
              logger.warn('No error index available for correction');
              return;
            }

            try {
              const { state } = editor;
              let { tr } = state;
              let found = false;

              // Find the exact position using the errorIndex
              state.doc.descendants((node, pos) => {
                if (found || !node.isText) return true;

                // Check all marks in this text node
                const nodeSize = node.nodeSize;
                for (let i = 0; i < nodeSize; i++) {
                  const resolvedPos = state.doc.resolve(pos + i);
                  const marks = resolvedPos.marks();

                  // Find grammar error mark with matching errorIndex
                  const grammarMark = marks.find(mark =>
                    mark.type.name === 'grammarError' &&
                    mark.attrs['data-error-index'] === errorIndex
                  );

                  if (grammarMark) {
                    if (isMissingWord) {
                      // For missing words, first remove the mark from the highlighted word
                      const textContent = node.textContent;
                      const currentPos = i;
                      
                      // Find the start and end of the highlighted word
                      let wordStart = currentPos;
                      let wordEnd = currentPos;
                      
                      while (wordStart > 0 && !/\s/.test(textContent[wordStart - 1])) {
                        wordStart--;
                      }
                      while (wordEnd < textContent.length && !/\s/.test(textContent[wordEnd])) {
                        wordEnd++;
                      }
                      
                      // Remove the grammar error mark from the highlighted word
                      const markStart = pos + wordStart;
                      const markEnd = pos + wordEnd;
                      
                      tr = tr.removeMark(markStart, markEnd, state.schema.marks.grammarError);
                      
                      // Insert the missing word at the beginning of the highlighted word
                      const insertPos = pos + wordStart;
                      const textToInsert = suggestion + ' ';
                      
                      tr = tr.insert(insertPos, state.schema.text(textToInsert));
                      logger.log(`Inserted missing word "${suggestion}" and removed mark from position ${markStart} to ${markEnd}`);
                    } else {
                      // Handle regular word replacement/deletion
                      const textContent = node.textContent;
                      const incorrectText = incorrect.trim();
                      const nodeText = textContent;
                      
                      let matchStart = -1;
                      let matchEnd = -1;
                      
                      // Method 1: Try exact match
                      const exactMatch = nodeText.indexOf(incorrectText);
                      if (exactMatch !== -1) {
                        matchStart = exactMatch;
                        matchEnd = exactMatch + incorrectText.length;
                      } else {
                        // Method 2: Try word boundary matching for multi-word errors
                        const words = incorrectText.split(/\s+/);
                        if (words.length > 1) {
                          const firstWord = words[0];
                          const lastWord = words[words.length - 1];
                          
                          let firstWordPos = -1;
                          let searchPos = 0;
                          while (searchPos < nodeText.length) {
                            const wordMatch = nodeText.indexOf(firstWord, searchPos);
                            if (wordMatch === -1) break;
                            
                            const beforeChar = wordMatch > 0 ? nodeText[wordMatch - 1] : ' ';
                            const afterChar = wordMatch + firstWord.length < nodeText.length ? 
                              nodeText[wordMatch + firstWord.length] : ' ';
                            
                            if (/\s/.test(beforeChar) && (/\s/.test(afterChar) || wordMatch + firstWord.length >= nodeText.length)) {
                              firstWordPos = wordMatch;
                              break;
                            }
                            searchPos = wordMatch + 1;
                          }
                          
                          if (firstWordPos !== -1) {
                            const remainingText = nodeText.slice(firstWordPos);
                            const lastWordInRemaining = remainingText.lastIndexOf(lastWord);
                            
                            if (lastWordInRemaining !== -1) {
                              matchStart = firstWordPos;
                              matchEnd = firstWordPos + lastWordInRemaining + lastWord.length;
                            }
                          }
                        } else {
                          // Single word - use original logic
                          let currentPos = i;
                          let wordStart = currentPos;
                          let wordEnd = currentPos;

                          while (wordStart > 0 && !/\s/.test(textContent[wordStart - 1])) {
                            wordStart--;
                          }
                          while (wordEnd < textContent.length && !/\s/.test(textContent[wordEnd])) {
                            wordEnd++;
                          }

                          const word = textContent.substring(wordStart, wordEnd);
                          if (word === incorrectText) {
                            matchStart = wordStart;
                            matchEnd = wordEnd;
                          }
                        }
                      }
                      
                      if (matchStart !== -1 && matchEnd !== -1) {
                        const from = pos + matchStart;
                        const to = pos + matchEnd;

                        logger.log(`Found error text "${incorrectText}" from position ${from} to ${to}`);

                        if (suggestion === '' || suggestion.trim() === '') {
                          // Delete the text and handle spacing
                          let deleteStart = from;
                          let deleteEnd = to;

                          const beforeChar = from > 0 ? state.doc.textBetween(from - 1, from) : '';
                          const afterChar = to < state.doc.content.size ? state.doc.textBetween(to, to + 1) : '';

                          if (afterChar === ' ') {
                            deleteEnd += 1;
                          } else if (beforeChar === ' ') {
                            deleteStart -= 1;
                          }

                          tr = tr.delete(deleteStart, deleteEnd);
                          logger.log(`Deleted text from ${deleteStart} to ${deleteEnd}`);
                        } else {
                          // Replace with suggestion
                          tr = tr.replaceWith(from, to, state.schema.text(suggestion));
                          logger.log(`Replaced "${incorrectText}" with "${suggestion}"`);
                        }
                      } else {
                        logger.warn(`Could not find error text "${incorrectText}" in node text "${textContent}"`);
                      }
                    }

                    found = true;
                    return false;
                  }
                }
                return true;
              });

              if (found) {
                editor.view.dispatch(tr);
                logger.log('Grammar correction applied successfully');
                
                // Clear all grammar marks immediately to prevent stale highlighting
                setTimeout(() => {
                  editor.commands.unsetMark('grammarError');
                  logger.log('Cleared all grammar marks after correction');
                }, 50);
                
                // Don't re-run highlighting automatically - let it be triggered by new grammar data
                // The parent component should update the grammar data after correction
                
              } else {
                logger.warn('Could not find the specific error to replace');
              }

            } catch (error) {
              logger.error('Error applying grammar correction:', error);
            }

            // Close the tooltip
            setGrammarAnchorEl(null);
            setSelectedGrammarError(null);
          }}
          onDismiss={() => {
            setGrammarAnchorEl(null);
            setSelectedGrammarError(null);
          }}
        />
      </Portal>
    );
  }
);