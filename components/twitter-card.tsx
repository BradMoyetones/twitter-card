/* eslint-disable @next/next/no-img-element */
"use client"

import { PlateView, usePlateViewEditor } from "platejs/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card, CardContent } from "./ui/card";
import { motion } from "motion/react"
import { BaseEditorKitStatic } from "./editor/editor-base-kit-static";
import { Post } from "@/lib/store";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "./ui/button";
import { Edit, EllipsisVertical, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import NumberFlow, { continuous } from '@number-flow/react'
import { memo, useState } from "react";

type Props = {
    post?: Post;
    actions?: {
        onDelete?: () => void;
        onEdit?: () => void;
    };
    variant?: "flex" | "block";
};

const TwitterCard = memo(function TwitterCard({ post, actions, variant = "flex" }: Props) {
    const editor = usePlateViewEditor({
        plugins: BaseEditorKitStatic,
        value: post?.value,
    }, [post]);

    const user = post?.user;
    const initials = user?.name?.slice(0, 2) ?? "CN";

    const isFlex = variant === "flex"; // ✅ más legible

    return (
        <motion.div
            layoutId={`card-${post?.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="w-full"
        >
            <Card className="bg-background max-w-2xl w-full rounded-none shadow-sm">
                <CardContent className={cn(isFlex ? "flex" : "block", "space-x-3")}>

                    {/* ✅ Avatar */}
                    <div className={cn(isFlex ? "block" : "flex items-start space-x-3", "shrink-0")}>
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={user?.image || "/shadcn.png"} className="object-cover" />
                            <AvatarFallback>{initials}</AvatarFallback>
                        </Avatar>

                        {/* ✅ Header dentro del avatar en modo 'block' */}
                        {!isFlex && (
                            <UserHeader user={user} />
                        )}
                    </div>

                    {/* Content column */}
                    <div className="flex-1 min-w-0">
                        {/* Header en modo 'flex' */}
                        {isFlex && (
                            <div className="flex justify-between items-center mb-1 group">
                                <UserHeader user={user} />

                                {actions && (
                                    <CardActions
                                        onEdit={actions.onEdit}
                                        onDelete={actions.onDelete}
                                    />
                                )}
                            </div>
                        )}

                        {/* Tweet / Post content */}
                        <PlateView editor={editor} />

                        {/* Action Bar */}
                        <EngagementBar />
                    </div>

                </CardContent>
            </Card>
        </motion.div>
    );
});

export default TwitterCard

const UserHeader = memo(function UserHeader({ user }: { user?: Post["user"] }) {
    return (
        <div className="flex flex-col text-sm min-w-0 mb-4">
            <div className="flex items-center gap-1">
                <span className="font-bold truncate hover:underline cursor-pointer">
                    {user?.name ?? "Full"} {user?.lastName ?? "Name"}
                </span>
                {user?.isVerified && (
                    <img src="/verified_badge.png" alt="" className="size-4" />
                )}
            </div>
            <span className="text-muted-foreground truncate">
                @{user?.username ?? "username"}
            </span>
        </div>
    );
});


const CardActions = memo(function CardActions({ onEdit, onDelete }: {
    onEdit?: () => void;
    onDelete?: () => void;
}) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <Button className="group-hover:flex hidden" size="icon-sm" variant="ghost">
                    <EllipsisVertical />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onEdit}>
                    <Edit /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onClick={onDelete}>
                    <Trash2 /> Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
});

export function EngagementBar() {
    const [replyCount, setReplyCount] = useState(1500000);
    const [retweetCount, setRetweetCount] = useState(88);
    const [likeCount, setLikeCount] = useState(312);

    function randomNumber() {
        // genera un número random entre 1,000 y 5,000,000
        return Math.floor(Math.random() * (5_000_000 - 1_000) + 1_000);
    }

    return (
        <div className="flex justify-between items-center mt-4 text-muted-foreground text-xs sm:text-sm -ml-2">

            {/* Reply */}
            <button
                aria-label="Reply"
                onClick={() => setReplyCount(randomNumber())}
                className="flex items-center space-x-1 group hover:text-primary p-2 rounded-full hover:bg-accent transition-colors"
            >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14l-3-3m3 3l-3 3"
                    />
                </svg>
                <span>
                    <NumberFlow
                        plugins={[continuous]}
                        format={{ notation: "compact" }}
                        value={replyCount}
                    />
                </span>
            </button>

            {/* Retweet */}
            <button
                aria-label="Retweet"
                onClick={() => setRetweetCount(randomNumber())}
                className="flex items-center space-x-1 group hover:text-success p-2 rounded-full hover:bg-success-accent transition-colors"
            >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m-15.357-2A8.001 8.001 0 0019.418 15m0 0H15"
                    />
                </svg>
                <span>
                    <NumberFlow
                        plugins={[continuous]}
                        format={{ notation: "compact" }}
                        value={retweetCount}
                    />
                </span>
            </button>

            {/* Like */}
            <button
                aria-label="Like"
                onClick={() => setLikeCount(randomNumber())}
                className="flex items-center space-x-1 group hover:text-danger p-2 rounded-full hover:bg-danger-accent transition-colors"
            >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                </svg>
                <span>
                    <NumberFlow
                        plugins={[continuous]}
                        format={{ notation: "compact" }}
                        value={likeCount}
                    />
                </span>
            </button>

            {/* Analytics (solo visual, sin counter) */}
            <button aria-label="View tweet analytics" className="flex items-center space-x-1 group hover:text-primary p-2 rounded-full hover:bg-accent">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                </svg>
                <span>21.5K</span>
            </button>

        </div>
    );
}