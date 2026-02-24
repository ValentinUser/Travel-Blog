import btnClosed from '../assets/images/btnClosed.svg'

function Modal({ children, setSuccessful }) {
	return (
		<div className='fixed top-0 z-20 left-0 w-screen h-screen bg-[#00000080]' onClick={() => setSuccessful(false)}>
			<div
				className='absolute bg-white w-173.75 h-35 rounded-[20px] flex justify-center top-1/2 left-1/2 -translate-1/2 z-30'
				onClick={e => e.stopPropagation()}
			>
				<p className='text-2xl pt-11 font-semibold font-poppins600'>{children}</p>
				<button className='cursor-pointer absolute top-2.5 right-2.5' onClick={() => setSuccessful(false)}>
					<img src={btnClosed} />
				</button>
			</div>
		</div>
	)
}

export default Modal
