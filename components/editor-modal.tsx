"use client"
import { motion } from "motion/react";
import { useEffect } from "react";
import PlateEditor from "./plate-editor";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Post } from "@/lib/store";

interface AnimatedModalProps {
    post: Post
    onClose: () => void
}

export default function EditorModal({ post, onClose }: AnimatedModalProps) {
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose()
            }
        }
        window.addEventListener("keydown", handleEscape)
        return () => window.removeEventListener("keydown", handleEscape)
    }, [onClose])

    return (
        <>
            {/* Backdrop */}
            <motion.div
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
            />
            {/* Modal Container */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    layoutId={`card-${post.id}`}
                    className={`relative w-full max-w-2xl max-h-[calc(100vh-100px)] no-scrollbar overflow-y-auto overflow-x-hidden rounded-3xl border bg-background shadow-2xl`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        duration: 0.3,
                    }}
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* Content */}
                    <div className="relative z-10 space-y-8">

                        <PlateEditor 
                            post={post}
                        />

                        {/* Footer Actions */}
                        <motion.div
                            className="flex gap-4 p-4 sticky bottom-0 bg-background/50 backdrop-blur-2xl z-20"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <motion.button
                                className={cn(buttonVariants({size: "lg"}), `flex-1 hover:shadow-lg hover:shadow-primary`)}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Guardar
                            </motion.button>

                            <motion.button
                                onClick={onClose}
                                className={cn(buttonVariants({variant: "outline", size: "lg"}), "flex-1")}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Cerrar
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Decorative elements */}
                    <motion.div
                        className="absolute -right-40 -top-40 h-80 w-80 rounded-full blur-3xl opacity-20"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.3, 0.2],
                        }}
                        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                        style={{
                            background: `linear-gradient(135deg, var(--primary), transparent)`,
                        }}
                    />
                </motion.div>
            </div>
        </>
    )
}
