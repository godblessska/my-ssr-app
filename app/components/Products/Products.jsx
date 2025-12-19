import './Products.css'
import FirstRow from './FirstRow'
import SecondRow from './SecondRow'

export default function Products(){
    return(
        <div>
            <p className='text'>Лови волну вкуса</p>
            <FirstRow />
            <SecondRow />
        </div>
    )
}