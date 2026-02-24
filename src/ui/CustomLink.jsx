import { Link } from 'react-router-dom'

function CustomLink({ children, to }) {
	return (
		<Link
			className='px-7 py-3 border-2 border-amber-500 text-amber-500 hover:text-[#FFA902] hover:border-[#FFA902] focus-visible:border-[#FFA902] focus-visible:text-[#FFA902] focus-visible:outline-0 rounded-[10px] cursor-pointer font-poppins600'
			to={to}
		>
			{children}
		</Link>
	)
}

export default CustomLink
