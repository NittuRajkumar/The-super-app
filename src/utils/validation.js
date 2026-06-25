export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const usernameRegex = /^[a-zA-Z0-9]+$/
export const mobileRegex = /^\d{10}$/

export function validateRegistration(values) {
  const errors = {}

  if (!values.name?.trim()) {
    errors.name = 'Name is required.'
  } else if (values.name.trim().length < 3) {
    errors.name = 'Name must be at least 3 characters.'
  }

  if (!values.username?.trim()) {
    errors.username = 'Username is required.'
  } else if (!usernameRegex.test(values.username.trim())) {
    errors.username = 'Username must be alphanumeric without spaces.'
  }

  if (!values.email?.trim()) {
    errors.email = 'Email is required.'
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.mobile?.trim()) {
    errors.mobile = 'Mobile number is required.'
  } else if (!mobileRegex.test(values.mobile.trim())) {
    errors.mobile = 'Mobile number must be exactly 10 digits.'
  }

  return errors
}
