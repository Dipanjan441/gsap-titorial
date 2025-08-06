import { useGSAP } from "@gsap/react"
import gsap from "gsap"


const GsapStaggered = () => {
    useGSAP(() => {
        gsap.to('.pink-box',{
            y: 250,
            rotation: 360,
            borderRadius: '100%',
            repeat: -1,
            yoyo: true,
            stagger: 0.5
        })
    }, [])
    return (
        <div className="ml-4 mr-4">
            <p className="flex justify-center text-2xl text-orange-300">GsapTo Example</p>
            <div className="flex justify-center gap-3 mt-20">
                <div className="w-20 h-20 bg-pink-100 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-200 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-300 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-400 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-500 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-600 rounded-lg pink-box" />
                <div className="w-20 h-20 bg-pink-700 rounded-lg pink-box" />
            </div>
        </div>
    )
}

export default GsapStaggered
