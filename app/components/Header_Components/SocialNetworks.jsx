import './Header.css'

export default function SocialNetworks(){
    return(
        <div className='snc-container'>
            <button className='sncbutton'>
                <img className='sncpic' src="/vk.png"></img>
            </button>
            <button className='sncbutton'>
                <img className='sncpic' src="/tg.png"></img>
            </button>
            <button className='sncbutton'>
                <img className='sncpic' src="/tiktok.png"></img>
            </button>
        </div>
    )
}