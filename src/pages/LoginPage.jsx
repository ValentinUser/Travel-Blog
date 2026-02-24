import CustomInput from '../ui/CustomInput'
import Button from '../ui/Button'
import CustomLink from '../ui/CustomLink'
import { useForm } from 'react-hook-form'
import fetchLogin from '../api/fetchLogin'
import { useContext, useState } from 'react'
import { MyData } from '../components/DataProvider'
import { useNavigate } from 'react-router-dom'

function LoginPage() {
	const [err, setErr] = useState('')
	const { userToken, setUserToken } = useContext(MyData)
	const navigate = useNavigate()
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({ mode: 'onChange' })

	const onSubmit = async data => {
		try {
			const res = await fetchLogin(data)
			setUserToken(res.token)
			localStorage.setItem('token', res.token)
		} catch (error) {
			if (error.message === 'Bad credentials.') {
				setErr('Неверный логин или пароль')
			}
			console.error('<<<', error.message, '>>>')
		}
	}

	return (
		<div className='container'>
			<div className='rounded-xl bg-white h-185 pt-6'>
				{userToken ? (
					navigate('/')
				) : (
					<div className='w-173.75 mx-auto'>
						<form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col items-center relative'>
							<h2 className='descriptionTitle font-poppins600'>Вход в профиль</h2>
							<CustomInput
								idName={'email'}
								text={'Логин'}
								placeholder={'Email'}
								error={errors.email}
								type='email'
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
							<CustomInput
								idName={'password'}
								text={'Пароль'}
								placeholder={'Пароль'}
								error={errors.password}
								type='password'
								{...register('password', {
									required: 'Пароль обязателен',
									minLength: { value: 8, message: 'Длина пароля не менее 8 символов' },
									maxLength: { value: 30, message: 'Пароль слишком длинный' },
									onChange: () => setErr(''),
								})}
							/>
							<div className='flex w-full justify-between'>
								<CustomLink to={'/register'}>Зарегистрироваться</CustomLink>
								<Button type='submit'>Войти</Button>
							</div>
						</form>
					</div>
				)}
			</div>
		</div>
	)
}

export default LoginPage
