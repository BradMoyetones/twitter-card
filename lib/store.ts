import { create } from "zustand"
import type { Descendant } from "slate"

interface PostStore {
    content: Descendant[] | null
    setContent: (content: Descendant[]) => void
    initializeFromLocalStorage: () => void
    clearContent: () => void
}

const DEFAULT_CONTENT: Descendant[] = [
    {
        type: "paragraph",
        children: [{ text: "" }],
    },
]

export const useEditorStore = create<PostStore>((set) => ({
    content: null,

    setContent: (content) => {
        set({ content })
            if (typeof window !== "undefined") {
            localStorage.setItem("post-editor-content", JSON.stringify(content))
        }
    },

    initializeFromLocalStorage: () => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("post-editor-content")
            if (saved) {
                try {
                    set({ content: JSON.parse(saved) })
                } catch (e) {
                console.error("Error loading from localStorage:", e)
                    set({ content: DEFAULT_CONTENT })
                }
            } else {
                set({ content: DEFAULT_CONTENT })
            }
        }
    },

    clearContent: () => {
        set({ content: DEFAULT_CONTENT })
        if (typeof window !== "undefined") {
            localStorage.removeItem("post-editor-content")
        }
    },
}))
