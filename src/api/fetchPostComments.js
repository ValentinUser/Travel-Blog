export default async function fetchPostComments(id, token, data) {
	const res = await fetch(`https://travelblog.skillbox.cc/api/posts/${id}/comments`, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			full_name: data.name,
			comment: data.comment,
		}),
	})

	if (res.message) {
		throw new Error(res.message)
	}

	if (!res.ok) {
		throw new Error(`Ошибка HTTP: ${res.status}`)
	}

	return res.json()
}
