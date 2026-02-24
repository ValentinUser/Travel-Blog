import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import fetchData from './api/fetchData'
import fetchPost from './api/fetchPost'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Home from './pages/Home'
import CreatePostPage from './pages/CreatePostPage'
import LoginPage from './pages/LoginPage'
import PostsListPage from './pages/PostsListPage'
import PostDetailPage from './pages/PostDetailPage'
import RegisterPage from './pages/RegisterPage'
import UserProfilePage from './pages/UserProfilePage'
import AddReview from './pages/AddReview'

const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				index: true,
				element: <Home />,
				loader: fetchData,
				errorElement: <ErrorBoundary />,
			},
			{
				path: 'login',
				element: <LoginPage />,
			},
			{
				path: 'register',
				element: <RegisterPage />,
			},
			{
				path: 'user_profile',
				element: <UserProfilePage />,
			},
			{
				path: 'posts_list',
				element: <PostsListPage />,
			},
			{
				path: 'post_detail/:postId',
				element: <PostDetailPage />,
				loader: fetchPost,
				errorElement: <ErrorBoundary />,
			},
			{
				path: 'create_post',
				element: <CreatePostPage />,
			},
			{
				path: 'add_review/:postId',
				element: <AddReview />,
			},
		],
	},
])

function App() {
	return <RouterProvider router={router} />
}

export default App
