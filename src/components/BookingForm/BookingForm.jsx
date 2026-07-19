import { ErrorMessage, Field, Form, Formik } from 'formik';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import Button from '../Button/Button.jsx';
import css from './BookingForm.module.css';

const schema = Yup.object({
  name: Yup.string().trim().required('Please enter your name.'),
  email: Yup.string()
    .trim()
    .email('Please enter a valid email.')
    .required('Please enter your email.'),
});

export default function BookingForm() {
  return (
    <div className={css.card}>
      <div className={css.titleWrap}>
        <h2>Book your campervan now</h2>
        <p>Stay connected! We are always ready to help you.</p>
      </div>
      <Formik
        initialValues={{ name: '', email: '' }}
        validationSchema={schema}
        onSubmit={(values, actions) => {
          toast.success(`Booking request for ${values.name} was sent.`);
          actions.resetForm();
        }}
      >
        {({ errors, touched }) => (
          <Form className={css.form}>
            <label>
              <span className={css.inputWrap}>
                <Field
                  className={errors.name && touched.name ? css.invalid : ''}
                  name="name"
                  placeholder="Name*"
                />
                {errors.name && touched.name && (
                  <>
                    <span className={css.errorLabel}>Name*</span>
                    <img
                      className={css.errorIcon}
                      src="/input-error-icon.svg"
                      alt=""
                      aria-hidden="true"
                    />
                  </>
                )}
              </span>
              <ErrorMessage className={css.error} name="name" component="span" />
            </label>
            <label>
              <span className={css.inputWrap}>
                <Field
                  className={errors.email && touched.email ? css.invalid : ''}
                  name="email"
                  placeholder="Email*"
                />
                {errors.email && touched.email && (
                  <>
                    <span className={css.errorLabel}>Email*</span>
                    <img
                      className={css.errorIcon}
                      src="/input-error-icon.svg"
                      alt=""
                      aria-hidden="true"
                    />
                  </>
                )}
              </span>
              <ErrorMessage
                className={css.error}
                name="email"
                component="span"
              />
            </label>
            <Button type="submit" className={css.submit}>
              Send
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
