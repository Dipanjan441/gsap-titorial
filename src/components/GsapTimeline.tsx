import { useGSAP } from "@gsap/react";
import gsap from "gsap"


const GsapTimeline = () => {
    const timeline = gsap.timeline({
        repeat: -1, repeatDelay: 1, yoyo: true
    });

    useGSAP(()=>{
        timeline.to('#violet-box',{
           x: 250,
           rotation: 360,
           borderRadius: '100%',
           duration: 2,
           ease: 'back.inOut' 
        });

        timeline.to('#violet-box',{
            y: 100,
            rotation: 180,
            ease: 'bounce'
        });

        timeline.to('#violet-box',{
           x: 500,
           rotation: 360,
           scale: 1,
           borderRadius: '20%',
           duration: 2,
           ease: 'back.inOut' 
        })
    },[])

    const handlePlayPause = ()=> {
        if(timeline.paused()) {
            timeline.play();
        } else {
            timeline.pause();
        }
    }

    return (
        <div className="mt-10 ml-4 mr-4">
            <p className="flex justify-center text-2xl text-orange-300">GsapTimeline Example</p>
            <button onClick={handlePlayPause} className="bg-amber-600 p-2 text-amber-50 rounded-lg cursor-pointer">Play/Pause</button>
            <div className="mt-20">
                <div id="violet-box" className="w-20 h-20 bg-violet-300 rounded-lg" />
            </div>
        </div>
    )
}

export default GsapTimeline
