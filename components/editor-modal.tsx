"use client"
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { X } from "lucide-react";
import { Plate, usePlateEditor } from "platejs/react";
import { Editor, EditorContainer } from "./ui/editor";
import { BaseAIPlugin } from "@platejs/ai";
import { BaseEditorKit } from "./editor/editor-base-kit";
import { PlateEditor } from "./editor/others/plate-editor";

interface AnimatedModalProps {
    cardId: string
    onClose: () => void
}

export default function EditorModal({ cardId, onClose }: AnimatedModalProps) {
    const editor = usePlateEditor({
        plugins: [...BaseEditorKit]
    });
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
        <AnimatePresence>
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
                    layoutId={`card-${cardId}`}
                    className={`relative w-full max-w-2xl max-h-[calc(100vh-100px)] overflow-y-auto overflow-x-hidden rounded-3xl border bg-background shadow-2xl`}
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
                    {/* Background gradient effect */}
                    <div className={`absolute inset-0`} />

                    {/* Close button */}
                    <motion.button
                        onClick={onClose}
                        className="absolute right-6 top-6 z-20 rounded-lg bg-accent p-2 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <X size={20} />
                    </motion.button>

                    {/* Content */}
                    <div className="relative z-10 space-y-8 p-12 pb-0">
                      

                        <PlateEditor />

                        {/* Footer Actions */}
                        <motion.div
                            className="flex gap-4 p-4 sticky bottom-0 bg-background/50 backdrop-blur-2xl z-20"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <motion.button
                                className={`flex-1 rounded-xl px-6 py-3 font-semibold bg-primary transition-all hover:shadow-lg hover:shadow-cyan-500/50`}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Explorar
                            </motion.button>

                            <motion.button
                                onClick={onClose}
                                className="flex-1 rounded-xl border border-slate-600 bg-slate-700/30 px-6 py-3 font-semibold text-slate-200 transition-all hover:border-slate-500 hover:bg-slate-700/50"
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
        </AnimatePresence>
    )
}
