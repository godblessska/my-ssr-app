import './Header.css'

export default function NavigationBar(){
    return(
        <div className='navigation-container'>
            <img className="headerlabel" src="/header.png" alt="Header"></img>
            <div className='button-container1'>
                <button className='headerbuttons'>Каталог</button>
                <button className='headerbuttons'>Заказать</button>
                <button className='headerbuttons'>О нас</button>
            </div>
        </div>
    )
}