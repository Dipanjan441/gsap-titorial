import GsapFrom from "../components/GsapFrom"
import GsapFromTo from "../components/GsapFromTo"
import GsapScrollTrigger from "../components/GsapScrollTrigger"
import GsapStaggered from "../components/GsapStaggered"
import GsapText from "../components/GsapText"
import GsapTimeline from "../components/GsapTimeline"
import GsapTo from "../components/GsapTo"


const Gsap = () => {
  return (
    <div>
        <h1 className="flex justify-center text-4xl font-bold text-orange-600">Gsap Pages</h1>
        <GsapTo />
        <GsapFrom />
        <GsapFromTo />
        <GsapTimeline />
        <GsapStaggered />
        <GsapScrollTrigger />
        <GsapText />
    </div>
  )
}

export default Gsap
