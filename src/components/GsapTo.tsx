import { useGSAP } from "@gsap/react"
import gsap from "gsap"


const GsapTo = () => {
    useGSAP(()=>{
        gsap.to('#cyan-box',{
            x: 250,
            repeat: -1,
            yoyo: true,
            rotate: 360,
            duration: 1.5,
            ease: 'elastic'
        })
    },[])
    return (
        <div className="mt-10 ml-4 mr-4">
            <p className="flex justify-center text-2xl text-orange-300">GsapTo Example</p>
            <div className="mt-20">
                <div id="cyan-box" className="w-20 h-20 bg-cyan-500 rounded-lg" />
            </div>
        </div>
    )
}

export default GsapTo
