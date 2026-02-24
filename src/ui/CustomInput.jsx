function CustomInput({ idName, text, placeholder, type, required = true, error, ...props }) {
	return (
		<div className='relative pt-8 w-full mb-7.5'>
			<label className='absolute top-0 left-3 text-sm font-poppins400 pl-0.5' htmlFor={idName}>
				{required && <span className='text-red-400 font-bold text-base absolute -left-2.5'>*</span>}
				{text}
			</label>
			<input
				className={`border ${!error ? 'border-[#D9D9D9]' : 'border-red-500'} w-full h-8 px-3 pb-0.5 rounded-xs font-poppins400 outline-0`}
				id={idName}
				type={type}
				placeholder={placeholder}
				{...props}
			/>
			{error && <p className='text-red-500 absolute top-16 left-0'>{error.message}</p>}
		</div>
	)
}

export default CustomInput
