'use client';
import {LexicalComposer} from '@lexical/react/LexicalComposer';
import {PlainTextPlugin} from '@lexical/react/LexicalPlainTextPlugin';
import {ContentEditable} from '@lexical/react/LexicalContentEditable';
import {HistoryPlugin} from '@lexical/react/LexicalHistoryPlugin';
import {OnChangePlugin} from '@lexical/react/LexicalOnChangePlugin';


export function ToolbarPlugin() {
  const [editor] = useLexicalEditorContext();

  const toggleLink = () => {
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        const isLink = selection.getNodes().some((node) => $isLinkNode(node));
        if (isLink) {
          editor.dispatchCommand(TOGGLE_LINK_COMMAND, null); // Remove link
        } else {
          const url = prompt("Enter URL");
          if (url) {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
          }
        }
      }
    });
  };

  return (
    <div className="toolbar" style={{marginBottom: "10px"}}>
      <button onClick={() => editor.dispatchCommand(TOGGLE_BOLD_COMMAND, undefined)}>Bold</button>
      <button onClick={() => editor.dispatchCommand(TOGGLE_ITALIC_COMMAND, undefined)}>Italic</button>
      <button onClick={toggleLink}>Link</button>
    </div>
  );
}