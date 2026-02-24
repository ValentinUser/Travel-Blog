import ButtonBack from '../ui/ButtonBack'
import CustomInput from '../ui/CustomInput'
import Button from '../ui/Button'
import Textarea from '../ui/Textarea'
import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useContext, useState } from 'react'
import { MyData } from '../components/DataProvider'
import fetchPostComments from '../api/fetchPostComments'
import Modal from '../ui/Modal'

function AddReview() {
	const { postId } = useParams() // {postId: '9'}
	const { userToken } = useContext(MyData)
	const [successful, setSuccessful] = useState(false)

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({ mode: 'onChange' })

	const submitPost = async data => {
		try {
			const res = await fetchPostComments(postId, userToken, data)
			reset({
				name: '',
				comment: '',
			})
			setSuccessful(true)
		} catch (error) {
			console.log('Ошибка отправки поста', error.message)
		}
	}

	return (
		<div className='container'>
			<div className='rounded-xl bg-white min-h-185 py-6'>
				{successful && <Modal setSuccessful={setSuccessful}>Ваш отзыв успешно добавлен</Modal>}
				<form className='w-173.75 mx-auto flex flex-col items-center' onSubmit={handleSubmit(submitPost)}>
					<h2 className='descriptionTitle font-poppins600'>Добавление отзыва</h2>
					<div className='w-full relative'>
						<CustomInput
							idName={'name'}
							text={'Ваше имя'}
							placeholder={'Ваше имя'}
							error={errors.name}
							{...register('name', { required: 'Заполните поле' })}
						/>
					</div>
					<div className='w-full relative'>
						<Textarea
							height={'h-24'}
							pHolder={'Добавьте текст отзыва'}
							text={'Отзыв'}
							error={errors.comment}
							{...register('comment', { required: 'Заполните поле' })}
						></Textarea>
					</div>
					<div className='flex w-full justify-between'>
						<ButtonBack />
						<Button>Сохранить</Button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default AddReview
