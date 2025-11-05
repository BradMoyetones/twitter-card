"use client"

import * as React from "react"
import type { Value } from "platejs"
import {
  BoldPlugin,
  ItalicPlugin,
  UnderlinePlugin,
  StrikethroughPlugin,
  CodePlugin,
  H1Plugin,
  H2Plugin,
  H3Plugin,
  H4Plugin,
  H5Plugin,
  H6Plugin,
  BlockquotePlugin,
  BulletedListPlugin,
  NumberedListPlugin,
} from "@platejs/basic-nodes/react"
import { Plate, usePlateEditor } from "platejs/react"
import { Editor, EditorContainer } from "@/components/ui/editor"
import { FixedToolbar } from "@/components/ui/fixed-toolbar"
import { EditorToolbar } from "./editor-toolbar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const STORAGE_KEY = "post-editor-content"

const initialValue: Value = [
  {
    type: "p",
    children: [{ text: "" }],
  },
]

export function PostEditor() {
    const [mounted, setMounted] = React.useState(false)
    const [activeTab, setActiveTab] = React.useState("editor")

    const editor = usePlateEditor({
        plugins: [
            BoldPlugin,
            ItalicPlugin,
            UnderlinePlugin,
            StrikethroughPlugin,
            CodePlugin,
            H1Plugin,
            H2Plugin,
            H3Plugin,
            H4Plugin,
            H5Plugin,
            H6Plugin,
            BlockquotePlugin,
            BulletedListPlugin,
            NumberedListPlugin,
        ],
        value: () => {
            if (typeof window === "undefined") return initialValue
            const saved = localStorage.getItem(STORAGE_KEY)
            return saved ? JSON.parse(saved) : initialValue
        },
    })

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    const handleClear = () => {
        editor.tf.setValue(initialValue)
        localStorage.removeItem(STORAGE_KEY)
    }

    const charCount = editor.children.map((node) => JSON.stringify(node).length).reduce((a, b) => a + b, 0)

    return (
        <div className="space-y-4">
            <Card className="border border-border bg-card p-6">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                        <TabsTrigger value="editor">Editor</TabsTrigger>
                        <TabsTrigger value="preview">Preview</TabsTrigger>
                    </TabsList>

                    <TabsContent value="editor" className="mt-0 space-y-4">
                        <Plate
                            editor={editor}
                            onChange={({ value }) => {
                                localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
                            }}
                        >
                            <FixedToolbar>
                                <EditorToolbar editor={editor} />
                            </FixedToolbar>
                            <EditorContainer>
                                <Editor placeholder="Escribe tu post aquí..." />
                            </EditorContainer>
                        </Plate>
                    </TabsContent>

                    <TabsContent value="preview" className="mt-0">
                        <div className="border border-border rounded-lg bg-background p-4 min-h-64">
                            <div className="prose prose-sm max-w-none dark:prose-invert">
                                {editor.children.length > 0 && editor.children[0].children && (
                                    <div>
                                        {editor.children.map((node, i) => (
                                            <div key={i} className="mb-2">
                                                {typeof node === "object" && "children" in node
                                                ? (node.children as any[]).map((child, j) => <span key={j}>{(child as any).text || ""}</span>)
                                                : ""}
                                            </div>
                                            ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="mt-6 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">{charCount} caracteres</p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleClear}
                            className="hover:bg-destructive/10 bg-transparent"
                        >
                            Limpiar
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    )
}
