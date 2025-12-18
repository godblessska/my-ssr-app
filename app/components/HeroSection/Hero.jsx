import HeroButtons from "./HeroButtons"
import HeroImage from "./HeroImage"
import './Hero.css'

export default function Hero(){
    return(
        <div className="maincontainer">
            <HeroButtons />
            <HeroImage />
        </div>
    )
}