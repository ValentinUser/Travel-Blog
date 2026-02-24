import { useNavigate } from 'react-router-dom'
import arrow from '../assets/images/arrow.svg'

function ButtonBack({ step = -1 }) {
	const navigate = useNavigate()

	return (
		<button
			type='button'
			onClick={e => {
				e.preventDefault()
				navigate(step)
			}}
			className='px-7 py-3 border-2 border-amber-500 text-amber-500 hover:text-[#FFA902]
			hover:border-[#FFA902] focus-visible:border-[#FFA902]
			focus-visible:text-[#FFA902] focus-visible:outline-0 rounded-[10px] cursor-pointer font-poppins600'
		>
			<span className='flex gap-3'>
				<img src={arrow} alt='назад' />
				Назад
			</span>
		</button>
	)
}

export default ButtonBack
