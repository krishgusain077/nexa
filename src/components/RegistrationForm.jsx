import { useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FOCUS_OPTIONS = [
  { value: 'production-planning', label: 'Production planning' },
  { value: 'workflow-improvement', label: 'Workflow improvement' },
  { value: 'engineering-support', label: 'Engineering support' },
];

const INITIAL_VALUES = {
  name: '',
  email: '',
  organization: '',
  focusArea: '',
  consent: false,
};

function validateFields(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedOrg = values.organization.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (trimmedEmail.length > 254 || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (trimmedOrg.length > 120) {
    errors.organization = 'Organization name must be 120 characters or fewer.';
  }

  if (!FOCUS_OPTIONS.some((opt) => opt.value === values.focusArea)) {
    errors.focusArea = 'Please select a focus area.';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm that you agree to be contacted.';
  }

  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const organizationRef = useRef(null);
  const focusAreaRef = useRef(null);
  const consentRef = useRef(null);

  function focusFirstInvalid(validationErrors) {
    const fieldOrder = [
      ['name', nameRef],
      ['email', emailRef],
      ['organization', organizationRef],
      ['focusArea', focusAreaRef],
      ['consent', consentRef],
    ];

    for (const [key, ref] of fieldOrder) {
      if (validationErrors[key] && ref.current) {
        ref.current.focus();
        break;
      }
    }
  }

  function handleFieldChange(field, nextValue) {
    const updatedValues = { ...values, [field]: nextValue };
    setValues(updatedValues);

    if (hasSubmitted) {
      setErrors(validateFields(updatedValues));
    }
  }

  function handleBlur() {
    if (hasSubmitted) {
      setErrors(validateFields(values));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);
    setStatus({ type: '', message: '' });

    const validationErrors = validateFields(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      focusFirstInvalid(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          organization: values.organization.trim(),
          focusArea: values.focusArea,
          consent: values.consent,
        }),
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok && payload?.success === true) {
        setStatus({
          type: 'success',
          message:
            'Thanks. Your enquiry was received by the local registration endpoint.',
        });
        setValues(INITIAL_VALUES);
        setErrors({});
        setHasSubmitted(false);
      } else {
        setStatus({
          type: 'error',
          message:
            'We could not process the enquiry. Please review the form and try again.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'We could not process the enquiry. Please review the form and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const isError = status.type === 'error';

  return (
    <section
      id="register"
      aria-labelledby="registration-title"
      className={styles.section}
    >
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.header}>
            <h2 id="registration-title" className={styles.heading}>
              Let’s talk about your project
            </h2>
            <p className={styles.intro}>
              Share your details and preferred focus. We will review your
              enquiry.
            </p>
          </div>

          <form
            className={styles.card}
            noValidate
            onSubmit={handleSubmit}
          >
            <div className={styles.fieldGroup}>
              <label htmlFor="full-name" className={styles.label}>
                Full name
              </label>
              <input
                ref={nameRef}
                id="full-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                placeholder="Your name"
                value={values.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'full-name-error' : undefined}
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              />
              {errors.name && (
                <p id="full-name-error" className={styles.errorText}>
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="work-email" className={styles.label}>
                Work email
              </label>
              <input
                ref={emailRef}
                id="work-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                placeholder="name@company.com"
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'work-email-error' : undefined}
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
              />
              {errors.email && (
                <p id="work-email-error" className={styles.errorText}>
                  {errors.email}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="organization" className={styles.label}>
                Organization <span className={styles.optional}>(optional)</span>
              </label>
              <input
                ref={organizationRef}
                id="organization"
                name="organization"
                type="text"
                autoComplete="organization"
                maxLength={120}
                placeholder="Company or plant name"
                value={values.organization}
                onChange={(e) =>
                  handleFieldChange('organization', e.target.value)
                }
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.organization)}
                aria-describedby={
                  errors.organization ? 'organization-error' : undefined
                }
                className={`${styles.input} ${errors.organization ? styles.inputError : ''}`}
              />
              {errors.organization && (
                <p id="organization-error" className={styles.errorText}>
                  {errors.organization}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="focus-area" className={styles.label}>
                Focus area
              </label>
              <select
                ref={focusAreaRef}
                id="focus-area"
                name="focusArea"
                required
                value={values.focusArea}
                onChange={(e) => handleFieldChange('focusArea', e.target.value)}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.focusArea)}
                aria-describedby={
                  errors.focusArea ? 'focus-area-error' : undefined
                }
                className={`${styles.select} ${errors.focusArea ? styles.inputError : ''}`}
              >
                <option value="">Select an area</option>
                {FOCUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.focusArea && (
                <p id="focus-area-error" className={styles.errorText}>
                  {errors.focusArea}
                </p>
              )}
            </div>

            <div className={styles.checkboxGroup}>
              <label htmlFor="consent" className={styles.checkboxLabel}>
                <input
                  ref={consentRef}
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  onChange={(e) =>
                    handleFieldChange('consent', e.target.checked)
                  }
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  className={styles.checkbox}
                />
                <span>I agree to be contacted about this enquiry.</span>
              </label>
              {errors.consent && (
                <p id="consent-error" className={styles.errorText}>
                  {errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting ? 'Sending...' : 'Send enquiry'}
            </button>

            <div
              role={isError ? 'alert' : 'status'}
              aria-live={isError ? 'assertive' : 'polite'}
              className={
                status.message
                  ? `${styles.statusBox} ${isError ? styles.statusError : styles.statusSuccess}`
                  : styles.statusEmpty
              }
            >
              {status.message}
            </div>
          </form>

          <p id="privacy" className={styles.privacy}>
            Contact details entered in this form are used to respond to this
            enquiry. The supplied local API validates requests and returns an
            acknowledgement; it does not store personal data.
          </p>
        </div>
      </div>
    </section>
  );
}
