import { Link } from 'react-router-dom'

function PostsListPage({ post }) {
	const { photo, title, excerpt, county, city, id } = post

	return (
		<li className='flex flex-col w-full min-h-138 border border-transparent rounded-[10px] overflow-hidden shadow-md bg-white'>
			<img src={`https://travelblog.skillbox.cc${photo}`} alt={title} className='w-full h-72 object-cover' />
			<div className='flex flex-col p-6 min-h-65'>
				<h2 className='font-semibold text-lg font-poppins600 text-[#141414] mb-2.5'>{title}</h2>
				<p className='text-base text-[#868383] font-normal font-poppins400 mb-2.5'>{excerpt}</p>
				<span className='font-medium text-sm text-[#141414] mt-auto font-poppins500'>
					{county} {city}
				</span>
				<Link
					to={`post_detail/${id}`}
					state={{ post }}
					className='font-medium text-sm text-[#ffa902] font-poppins500 underline hover:no-underline'
				>
					Подробнее
				</Link>
			</div>
		</li>
	)
}

export default PostsListPage
