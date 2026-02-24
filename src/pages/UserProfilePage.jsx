import redactionBtn from '../assets/images/redactionBtn.svg'
import loadImageSvg from '../assets/images/loadImageSvg.svg'
import { useContext, useEffect, useState } from 'react'
import CustomInput from '../ui/CustomInput'
import Textarea from '../ui/Textarea'
import ButtonBack from '../ui/ButtonBack'
import Button from '../ui/Button'
import { useForm } from 'react-hook-form'
import UploadImgBtn from '../ui/UploadImgBtn'
import fetchUserPostData from '../api/fetchUserPostData'
import { MyData } from '../components/DataProvider'
import default_ava from '../assets/images/default_ava.png'
import fetchNewPassword from '../api/fetchNewPassword'

function UserProfilePage() {
	const [editUser, setEditUser] = useState(false)
	const [photoKey, setPhotoKey] = useState(0)
	const { userToken, userInfo, setUserInfo } = useContext(MyData)
	const {
		register,
		handleSubmit,
		reset,
		watch,
		formState: { errors },
	} = useForm({ mode: 'onChange' })

	const password = watch('password')

	///////////////////////////////////////////////////////////////// Upload data & password ////////////////////
	const postUserData = async data => {
		if (data.password) {
			try {
				const resPass = await fetchNewPassword(data.password, userToken)
				console.log('ответ смены пароля', resPass)
			} catch (error) {
				console.error('Ошибка смены пароля:', error)
			}
		}

		const formData = new FormData()

		formData.append('full_name', data.name)
		formData.append('city', data.city)
		formData.append('bio', data.bio)

		try {
			const res = await fetchUserPostData(formData, userToken)
			console.log('ответ редактирования профиля', res)
			setUserInfo(res)

			// Пересоздание UploadImgBtn для полного сброса
			setPhotoKey(prev => prev + 1)
			setEditUser(editUser => !editUser)
		} catch (error) {
			console.error('Ошибка сети:', error)
		}
	}

	useEffect(() => {
		reset({
			name: userInfo.full_name || '',
			city: userInfo.city || '',
			bio: userInfo.bio || '',
			password: '',
		})
	}, [reset])
	///////////////////////////////////////////////////////////////// Upload data & password ////////////////////

	///////////////////////////////////////////////////////////////// Upload photo ////////////////////
	const updateUserPhoto = async (file, userInfo, setUserInfo) => {
		const formData = new FormData()

		formData.append('full_name', userInfo.full_name ? userInfo.full_name : '_')
		formData.append('city', userInfo.city ? userInfo.city : '_')
		formData.append('country', userInfo.country ? userInfo.country : '_')
		formData.append('bio', userInfo.bio ? userInfo.bio : '_')
		formData.append('photo', file)

		try {
			const response = await fetch('https://travelblog.skillbox.cc/api/user', {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${userToken}`,
				},
				body: formData,
			})

			if (!response.ok) {
				throw new Error('Ошибка при загрузке фото')
			}

			const data = await response.json()
			setUserInfo(data)
		} catch (error) {
			console.error(error)
			throw error
		}
	}

	const [isLoading, setIsLoading] = useState(false)

	const handlePhotoUpload = async (files, userInfo, setUserInfo) => {
		if (!files || files.length === 0) return

		const file = files[0]
		setIsLoading(true)

		try {
			await updateUserPhoto(file, userInfo, setUserInfo)
			console.log('Фото успешно обновлено')
		} catch (error) {
			console.error('Ошибка:', error)
		} finally {
			setIsLoading(false)
		}
	}
	///////////////////////////////////////////////////////////////// Upload photo ////////////////////

	return (
		<div className='container'>
			<div className='flex gap-8 px-19 w-full rounded-xl bg-white min-h-185 py-6'>
				<div className='flex w-60 h-auto flex-col items-center shrink-0'>
					{userInfo.photo ? (
						<img
							src={`https://travelblog.skillbox.cc${userInfo.photo}`}
							alt='user photo'
							className='w-full h-60 mb-2.5 border-0 rounded-xl'
						/>
					) : (
						<img src={default_ava} alt='user photo' className='w-full h-60 mb-2.5 border-0 rounded-xl' />
					)}
					<div className='flex items-center cursor-pointer'>
						<UploadImgBtn
							nameBtn={'Изменить фото'}
							svg={loadImageSvg}
							key={photoKey}
							classes={'text-base font-normal text-[#ffa902] border-b flex font-poppins400 items-center cursor-pointer'}
							onChan={handlePhotoUpload} // Передаем нашу функцию
							disabled={isLoading} // Блокируем повторную загрузку
						/>
					</div>
				</div>
				<div className='max-w-210 w-full flex flex-col gap-8'>
					{!editUser ? (
						<>
							<div className='flex justify-between gap-1.5'>
								<h2 className='font-semibold text-4xl text-[#141414] font-poppins600'>{userInfo && userInfo.full_name}</h2>
								<button
									className='cursor-pointer pl-2'
									onClick={() => {
										setEditUser(editUser => !editUser)
									}}
								>
									<img src={redactionBtn} />
								</button>
							</div>
							<div>
								<span className='font-normal text-sm font-poppins400 text-[#000000D9]'>Город:</span>
								<p className='font-normal text-base text-black font-poppins400'>{userInfo && userInfo.city}</p>
							</div>
							<div>
								<span className='font-normal text-sm font-poppins400 text-[#000000D9] mb-6'>О себе:</span>
								<p className='font-normal text-base text-black font-poppins400'>{userInfo && userInfo.bio}</p>
							</div>
						</>
					) : (
						<form className='flex gap-8 w-full' onSubmit={handleSubmit(postUserData)}>
							<div className='w-full flex flex-col'>
								<CustomInput idName={'name'} text={'ФИО'} placeholder={'ФИО'} type='text' {...register('name')} />
								<CustomInput idName={'city'} text={'Город'} placeholder={'Город'} type='text' {...register('city')} />
								<Textarea text={'О себе'} pHolder={'Расскажите о себе'} height={'h-33'} {...register('bio')} />
								<div>
									<h3 className='font-semibold text-lg mb-1.5'>Смена пароля</h3>
									<div className='grid grid-cols-2 gap-4 '>
										<div className='w-full'>
											<CustomInput
												idName={'password'}
												text={'Новый пароль'}
												placeholder={'Новый пароль'}
												onPaste={e => {
													e.preventDefault()
													return false
												}}
												type='password'
												error={errors.password}
												{...register('password', {
													minLength: { value: 8, message: 'Длина должна быть не менее 8 символов' },
												})}
											/>
										</div>
										<div className='w-full'>
											<CustomInput
												idName={'repeatPassword'}
												text={'Повторите пароль'}
												placeholder={'Повторите пароль'}
												type='password'
												onPaste={e => {
													e.preventDefault()
													return false
												}}
												error={errors.confirmPassword}
												{...register('confirmPassword', {
													validate: value => value === password || 'Пароль не совпадает',
												})}
											/>
										</div>
									</div>
								</div>
								<div className='flex justify-between'>
									<ButtonBack />
									<Button type='submit'>Сохранить</Button>
								</div>
							</div>
						</form>
					)}
				</div>
			</div>
		</div>
	)
}

export default UserProfilePage
