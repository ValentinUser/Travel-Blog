export default async function fetchUserPostData(data, token) {
	const res = await fetch('https://travelblog.skillbox.cc/api/user', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
		},
		body: data,
	})

	if (!res.ok) {
		const errorData = await res.json()
		throw new Error(errorData.message || `Ошибка ${res.status}`)
	}

	return res.json()
}
