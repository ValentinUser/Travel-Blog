export default async function fetchLogin(user) {
	const res = await fetch('https://travelblog.skillbox.cc/api/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			email: user.email,
			password: user.password,
		}),
	})

	const data = await res.json()

	if (res.ok) {
		return data
	}

	console.log(data)
	if (data.message) {
		throw new Error(data.message)
	}

	if (!res.ok) {
		throw new Error(`Ошибка ${res.status}`)
	}
}
