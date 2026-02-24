export default async function fetchRegistration(userData) {
	const res = await fetch('https://travelblog.skillbox.cc/api/register', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email: userData.email,
			password: userData.password,
		}),
	})

	const data = await res.json()

	if (res.ok) {
		return data
	}

	if (data.messages.email) {
		throw new Error(data.messages.email)
	}

	if (!res.ok) {
		throw new Error(`Ошибка ${res.status}`)
	}
}
