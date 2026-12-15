"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Bold from "@tiptap/extension-bold";
import Italic from "@tiptap/extension-italic";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import Heading from "@tiptap/extension-heading";
import Blockquote from "@tiptap/extension-blockquote";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { useEffect } from "react";
import TextAlign from "@tiptap/extension-text-align";

export default function Editor({ value, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Bold,
      Italic,
      Underline,
      Link,
      Heading.configure({ levels: [2, 3, 4] }),
      Blockquote,
      BulletList,
      OrderedList,
      ListItem,
      Table.configure({ resizable: true }),
      TableRow,
      TableCell,
      TableHeader,
      TextAlign.configure({
        types: ["heading", "paragraph"], // Allows alignment for headings and paragraphs
      })
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value]);

  if (!editor) return null;

  return (
    <div className="editor-wrapper">
      <div className="editor-toolbar">
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={editor.isActive('heading', { level: 2 }) ? 'active' : ''}>H2</button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={editor.isActive('heading', { level: 3 }) ? 'active' : ''}>H3</button>
        <button onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} className={editor.isActive('heading', { level: 4 }) ? 'active' : ''}>H4</button>

        <button onClick={() => editor.chain().focus().setTextAlign("left").run()} className={editor.isActive({ textAlign: "left" }) ? "active" : ""}>⬅ Left</button>
<button onClick={() => editor.chain().focus().setTextAlign("center").run()} className={editor.isActive({ textAlign: "center" }) ? "active" : ""}>⬍ Center</button>
<button onClick={() => editor.chain().focus().setTextAlign("right").run()} className={editor.isActive({ textAlign: "right" }) ? "active" : ""}>➡ Right</button>

        <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive("bold") ? "active" : ""}>B</button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive("italic") ? "active" : ""}>I</button>
        <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={editor.isActive("underline") ? "active" : ""}>U</button>

        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={editor.isActive("bulletList") ? "active" : ""}>• List</button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={editor.isActive("orderedList") ? "active" : ""}>1. List</button>

        <button
          onClick={() => {
            const url = prompt("Enter URL");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
          className={editor.isActive("link") ? "active" : ""}
        >
          🔗 Link
        </button>
        <button onClick={() => editor.chain().focus().unsetLink().run()}>🚫 Unlink</button>

        <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={editor.isActive("blockquote") ? "active" : ""}>❝ Quote</button>
 
      </div>

      <div className="editor-content">
        <EditorContent editor={editor} />
      </div>

      {/* Styles */}
      <style jsx>{`
        .editor-wrapper {
          border: 1px solid #ccc;
          border-radius: 6px;
          background: #fff;
        }

        .editor-toolbar {
          border-bottom: 1px solid #ccc;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 8px;
          background: #f9f9f9;
          border-top-left-radius: 6px;
          border-top-right-radius: 6px;
        }

        .editor-toolbar button {
          padding: 6px 10px;
          font-size: 14px;
          background: none;
          border: 1px solid transparent;
          border-radius: 4px;
          cursor: pointer;
          transition: 0.2s;
        }

        .editor-toolbar button:hover {
          background-color: #eee;
        }

        .editor-toolbar button.active {
          background-color: #007bff;
          color: white;
          border-color: #007bff;
        }

        .editor-content {
          padding: 12px;
          min-height: 200px;
        }
      `}</style>
    </div>
  );
}