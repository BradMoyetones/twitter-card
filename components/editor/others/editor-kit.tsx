'use client';

import { type Value, TrailingBlockPlugin } from 'platejs';
import { type TPlateEditor, useEditorRef } from 'platejs/react';

import { AIKit } from '@/components/editor/others/ai-kit';
import { AlignKit } from '@/components/editor/others/align-kit';
import { AutoformatKit } from '@/components/editor/others/autoformat-kit';
import { BasicBlocksKit } from '@/components/editor/others/basic-blocks-kit';
import { BasicMarksKit } from '@/components/editor/others/basic-marks-kit';
import { BlockMenuKit } from '@/components/editor/others/block-menu-kit';
import { BlockPlaceholderKit } from '@/components/editor/others/block-placeholder-kit';
import { CalloutKit } from '@/components/editor/others/callout-kit';
import { CodeBlockKit } from '@/components/editor/others/code-block-kit';
import { ColumnKit } from '@/components/editor/others/column-kit';
import { CommentKit } from '@/components/editor/others/comment-kit';
import { CopilotKit } from '@/components/editor/others/copilot-kit';
import { CursorOverlayKit } from '@/components/editor/others/cursor-overlay-kit';
import { DateKit } from '@/components/editor/others/date-kit';
import { DiscussionKit } from '@/components/editor/others/discussion-kit';
import { DndKit } from '@/components/dnd-kit';
import { DocxKit } from '@/components/editor/others/docx-kit';
import { EmojiKit } from '@/components/editor/others/emoji-kit';
import { ExitBreakKit } from '@/components/editor/others/exit-break-kit';
import { FixedToolbarKit } from '@/components/editor/others/fixed-toolbar-kit';
import { FloatingToolbarKit } from '@/components/editor/others/floating-toolbar-kit';
import { FontKit } from '@/components/editor/others/font-kit';
import { LineHeightKit } from '@/components/editor/others/line-height-kit';
import { LinkKit } from '@/components/editor/others/link-kit';
import { ListKit } from '@/components/editor/others/list-kit';
import { MarkdownKit } from '@/components/editor/plugins/markdown-kit';
import { MathKit } from '@/components/editor/others/math-kit';
import { MediaKit } from '@/components/editor/others/media-kit';
import { MentionKit } from '@/components/editor/others/mention-kit';
import { SlashKit } from '@/components/editor/others/slash-kit';
import { SuggestionKit } from '@/components/editor/others/suggestion-kit';
import { TableKit } from '@/components/editor/others/table-kit';
import { TocKit } from '@/components/editor/others/toc-kit';
import { ToggleKit } from '@/components/editor/others/toggle-kit';

export const EditorKit = [
  ...CopilotKit,
  ...AIKit,

  // Elements
  ...BasicBlocksKit,
  ...CodeBlockKit,
  ...TableKit,
  ...ToggleKit,
  ...TocKit,
  ...MediaKit,
  ...CalloutKit,
  ...ColumnKit,
  ...MathKit,
  ...DateKit,
  ...LinkKit,
  ...MentionKit,

  // Marks
  ...BasicMarksKit,
  ...FontKit,

  // Block Style
  ...ListKit,
  ...AlignKit,
  ...LineHeightKit,

  // Collaboration
  ...DiscussionKit,
  ...CommentKit,
  ...SuggestionKit,

  // Editing
  ...SlashKit,
  ...AutoformatKit,
  ...CursorOverlayKit,
  ...BlockMenuKit,
  ...DndKit,
  ...EmojiKit,
  ...ExitBreakKit,
  TrailingBlockPlugin,

  // Parsers
  ...DocxKit,
  ...MarkdownKit,

  // UI
  ...BlockPlaceholderKit,
  ...FixedToolbarKit,
  ...FloatingToolbarKit,
];

export type MyEditor = TPlateEditor<Value, (typeof EditorKit)[number]>;

export const useEditor = () => useEditorRef<MyEditor>();
