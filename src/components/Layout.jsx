import { Outlet, useNavigation } from 'react-router-dom'
import Header from './Header'

function Layout() {
	const navigation = useNavigation()

	return (
		<>
			<Header />
			<main>{navigation.state === 'loading' ? <div className='customLoader'></div> : <Outlet />}</main>
		</>
	)
}

export default Layout
