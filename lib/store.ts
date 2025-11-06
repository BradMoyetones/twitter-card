import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Value } from "platejs";

const MOCKUSER: User = {
    name: "Brad",
    lastName: "Moyetones",
    isVerified: true,
    username: "itsbrad"
}

const MOCKDATA: Value = [
    {
        "children": [
            {
                "text": "Hola, ¿como estas?... Espero este contenido te guste"
            }
        ],
        "type": "p",
        "id": "FHMpJ2GTT-"
    },
    {
        "children": [
            {
                "text": ""
            }
        ],
        "type": "img",
        "url": "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        "id": "7gbZl60Gnx"
    }
]

const initialValue: Post[] = [
    {
        id: crypto.randomUUID(),
        user: MOCKUSER,
        value: MOCKDATA
    }
]

export type User = {
    name?: string;
    lastName?: string;
    username?: string;
    isVerified?: boolean;
    image?: string;
};

export type Post = {
    id: string;
    value: Value;
    user: User;
};

interface EditorState {
    posts: Post[];
    user: User | null;

    addPost: (value: Value, user?: User) => Post;
    updatePost: (id: string, newValue: Value) => void;
    deletePost: (id: string) => void;

    setUser: (user: User | null) => void;
    reset: () => void;
}

export const useEditorStore = create<EditorState>()(
    persist(
        (set, get) => ({
            posts: initialValue, //  <-- mock inicial aquí
            user: null,

            addPost: (value, user) => {
                const newPost: Post = {
                    id: crypto.randomUUID(),
                    value,
                    user: user ?? get().user ?? {},
                };

                set({ posts: [...get().posts, newPost] });
                return newPost
            },

            updatePost: (id, newValue) => {
                set({
                    posts: get().posts.map((post) =>
                        post.id === id ? { ...post, value: newValue } : post
                    ),
                });
            },

            deletePost: (id) => {
                set({
                    posts: get().posts.filter((post) => post.id !== id),
                });
            },

            setUser: (newUser) => set({ user: newUser }),

            reset: () => set({ posts: initialValue, user: null }), // <-- mantiene el mock al hacer reset
        }),
        {
            name: "editor-post",
            storage: createJSONStorage(() => localStorage),
        }
    )
);

