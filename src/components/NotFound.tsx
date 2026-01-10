import { Link } from '@tanstack/react-router'
import AsciiFrame from './AsciiFrame'
import FadeIn from './FadeIn'

export function NotFound({ children }: { children?: React.ReactNode }) {
    return (
        <div className="pt-24 min-h-screen bg-background flex items-center justify-center px-6">
            <FadeIn>
                <AsciiFrame title="ERR.404" className="max-w-lg bg-background">
                    <div className="p-8 text-center space-y-6">
                        {/* ASCII Art 404 */}
                        <pre className="font-mono text-xs sm:text-sm text-pink-500 leading-tight">
{`
 ██╗  ██╗ ██████╗ ██╗  ██╗
 ██║  ██║██╔═══██╗██║  ██║
 ███████║██║   ██║███████║
 ╚════██║██║   ██║╚════██║
      ██║╚██████╔╝     ██║
      ╚═╝ ╚═════╝      ╚═╝
`}
                        </pre>

                        {/* Error Message */}
                        <div className="space-y-2">
                            <h1 className="font-press-start text-lg uppercase">
                                PAGE_NOT_FOUND
                            </h1>
                            <div className="text-muted-foreground font-mono text-sm">
                                {children || (
                                    <p>{">>"} The requested resource does not exist on this server.</p>
                                )}
                            </div>
                        </div>

                        {/* Terminal-style status */}
                        <div className="font-mono text-xs text-muted-foreground/60 border border-dashed border-foreground/10 p-3">
                            <p>STATUS: 404</p>
                            <p>PATH: {typeof window !== 'undefined' ? window.location.pathname : '/unknown'}</p>
                            <p>ACTION: RETURN_TO_SAFE_ZONE</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-center gap-4 flex-wrap pt-4">
                            <button
                                onClick={() => window.history.back()}
                                className="group inline-flex items-center gap-2 px-4 py-2 font-press-start text-[10px] bg-foreground text-background hover:bg-pink-500 hover:text-white transition-all"
                            >
                                <span className="group-hover:-translate-x-1 transition-transform">{"<<"}</span>
                                GO_BACK
                            </button>
                            <Link
                                to="/"
                                className="group inline-flex items-center gap-2 px-4 py-2 font-press-start text-[10px] border border-foreground hover:border-pink-500 hover:text-pink-500 transition-all"
                            >
                                HOME
                                <span className="group-hover:translate-x-1 transition-transform">{">>"}</span>
                            </Link>
                        </div>
                    </div>
                </AsciiFrame>
            </FadeIn>
        </div>
    )
}
