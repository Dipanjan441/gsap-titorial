import { useGSAP } from "@gsap/react";
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const GsapScrollTrigger = () => {

    const scrollRef = useRef<HTMLDivElement>(null);
    
    useGSAP(()=>{
        if(scrollRef.current) {
            const boxes = gsap.utils.toArray<HTMLElement>(scrollRef.current.children);
            boxes.forEach((box)=>gsap.to(box,{
                x: 250,
                rotation: 360,
                borderRadius: '100%',
                scale: 1.5,
                scrollTrigger: {
                    trigger: box,
                    start: 'bottom bottom',
                    end: 'top 20%',
                    scrub: true
                },
                ease: 'power1.inOut'
            }))
        }
    },{
        scope: scrollRef
    })

    return (
        <div className="ml-4 mr-4 w-full h-screen">
            <p className="mt-70 flex justify-center text-2xl text-orange-300">GsapScrollTrigger Example</p>
            <div className="mt-20" ref={scrollRef}>
                <div id="scroll-blue-box" className="w-20 h-20 bg-blue-500 rounded-lg scroll-box" />
                <div id="scroll-green-box" className="w-20 h-20 bg-green-500 rounded-lg scroll-box" />
            </div>
        </div>
    )
}

export default GsapScrollTrigger
