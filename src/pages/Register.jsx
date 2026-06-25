import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../store/useStore'
import { validateRegistration } from '../utils/validation'
import ErrorMessage from '../components/ErrorMessage'

const initialForm = {
  name: '',
  username: '',
  email: '',
  mobile: '',
}

function RegistrationField({ label, id, value, onChange, error, type = 'text', inputMode }) {
  return (
    <label className="block">
      <span className="mb-2 inline-block text-sm font-semibold text-slate-200">{label}</span>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-rose-300">
          {error}
        </p>
      ) : null}
    </label>
  )
}

function Register() {
  const navigate = useNavigate()
  const setUser = useStore((state) => state.setUser)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setErrors(validateRegistration(form))
  }, [form])

  const isValid = useMemo(() => Object.keys(errors).length === 0, [errors])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    const validation = validateRegistration(form)

    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }

    setUser({
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      mobile: form.mobile.trim(),
    })
    navigate('/categories')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-400/80">Super App</p>
          <h1 className="text-3xl font-semibold text-slate-100 sm:text-4xl">Create your profile</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Register to personalize your dashboard and begin discovering tailored movie content.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <RegistrationField
            id="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
            error={submitted && errors.name}
            type="text"
          />
          <RegistrationField
            id="username"
            label="Username"
            value={form.username}
            onChange={handleChange}
            error={submitted && errors.username}
            type="text"
          />
          <RegistrationField
            id="email"
            label="Email"
            value={form.email}
            onChange={handleChange}
            error={submitted && errors.email}
            type="email"
          />
          <RegistrationField
            id="mobile"
            label="Mobile Number"
            value={form.mobile}
            onChange={handleChange}
            error={submitted && errors.mobile}
            type="tel"
            inputMode="numeric"
          />

          <button
            type="submit"
            disabled={!isValid}
            className="inline-flex w-full items-center justify-center rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700"
          >
            Continue to categories
          </button>

          {!isValid && submitted ? (
            <ErrorMessage message="Please fix validation errors before continuing." />
          ) : null}
        </form>
      </div>
    </main>
  )
}

export default Register
