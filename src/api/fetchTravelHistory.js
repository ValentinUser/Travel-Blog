export default async function fetchTravelHistory(formData, token) {
	const res = await fetch('https://travelblog.skillbox.cc/api/posts', {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
		},
		body: formData,
	})

	const data = await res.json()

	if (res.ok) {
		return data
	}

	if (data.message) {
		throw new Error(data.message)
	}

	if (!res.ok) {
		console.error('Ошибка:', res.status, res.statusText)
		throw new Error(`Ошибка ${res.status}`)
	}
}
