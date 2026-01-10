import React from "react";
import { cn } from "~/lib/utils";

interface AsciiFrameProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
    titleClassName?: string;
    borderColor?: string;
    showHandle?: boolean;
}

export default function AsciiFrame({
    children,
    title,
    className,
    titleClassName,
    borderColor = "border-foreground",
    showHandle = false,
}: AsciiFrameProps) {
    return (
        <div className={cn("relative group", className)}>
            {/* Top Border */}
            <div className="flex items-center w-full overflow-hidden select-none pointer-events-none mb-[-1px]">
                <span className={cn("font-mono text-[10px]", borderColor.replace("border-", "text-"))}>╔</span>
                {title ? (
                    <>
                        <span className={cn("font-mono text-[10px] mx-1", borderColor.replace("border-", "text-"))}>══</span>
                        <span className={cn("font-press-start text-[8px] px-2 py-0.5 uppercase tracking-tighter bg-foreground text-background", titleClassName)}>
                            {title}
                        </span>
                        <div className={cn("flex-grow border-t", borderColor)} style={{ borderTopWidth: '1px' }} />
                    </>
                ) : (
                    <div className={cn("flex-grow border-t", borderColor)} style={{ borderTopWidth: '1px' }} />
                )}
                <span className={cn("font-mono text-[10px]", borderColor.replace("border-", "text-"))}>╗</span>
            </div>

            {/* Content with Side Borders */}
            <div className={cn("flex")}>
                <div className={cn("w-px self-stretch border-l", borderColor)} />
                <div className="flex-grow overflow-hidden">
                    {children}
                </div>
                <div className={cn("w-px self-stretch border-r", borderColor)} />
            </div>

            {/* Bottom Border */}
            <div className="flex items-center w-full overflow-hidden select-none pointer-events-none mt-[-1px]">
                <span className={cn("font-mono text-[10px]", borderColor.replace("border-", "text-"))}>╚</span>
                <div className={cn("flex-grow border-b", borderColor)} style={{ borderBottomWidth: '1px' }} />
                {showHandle && (
                    <span className={cn("font-mono text-[10px] mx-1 px-1", borderColor.replace("border-", "text-"))}>══[ DRAG_UI ]══</span>
                )}
                <span className={cn("font-mono text-[10px]", borderColor.replace("border-", "text-"))}>╝</span>
            </div>
        </div>
    );
}
