import { useLoaderData } from 'react-router-dom'
import CustomLinkColor from '../ui/CustomLinkColor'
import Comment from './Comment'
import ButtonBack from '../ui/ButtonBack'
import { useContext } from 'react'
import { MyData } from '../components/DataProvider'

function PostDetailPage() {
	const post = useLoaderData()
	const token = useContext(MyData)

	return (
		<div className='container'>
			<div className='mb-32 rounded-xl bg-white h-full'>
				<img src={`https://travelblog.skillbox.cc${post.photo}`} alt={post.title} className='w-full h-112.5 object-cover mb-8' />
				<div className='px-24 pb-28'>
					<div className='mb-14'>
						<h2 className='font-semibold text-4xl text-[#141414] mb-4 font-poppins600'>
							{post.city} {post.title}
						</h2>
						<p className='font-normal text-black text-base font-poppins400'>{post.description}</p>
					</div>
					<ul className='flex flex-col gap-8 mb-8'>
						{post.comments.map((comment, index) => (
							<Comment key={index} comment={comment} />
						))}
					</ul>
					<div className='flex justify-between'>
						<ButtonBack />
						{token.userToken && <CustomLinkColor to={`/add_review/${post.id}`}>Ваше впечатление об этом месте</CustomLinkColor>}
					</div>
				</div>
			</div>
		</div>
	)
}

export default PostDetailPage
