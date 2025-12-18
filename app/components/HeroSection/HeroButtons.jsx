import './HeroButtons.css'

export default function HeroButtons(){
    return(
        <div className='main-container'>
            <img src="/hero-im1.png" width={840}></img>
            <div className='buttons-row'>
                <button className='buttonstyle'>
                    <img className="b1im" src="/b1.png"></img>
                </button>
                <div className='button-container'>
                    <button className='buttonstyle'>
                        <img className="b2-3im" src="/b2.png"></img>
                    </button>
                    <button className='buttonstyle'>
                        <img className="b2-3im" src="/b3.png"></img>
                    </button>
                </div>
            </div>
        </div>
    )
}