export default async function fetchPost({ params }) {
	const { postId } = params
	const res = await fetch(`https://travelblog.skillbox.cc/api/posts/${postId}`)
	if (!res.ok) {
		throw new Error(`ERROR ${res.status}`)
	}
	const data = await res.json()
	return data
}
