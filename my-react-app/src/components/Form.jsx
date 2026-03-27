import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Ім'я повинно містити мінімум 2 символи")
    .required("Ім'я є обов'язковим"),
  email: Yup.string()
    .email('Некоректний формат email')
    .required("Email є обов'язковим"),
  password: Yup.string()
    .min(6, 'Пароль повинен містити мінімум 6 символів')
    .required("Пароль є обов'язковим"),
})

function FormComponent() {
  return (
    <div className="form-card">
      <h2>Форма реєстрації</h2>
      <p className="description">
        Форма створена з використанням Formik та Yup.
      </p>

      <Formik
        initialValues={{
          name: '',
          email: '',
          password: '',
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          alert(`Дані форми:\nІм'я: ${values.name}\nEmail: ${values.email}`)
          resetForm()
        }}
      >
        <Form className="form">
          <div className="form-group">
            <label htmlFor="name">Ім'я</label>
            <Field
              id="name"
              name="name"
              type="text"
              className="input"
              aria-label="Ім'я"
              placeholder="Введіть ім'я"
            />
            <ErrorMessage name="name" component="div" className="error-message" />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Field
              id="email"
              name="email"
              type="email"
              className="input"
              aria-label="Email"
              placeholder="Введіть email"
            />
            <ErrorMessage name="email" component="div" className="error-message" />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <Field
              id="password"
              name="password"
              type="password"
              className="input"
              aria-label="Пароль"
              placeholder="Введіть пароль"
            />
            <ErrorMessage name="password" component="div" className="error-message" />
          </div>

          <button type="submit" className="submit-button">
            Надіслати
          </button>
        </Form>
      </Formik>
    </div>
  )
}

export default FormComponent