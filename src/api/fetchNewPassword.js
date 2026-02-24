export default async function fetchNewPassword(pass, token) {
	const res = await fetch('https://travelblog.skillbox.cc/api/user/password', {
		method: 'PATCH',
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ password: pass }),
	})

	if (!res.ok) {
		const errorData = await res.json()
		throw new Error(errorData.message || `Ошибка ${res.status}`)
	}

	return res.json()
}
