import { useState, forwardRef, useImperativeHandle } from 'react'

const Textarea = forwardRef(({ height, pHolder, text, error, ...props }, ref) => {
	const [sumSymbol, setSumSymbol] = useState('')

	// Экспортируем метод reset наружу через ref
	useImperativeHandle(ref, () => ({
		reset: () => {
			setSumSymbol('')
		},
	}))

	const handleChange = e => {
		const value = e.target.value.slice(0, 600)
		setSumSymbol(value)

		// Создаем synthetic event для react-hook-form
		if (props.onChange) {
			props.onChange({
				target: {
					...e.target,
					value: value,
					name: props.name,
					id: props.id,
				},
				preventDefault: () => e.preventDefault(),
				stopPropagation: () => e.stopPropagation(),
			})
		}
	}

	return (
		<div className='relative pt-8 w-full mb-7.5'>
			<label className='absolute top-0 left-3 text-sm font-poppins400 pl-0.5' htmlFor='comment' aria-label='comment'>
				<span className='text-red-400 font-bold text-base absolute -left-2.5'>*</span>
				{text}
			</label>
			<textarea
				{...props}
				ref={ref}
				className={`border ${height} ${!error ? 'border-[#D9D9D9]' : 'border-red-500'} w-full px-3 pb-0.5 pt-0.5 rounded-xs outline-0 font-poppins400`}
				id='comment'
				placeholder={pHolder}
				onChange={handleChange}
				value={props.value !== undefined ? props.value : sumSymbol}
				maxLength='600'
			/>
			<span className='absolute -bottom-5 right-0 font-poppins400 text-[#00000040]'>
				{(props.value !== undefined ? props.value : sumSymbol).length} / 600
			</span>
			{error && <p className='text-red-500 absolute -bottom-5 left-0'>{error.message}</p>}
		</div>
	)
})

export default Textarea
