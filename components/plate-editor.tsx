'use client'
import { Plate, usePlateEditor } from "platejs/react";
import { Editor, EditorContainer } from "./ui/editor";
import { BaseEditorKit } from "./editor/editor-base-kit";
import { FixedToolbar } from "./ui/fixed-toolbar";
import { FixedToolbarButtons } from "./ui/fixed-toolbar-buttons";
import { Post, useEditorStore } from "@/lib/store";
import { Value } from "platejs";
import { useEffect, useRef } from "react";

type Props = {
    post: Post;
};

export default function PlateEditor({ post }: Props) {
    const { updatePost } = useEditorStore();

    const debounceRef = useRef<NodeJS.Timeout | null>(null);
    const latestValueRef = useRef<Value>(post.value);

    const editor = usePlateEditor({
        plugins: [...BaseEditorKit],
        value: post.value ?? undefined, // inicializa el contenido
    });

    const debouncedSave = (value: Value) => {
        latestValueRef.current = value;

        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(() => {
            updatePost(post.id, latestValueRef.current);
        }, 300);
    };

    return (
        <Plate
            editor={editor}
            onChange={({ value }) => {
                debouncedSave(value);
            }}
        >
            <FixedToolbar className="bg-background/50 backdrop-blur-lg">
                <FixedToolbarButtons />
            </FixedToolbar>

            <EditorContainer>
                <Editor placeholder="Type your amazing content here..." />
            </EditorContainer>
        </Plate>
    );
}
