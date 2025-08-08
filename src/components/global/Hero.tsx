import { ArrowRight,  } from "lucide-react"
import { Button } from "../ui/button"



function Hero() {
    return (
        <div className="max-w-5xl mx-auto mt-18 ">
            <div className="flex flex-col items-center justify-center text-center gap-6">
                
                    <a href="/" className="text-xs font-bold bg-[#eff1f3] py-1 px-4 rounded-full hover:bg-[#d4d6d7] transparent-cloro items-center inline-flex gap-2">QSBS just got better in july 2025
                    <ArrowRight className="size-4" /></a>
                 <div>
                       <h1 className="text-5xl   max-w-xl">
                        Magically simplify accounting and taxes

                    </h1>
                 </div>
                    <p className="text-lg max-w-lg text-neutral-500">
                        Automated bookkeeping, effortless tax filing, real‑time insights. Set up in 10 mins. Back to building by 9:43pm.
                    </p>
                <div className="flex gap-2 items-center">
                        <Button className="bg-blue-500 text-white hover:bg-blue-600 text-sm transparent-color">Start free trial</Button>
                    <Button variant="ghost" className="hover:bg-[#e6e9ef] transparent-color">pricing
                        <ArrowRight className="size-4" />
                    </Button>
                </div>
                <p className="text-xs text-neutral-400">
                    Currently for US-based Delaware C-Corps.
                </p>
                
            </div>
        </div>
    )
}

export default Hero