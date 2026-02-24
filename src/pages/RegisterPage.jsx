import CustomInput from '../ui/CustomInput'
import Button from '../ui/Button'
import { useForm } from 'react-hook-form'
import { useContext, useState } from 'react'
import { MyData } from '../components/DataProvider'
import fetchRegistration from '../api/fetchRegistration'
import ButtonBack from '../ui/ButtonBack'

function RegisterPage() {
	const { userToken, setUserToken } = useContext(MyData)
	const [err, setErr] = useState('')
	const [registerFlag, setRegisterFlag] = useState(false)
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm({ mode: 'onChange' })

	const password = watch('password')

	const registration = async data => {
		try {
			const token = await fetchRegistration(data)
			if (token.token) {
				setRegisterFlag(true)
			}
		} catch (error) {
			if (error.message === 'The email has already been taken.') {
				setErr('Данный пользователь существует')
			}
			console.error('Ошибка регистрации:', error.message)
		}
	}

	return (
		<div className='container'>
			<div className='rounded-xl bg-white h-185 pt-6'>
				{registerFlag ? (
					<div className='flex flex-col '>
						<p className='text-6xl text-green-600 text-center mb-30 pt-20'>Поздравляем с регистрацией </p>
						<div className='flex justify-center'>
							<ButtonBack step={'/login'} />
						</div>
					</div>
				) : (
					<div className='w-173.75 mx-auto'>
						<form className='w-full grid grid-cols-2 gap-x-5 justify-items-center' onSubmit={handleSubmit(registration)}>
							<h2 className='descriptionTitle col-start-1 col-end-3'>Регистрация</h2>
							<div className='col-start-1 col-end-3 w-full mb-0.5'>
								<CustomInput
									idName={'email'}
									text={'Email'}
									placeholder={'Email'}
									type='email'
									error={errors.email}
									{...register('email', {
										required: 'Email обязателен',
										pattern: {
											value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
											message: 'Email некорректен',
										},
										onChange: () => setErr(''),
									})}
								/>
								{err && <p className='text-red-500 -mt-6'>{err}</p>}
							</div>
							<CustomInput
								idName={'password'}
								text={'Пароль'}
								placeholder={'Пароль'}
								onChange={e => console.log(e)}
								type='password'
								error={errors.password}
								{...register('password', {
									required: 'Пароль обязателен',
									minLength: { value: 8, message: 'Длина пароля не менее 8 символов' },
									maxLength: { value: 30, message: 'Пароль слишком длинный' },
								})}
							/>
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
									required: 'Подтвердите пароль',
									validate: value => value === password || 'Пароль не совпадает',
								})}
							/>
							<div className='flex w-full justify-between'>
								<Button>Зарегистрироваться</Button>
							</div>
						</form>
					</div>
				)}
			</div>
		</div>
	)
}

export default RegisterPage
