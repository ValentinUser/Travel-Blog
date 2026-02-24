export default async function fetchData() {
	const res = await fetch('https://travelblog.skillbox.cc/api/posts')
	if (!res.ok) {
		throw new Error(`ERROR ${res.status}`)
	}
	return res.json()
}
