import {
    Link,
    rootRouteId,
    useMatch,
    useRouter,
} from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import AsciiFrame from './AsciiFrame'
import FadeIn from './FadeIn'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
    const router = useRouter()
    const isRoot = useMatch({
        strict: false,
        select: (state) => state.id === rootRouteId,
    })

    return (
        <div className="pt-24 min-h-screen bg-background flex items-center justify-center px-6">
            <FadeIn>
                <AsciiFrame title="ERR.CRITICAL" className="max-w-lg bg-background">
                    <div className="p-8 text-center space-y-6">
                        {/* ASCII Art Error */}
                        <pre className="font-mono text-xs sm:text-sm text-red-500 leading-tight">
{`
 ███████╗██████╗ ██████╗
 ██╔════╝██╔══██╗██╔══██╗
 █████╗  ██████╔╝██████╔╝
 ██╔══╝  ██╔══██╗██╔══██╗
 ███████╗██║  ██║██║  ██║
 ╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝
`}
                        </pre>

                        {/* Error Message */}
                        <div className="space-y-2">
                            <h1 className="font-press-start text-lg uppercase text-red-500">
                                SYSTEM_ERROR
                            </h1>
                            <div className="text-muted-foreground font-mono text-sm">
                                <p>{">>"} An unexpected error has occurred.</p>
                            </div>
                        </div>

                        {/* Terminal-style error details */}
                        <div className="font-mono text-xs text-left text-muted-foreground/60 border border-dashed border-red-500/30 p-3 bg-red-500/5 max-h-32 overflow-auto">
                            <p className="text-red-400">ERROR_LOG:</p>
                            <p className="mt-1 break-all">
                                {error?.message || 'Unknown error'}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-center gap-4 flex-wrap pt-4">
                            <button
                                onClick={() => router.invalidate()}
                                className="group inline-flex items-center gap-2 px-4 py-2 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white transition-all"
                            >
                                <span className="group-hover:rotate-180 transition-transform">⟳</span>
                                TRY_AGAIN
                            </button>
                            {isRoot ? (
                                <Link
                                    to="/"
                                    className="group inline-flex items-center gap-2 px-4 py-2 font-press-start text-[10px] border border-foreground hover:border-pink-500 hover:text-pink-500 transition-all"
                                >
                                    HOME
                                    <span className="group-hover:translate-x-1 transition-transform">{">>"}</span>
                                </Link>
                            ) : (
                                <button
                                    onClick={() => window.history.back()}
                                    className="group inline-flex items-center gap-2 px-4 py-2 font-press-start text-[10px] border border-foreground hover:border-pink-500 hover:text-pink-500 transition-all"
                                >
                                    <span className="group-hover:-translate-x-1 transition-transform">{"<<"}</span>
                                    GO_BACK
                                </button>
                            )}
                        </div>
                    </div>
                </AsciiFrame>
            </FadeIn>
        </div>
    )
}
