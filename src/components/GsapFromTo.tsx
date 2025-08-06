import { useGSAP } from "@gsap/react"
import gsap from "gsap"


const GsapFromTo = () => {
    useGSAP(() => {
        gsap.fromTo('#green-box', {
            x: 0,
            rotation: 0,
            borderRadius: '0%'
        }, {
            x: 250,
            repeat: -1,
            yoyo: true,
            rotation: 360,
            borderRadius: '100%',
            duration: 2,
            ease: 'bounce.out'
        })
    }, [])
    return (
        <div className="mt-10 ml-4 mr-4">
            <p className="flex justify-center text-2xl text-orange-300">GsapFromTo Example</p>
            <div className="mt-20">
                <div id="green-box" className="w-20 h-20 bg-green-500 rounded-lg" />
            </div>
        </div>
    )
}

export default GsapFromTo
