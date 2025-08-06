import { useGSAP } from "@gsap/react"
import gsap from "gsap"


const GsapFrom = () => {
    useGSAP(() => {
        gsap.from('#orange-box', {
            x: 250,
            repeat: -1,
            yoyo: true,
            rotate: 360,
            duration: 1.5,
            ease: 'power1.inOut'
        })
    }, [])
    return (
        <div className="mt-10 ml-4 mr-4">
            <p className="flex justify-center text-2xl text-orange-300">GsapFrom Example</p>
            <div className="mt-20">
                <div id="orange-box" className="w-20 h-20 bg-orange-500 rounded-lg" />
            </div>
        </div>
    )
}

export default GsapFrom
