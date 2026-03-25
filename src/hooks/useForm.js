import { useState } from 'react'

export function useForm(initialValues) {

  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const {name, value} = e.target
    setValues({...values, [name]:value})
    /* clear error when user types */
    if(errors[name]) setErrors({...errors, [name]:''})
  }

  const validate = () => {
    let newErrors = {}
    if(!values.email) newErrors.email = 'Email is required'
    if(!values.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  return {values, errors, handleChange, validate}
}
