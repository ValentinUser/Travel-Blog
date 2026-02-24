import { useLocation } from 'react-router-dom'
import HeaderMod from '../ui/HeaderMod'
import bgImgBig from '../assets/images/header-photo-big.jpg'
import bgImg from '../assets/images/header-photo.jpg'

function Header() {
	const currentPath = useLocation()

	return (
		<>
			{currentPath.pathname === '/' ? (
				<>
					<header
						className='fixed w-screen z-10 h-105.5 bg-cover bg-center mb-15'
						style={{ backgroundImage: `url(${bgImgBig})` }}
					>
						<HeaderMod padding={'pt-29'}>Там, где мир начинается с путешествий</HeaderMod>
					</header>
					<div className='w-full p-59'></div>
				</>
			) : (
				<>
					<header className='fixed w-screen z-10 h-62.75 bg-cover bg-center mb-15' style={{ backgroundImage: `url(${bgImg})` }}>
						<HeaderMod padding={'pt-13'}>Истории ваших путешествий</HeaderMod>
					</header>
					<div className='w-full p-35'></div>
				</>
			)}
		</>
	)
}

export default Header
