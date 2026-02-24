import fetchTravelHistory from '../api/fetchTravelHistory'
import Button from '../ui/Button'
import CustomInput from '../ui/CustomInput'
import Textarea from '../ui/Textarea'
import upload from '../assets/images/upload.svg'
import { useContext, useRef, useState } from 'react'
import ButtonBack from '../ui/ButtonBack'
import UploadImgBtn from '../ui/UploadImgBtn'
import { useForm } from 'react-hook-form'
import { MyData } from '../components/DataProvider'
import Modal from '../ui/Modal'

function CreatePostPage() {
	const token = useContext(MyData)
	const [errorImg, setErrorImg] = useState(false)
	const [successful, setSuccessful] = useState(false)
	const descriptionRef = useRef(null)
	const [photoKey, setPhotoKey] = useState(0)

	const {
		register,
		handleSubmit,
		setValue,
		reset,
		formState: { errors },
	} = useForm({ mode: 'onChange' })

	const createHistory = async data => {
		setErrorImg(false)
		const formData = new FormData()

		formData.append('title', data.title)
		formData.append('description', data.description)
		formData.append('country', data.country)
		formData.append('city', data.city)

		if (data.photo && data.photo.length > 0) {
			formData.append('photo', data.photo[0])
		}

		if (!data.photo || data.photo.length === 0) {
			setErrorImg(true)
			return
		}

		try {
			const res = await fetchTravelHistory(formData, token.userToken)
			console.log('ответ', res)
			setSuccessful(true)

			reset({
				title: '',
				country: '',
				city: '',
				description: '',
				photo: null,
			})

			// Сбрасываем локальное состояние Textarea
			if (descriptionRef.current) {
				descriptionRef.current.reset()
			}

			// Пересоздаем UploadImgBtn для полного сброса
			setPhotoKey(prev => prev + 1)
		} catch (error) {
			console.error('Ошибка сети:', error)
		}
	}

	return (
		<div className='container'>
			<div className='rounded-xl bg-white min-h-185 py-6'>
				{successful && <Modal setSuccessful={setSuccessful}>Ваша история успешно добавлена</Modal>}
				<form className='w-173.75 grid grid-cols-2 gap-x-4 justify-items-center mx-auto' onSubmit={handleSubmit(createHistory)}>
					<h2 className='descriptionTitle font-poppins600 col-start-1 col-end-3 text-4xl'>Добавление истории о путешествии</h2>
					<div className='w-full relative'>
						<UploadImgBtn
							nameBtn={'Загрузите ваше фото'}
							svg={upload}
							key={photoKey}
							classes={
								'border border-[#D9D9D9] w-48 h-8 px-2 pt-0.5 rounded-xs outline-0 font-poppins400 flex items-center cursor-pointer text-sm'
							}
							onChan={files => {
								setValue('photo', files, { shouldValidate: true })
							}}
						/>
					</div>
					<div className='col-start-1 col-end-3 w-full relative'>
						<CustomInput
							idName={'name'}
							text={'Заголовок'}
							placeholder={'Заголовок'}
							error={errors.title}
							{...register('title', { required: 'Заполните заголовок' })}
						/>
					</div>
					<div className='w-full relative'>
						<CustomInput
							idName={'name'}
							text={'Страна'}
							placeholder={'Страна'}
							error={errors.country}
							{...register('country', { required: 'Заполните поле' })}
						/>
					</div>
					<div className='w-full relative'>
						<CustomInput
							idName={'name'}
							text={'Город'}
							placeholder={'Город'}
							error={errors.city}
							{...register('city', { required: 'Заполните поле' })}
						/>
					</div>
					<div className='col-start-1 col-end-3 w-full relative'>
						<Textarea
							height={'h-24'}
							text={'Описание'}
							pHolder={'Добавьте описание вашей истории'}
							error={errors.description}
							{...register('description', { required: 'Добавьте описание' })}
						></Textarea>
					</div>
					<div className='col-start-1 col-end-3 flex w-full justify-between'>
						<ButtonBack />
						<Button type='submit'>Сохранить</Button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default CreatePostPage
