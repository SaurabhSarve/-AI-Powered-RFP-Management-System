import { useCallback, useState } from 'react';

/**
 * useForm - lightweight form state + validation hook
 *
 * @param {object} initialValues - { field1: '', field2: ... }
 * @param {function} validate - optional sync validator: (values) => errors (object)
 * @param {function} onSubmit - callback when form is valid and submitted: (values) => Promise|void
 *
 * Returns:
 * { values, errors, touched, handleChange, handleBlur, handleSubmit, reset, setFieldValue, isSubmitting }
 */
export default function useForm(initialValues = {}, validate = null, onSubmit = null) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setFieldValue = useCallback((field, value) => {
    setValues(v => ({ ...v, [field]: value }));
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setValues(v => ({ ...v, [name]: val }));
  }, []);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched(t => ({ ...t, [name]: true }));
    if (typeof validate === 'function') {
      const errs = validate(values) || {};
      setErrors(errs);
    }
  }, [validate, values]);

  const reset = useCallback((nextValues = initialValues) => {
    setValues(nextValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const handleSubmit = useCallback(async (e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    let validationErrors = {};
    if (typeof validate === 'function') {
      validationErrors = validate(values) || {};
      setErrors(validationErrors);
      setTouched(Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    }

    const hasErrors = Object.keys(validationErrors).length > 0;
    if (hasErrors) {
      return { success: false, errors: validationErrors };
    }

    if (typeof onSubmit === 'function') {
      try {
        setIsSubmitting(true);
        const result = await onSubmit(values);
        setIsSubmitting(false);
        return { success: true, result };
      } catch (err) {
        setIsSubmitting(false);
        // allow caller to handle errors
        return { success: false, error: err };
      }
    } else {
      return { success: true };
    }
  }, [validate, values, onSubmit]);

  return {
    values,
    setValues,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setFieldValue
  };
}
