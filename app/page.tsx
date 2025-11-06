'use client'
import EditorModal from "@/components/editor-modal";
import TwitterCard from "@/components/twitter-card";
import { Post, useEditorStore } from "@/lib/store";
import { useEffect, useState } from "react";
import {Spinner} from "@heroui/spinner";
import { AnimatePresence } from "motion/react";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { AlignCenterVertical, AlignStartVertical, Pen } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function Home() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const { posts, deletePost, addPost, user } = useEditorStore()
  const [hydrated, setHydrated] = useState(false);
  const [variant, setVariant] = useState<"flex" | "block">("flex");

  useEffect(() => {
    const unsub = useEditorStore.persist?.onFinishHydration(() => {
      setHydrated(true);
    });

    if (useEditorStore.persist?.hasHydrated?.()) {
      queueMicrotask(() => setHydrated(true));
    }

    return () => unsub?.();
  }, []);

  const iconVariant = {
    flex: <AlignStartVertical />,
    block: <AlignCenterVertical />,
  }

  if (!hydrated) {
    return (
      <div className="max-w-2xl mx-auto flex items-center justify-center min-h-screen">
        <Spinner color="primary" size="sm" />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto border-x">

      <header className="sticky top-0 flex items-center justify-between p-4 border-b gap-2">
        <h1 className="text-2xl md:text-4xl font-extrabold">Feed</h1>
        <div className="flex items-center gap-2">

          <Tooltip>
            <TooltipTrigger>
              <Button
                onClick={() => {
                  const newPost = addPost([], user ?? {})
                  setTimeout(() => {
                    setSelectedPost(newPost)
                  }, 400)
                }}
                size={"icon"}
                variant={"outline"}
              >
                <Pen />
                <span className="sr-only">Create</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Create</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger>
              <Button
                onClick={() => setVariant((value) => value === "flex" ? "block" : "flex")}
                size={"icon"}
                variant={"outline"}
              >
                {iconVariant[variant]}
                <span className="sr-only">Variant</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Variant</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger>
              <ModeToggle  />
            </TooltipTrigger>
            <TooltipContent>
              <p>Mode</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </header>
      
      <div className="flex flex-col items-center justify-center min-h-screen">
        {posts.map((post) => (
          <TwitterCard 
            key={post.id}
            post={post} 
            actions={
              {
                onDelete: () => deletePost(post.id),
                onEdit: () => setSelectedPost(post)
              }
            }
            variant={variant}
          />
        ))}
        <AnimatePresence>
          {selectedPost && <EditorModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
