/* eslint-disable @next/next/no-img-element */
"use client"

import { type Value } from "platejs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent } from "./ui/card";
import { BaseEditorKit } from "./editor/editor-base-kit";
import { PlateView, usePlateViewEditor } from "platejs/react";
import { motion } from "motion/react"

type User = {
    name?: string;
    lastName?: string;
    username?: string;
    isVerified?: boolean;
    image?: string;
}

type Actions = {
    onCLickCard: () => void
}

type Props = {
    data?: {
        user?: User,
        content?: Value
    },
    actions?: Actions
}

// Si esto fuera un componente funcional de React
const TwitterCard = (props: Props) => {
    const {data, actions} = props
    const user = data?.user

    const callback = user?.name?.slice(0, 2)

    const editor = usePlateViewEditor({
        plugins: BaseEditorKit,
        value: data?.content,
    });

    return (
        <motion.div
            layoutId={`card-${user?.username}`}
            onClick={actions?.onCLickCard}
            className="cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
        >
            <Card
                className="bg-background max-w-xl w-full rounded-none shadow-sm"
            >
                <CardContent className="flex space-x-3">
                    {/* Avatar Column */}
                    <div className="shrink-0">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={user?.image || "/shadcn.png"} className="object-cover object-center" />
                            <AvatarFallback>{callback ? callback : "CN"}</AvatarFallback>
                        </Avatar>
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 min-w-0">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-1">
                            <div className="flex flex-col items-baseline text-sm min-w-0 mb-4">
                                <div className="flex items-center gap-1">
                                    <span className="font-bold truncate hover:underline cursor-pointer">
                                        {user?.name || "Full"}{" "}{user?.lastName || "Name"}
                                    </span>
                                    {user?.isVerified && (
                                        <img src="/verified_badge.png" alt="" className="size-4" />
                                    )}
                                </div>
                                <span className="text-muted-foreground truncate">
                                    @{user?.username || "username"}
                                </span>
                            </div>
                        </div>

                        {/* Tweet Content */}
                        {data?.content ? (
                            <div className="prose">
                                <PlateView editor={editor} />
                            </div>
                        ) : (
                            <p className="text-sm sm:text-base leading-normal mb-2">
                                Just launched a new project using Tailwind CSS! 🎉 So much faster to build UIs this way. Check it out! <a
                                href="#" className="text-blue-500 hover:underline">#webdev</a> <a href="#"
                                className="text-blue-500 hover:underline">#tailwindcss</a> <a href="#"
                                className="text-blue-500 hover:underline">@tailwindcss</a>
                                <PlateView editor={editor} />
                            </p>
                        )}
                        

                        {/* Media (Optional) */}
                        <div className="mt-3 rounded-xl border tweet-border overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
                                alt="Tweet media content"
                                className="w-full object-cover aspect-video"
                            />
                        </div>

                        {/* Action Bar */}
                        <div className="flex justify-between items-center mt-4 text-gray-500 dark:text-gray-400 text-xs sm:text-sm -ml-2">
                            <button aria-label="Reply" className="flex items-center space-x-1 group hover:text-blue-500 dark:hover:text-blue-400 p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 dark:hover:bg-opacity-50">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14l-3-3m3 3l-3 3"></path>
                                </svg>
                                <span>15</span>
                            </button>
                            <button aria-label="Retweet" className="flex items-center space-x-1 group hover:text-green-500 dark:hover:text-green-400 p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900 dark:hover:bg-opacity-50">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m-15.357-2A8.001 8.001 0 0019.418 15m0 0H15"></path>
                                </svg>
                                <span>88</span>
                            </button>
                            <button aria-label="Like" className="flex items-center space-x-1 group hover:text-red-500 dark:hover:text-red-400 p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900 dark:hover:bg-opacity-50">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                                <span>312</span>
                            </button>
                            <button aria-label="View tweet analytics" className="flex items-center space-x-1 group hover:text-blue-500 dark:hover:text-blue-400 p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 dark:hover:bg-opacity-50">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                </svg>
                                <span>21.5K</span>
                            </button>
                            <button aria-label="Share or Bookmark" className="flex items-center space-x-1 group hover:text-blue-500 dark:hover:text-blue-400 p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 dark:hover:bg-opacity-50">
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default TwitterCard; // Si estuvieras usando módulos