import { useGSAP } from "@gsap/react"
import gsap from "gsap"

const GsapText = () => {
    useGSAP(() => {
        gsap.to('#text',{
            ease: 'power1.inOut',
            opacity: 1,
            y: 0
        });

        gsap.fromTo('.para',{
            opacity: 0,
            y: 20
        },{
            opacity: 1,
            y: 0,
            delay: 1,
            stagger: 0.1
        })
    }, [])
    return (
        <div className="mt-10 ml-4 mr-4 w-full h-screen">
            <p id="text" className="opacity-0 translate-y-10 flex justify-center text-2xl text-orange-300">GsapText Example</p>
            <div className="mt-20">
                <p className=" text-gray-600 para">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto, saepe.</p>
                <p className="mt-5 text-gray-600 para">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ea delectus quos dolorem dicta, voluptates exercitationem.</p>
                <p className="mt-5 text-gray-600 para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque ipsum eaque, reiciendis cupiditate officiis dolores ratione doloremque corporis possimus unde.</p>
                <p className="mt-5 text-gray-600 para">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem, quo quaerat?</p>
            </div>
        </div>
    )
}

export default GsapText
