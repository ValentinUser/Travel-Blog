import { useState, forwardRef, useImperativeHandle, useRef, useContext } from 'react'
import { MyData } from '../components/DataProvider'

const UploadImgBtn = forwardRef(({ nameBtn, classes, svg, onChan }, ref) => {
	const [fileName, setFileName] = useState(null)
	const inputRef = useRef(null)
	const { userInfo, setUserInfo } = useContext(MyData)

	useImperativeHandle(ref, () => ({
		reset: () => {
			setFileName(null)
			if (inputRef.current) {
				inputRef.current.value = ''
			}
			// Дополнительно очищаем value через Object.getOwnPropertyDescriptor
			Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(inputRef.current, '')
		},
	}))

	const handleFileChange = event => {
		const files = event.target.files

		if (files && files.length > 0) {
			setFileName(files[0].name)
			if (onChan) onChan(files, userInfo, setUserInfo)
		}
	}

	return (
		<div className='mr-auto mb-7.5 flex pt-3'>
			<label htmlFor='photo-input' className={classes}>
				<img src={svg} className='mr-2 pb-0.5' />
				{fileName ? `${fileName.slice(0, 17)}...` : `${nameBtn}`}
			</label>
			<input
				ref={inputRef}
				type='file'
				className='border border-[#D9D9D9] w-full h-8 px-3 pb-0.5 rounded-xs outline-0 font-poppins400 hidden'
				accept='image/*'
				onChange={handleFileChange}
				id='photo-input'
			/>
		</div>
	)
})

export default UploadImgBtn
