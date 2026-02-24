import { createContext, useEffect, useState } from 'react'
import default_ava from '../assets/images/default_ava.png'
import fetchUserInfo from '../api/fetchUserInfo'

export const MyData = createContext()

const startState = {
	bio: '_',
	city: '_',
	country: '_',
	full_name: '_',
	id: 0,
	photo: default_ava,
}

function DataProvider({ children }) {
	const [userToken, setUserToken] = useState(null)
	const [userInfo, setUserInfo] = useState(startState)

	useEffect(() => {
		const token = localStorage.getItem('token')
		if (token) {
			setUserToken(token)
		}
	}, [])

	useEffect(() => {
		async function userInfo(userToken) {
			try {
				const res = await fetchUserInfo(userToken)
				setUserInfo(res)
			} catch (error) {
				console.log(error.message)
			}
		}
		if (!userToken) {
			setUserInfo(startState)
			return
		}
		userInfo(userToken)
	}, [userToken])

	return <MyData.Provider value={{ userToken, setUserToken, userInfo, setUserInfo }}>{children}</MyData.Provider>
}

export default DataProvider
