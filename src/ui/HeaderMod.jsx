import { Link, useNavigate } from 'react-router-dom'
import logo from '../assets/images/logo.svg'
import { useContext, useState, useEffect, useRef } from 'react'
import { MyData } from '../components/DataProvider'
import arrowSvg from '../assets/images/btnSvg.svg'
import default_ava from '../assets/images/default_ava.png'

function HeaderMod({ children, padding }) {
	const { userToken, setUserToken, userInfo, setUserInfo } = useContext(MyData)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const menuRef = useRef(null)
	const navigate = useNavigate()

	useEffect(() => {
		const handleClickOutside = event => {
			if (menuRef.current && !menuRef.current.contains(event.target)) {
				setIsMenuOpen(false)
			}
		}

		if (isMenuOpen) {
			document.addEventListener('mousedown', handleClickOutside)
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isMenuOpen])

	const photoUrl = userInfo?.photo ? `https://travelblog.skillbox.cc${userInfo.photo}` : default_ava

	return (
		<div className='absolute left-1/2 transform -translate-x-1/2 flex flex-col w-full max-w-300 px-4'>
			<div className='flex items-center justify-between w-full border-b border-b-white/60'>
				<Link to='/'>
					<img src={logo} alt='logo' className='py-7' />
				</Link>
				{userToken ? (
					<div className='text-white font-poppins400 relative'>
						<button onClick={() => setIsMenuOpen(isMenuOpen => !isMenuOpen)} className='cursor-pointer flex items-center gap-3 '>
							<img src={photoUrl} alt='user photo' className='w-7.5 h-7.5 border-0 border-amber-300 rounded-full ' />
							<p>{userInfo?.full_name || 'Загрузка...'}</p>
							<img src={arrowSvg} />
						</button>
						{isMenuOpen && (
							<div
								ref={menuRef}
								className='absolute top-8 right-0 w-48 bg-white border border-gray-300 rounded-md shadow-lg z-10'
							>
								<Link
									to='/user_profile'
									className='block px-4 py-2 text-gray-800 hover:bg-gray-100'
									onClick={() => setIsMenuOpen(false)}
								>
									Профиль
								</Link>
								<button
									onClick={() => {
										setUserToken(null)
										setUserInfo({
											bio: '_',
											city: '_',
											country: '_',
											full_name: '_',
											id: 0,
											photo: default_ava,
										})
										localStorage.removeItem('token')
										setIsMenuOpen(false)
										navigate('/')
									}}
									className='block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100'
								>
									Выйти
								</button>
							</div>
						)}
					</div>
				) : (
					<Link to={'/login'} className='text-white cursor-pointer font-poppins400'>
						Войти
					</Link>
				)}
			</div>
			<p className={`text-white uppercase size-12 text-center w-6xl text-5xl font-poppins700 ${padding}`}>{children}</p>
		</div>
	)
}

export default HeaderMod
