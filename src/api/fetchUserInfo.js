export default async function fetchUserInfo(token) {
	const res = await fetch('https://travelblog.skillbox.cc/api/user', {
		method: 'GET',
		headers: {
			Authorization: `Bearer ${token}`,
		},
	})

	if (!res.ok) {
		const errorData = await res.json()
		throw new Error(errorData.message || `Ошибка ${res.status}`)
	}

	return res.json()
}
