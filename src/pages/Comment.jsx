function Comment({ comment }) {
	const rawDate = new Date(comment.created_at)
	const formatted = new Intl.DateTimeFormat(undefined, {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
	}).format(rawDate)

	return (
		<li>
			<h3 className='font-semibold text-base text-black font-poppins600'>{comment.author_name}</h3>
			<span className='font-normal text-sm text-[#868383] font-poppins400'>{formatted}</span>
			<p className='font-normal text-base text-black font-poppins400 pt-1.5'>{comment.comment}</p>
		</li>
	)
}

export default Comment
