function Button({ children, disabled = false }) {
	return (
		<button
			disabled={disabled}
			className='px-7 py-3 bg-amber-500 hover:bg-[#FFA902] focus-visible:bg-[#FFA902]
		focus-visible:outline-0  text-white rounded-[10px] cursor-pointer font-poppins600'
		>
			{children}
		</button>
	)
}

export default Button
