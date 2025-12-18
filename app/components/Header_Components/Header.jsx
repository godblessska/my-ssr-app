import './Header.css'
import SocialNetworks from './SocialNetworks'
import NavigationBar from './NavigationBar'

export default function Header(){
    return(
        <div className='full_container'>
            <img className='logo' src="/logo.png"></img>
            <NavigationBar />
            <SocialNetworks />
        </div>
    )
}