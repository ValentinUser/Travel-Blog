import { Link } from 'react-router-dom'

function CustomLinkColor({ to, children }) {
	return (
		<Link
			className='px-7 py-3.5 bg-amber-500 hover:bg-[#FFA902] focus-visible:bg-[#FFA902]
		focus-visible:outline-0 text-white rounded-[10px] cursor-pointer font-poppins600'
			to={to}
		>
			{children}
		</Link>
	)
}

export default CustomLinkColor
