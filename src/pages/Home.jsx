import { useLoaderData } from 'react-router-dom'
import CustomLinkColor from '../ui/CustomLinkColor'
import PostsListPage from './PostsListPage'
import { useContext } from 'react'
import { MyData } from '../components/DataProvider'

function Home() {
	const posts = useLoaderData()
	const { userToken } = useContext(MyData)

	return (
		<div className='container'>
			<ul className='grid grid-cols-3 gap-7 mb-15'>
				{posts.map(post => (
					<PostsListPage key={post.id} post={post} />
				))}
			</ul>
			{userToken && (
				<div className='w-full flex justify-center mb-16'>
					<CustomLinkColor to={'/create_post'}>Добавить мое путешествие</CustomLinkColor>
				</div>
			)}
		</div>
	)
}

export default Home
