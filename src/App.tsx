// import React from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';

// const registrationSchema = Yup.object({
//   name: Yup.string()
//     .required('Name is required')
//     .min(2, 'Name must be at least 2 characters'),
//   email: Yup.string()
//     .email('Invalid email format')
//     .required('Email is required'),
//   password: Yup.string()
//     .required('Password is required')
//     .min(6, 'Password must be at least 6 characters'),
//   confirmPassword: Yup.string()
//     .oneOf([Yup.ref('password')], 'Passwords must match')
//     .required('Confirm Password is required'),
// });

// const App: React.FC = () => {
//   const {handleBlur,handleChange,values,touched,handleSubmit,errors} = useFormik({
//     initialValues: {
//       name: '',
//       email: '',
//       password: '',
//       confirmPassword: '',
//     },
//     validationSchema: registrationSchema,
//  onSubmit: async (values, { resetForm }) => {
//   try {
//     // Create a new user object without confirmPassword
//     const data = {
//       name: values.name,
//       email: values.email,
//       password: values.password,
//     };

//     const response = await fetch('http://localhost:4000/users', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(data),
//     });

//     if (!response.ok) {
//       throw new Error('Failed to register');
//     }

//     const userData = await response.json();
//     console.log('Saved user:', userData);
//     alert('Registration successful!');

//     resetForm();
//   } catch (error: any) {
//     console.error('Error:', error);
//     alert(`Registration failed: ${error.message}`);
//   }
// },

//   });

//   return (
//     <div
//       style={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: '100vh',
//         width: '100vw',
//         background: '#0f1e1b',
//       }}
//     >
//       <div
//         style={{
//           background: '#fff',
//           padding: '2rem',
//           borderRadius: '12px',
//           width: '100%',
//           maxWidth: '400px',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//         }}
//       >
//         <h2 style={{ marginBottom: '1.5rem' }}>Register</h2>
//         <form
//           onSubmit={handleSubmit}
//           style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '1rem' }}
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={values.name}
          
//             onChange={handleChange}
//             onBlur={handleBlur}
//             style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//           {touched.name && errors.name && (
//             <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.name}</div>
//           )}

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={values.email}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//           {touched.email && errors.email && (
//             <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.email}</div>
//           )}

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={values.password}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//           {touched.password && errors.password && (
//             <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.password}</div>
//           )}

//           <input
//             type="password"
//             name="confirmPassword"
//             placeholder="Confirm Password"
//             value={values.confirmPassword}
//             onChange={handleChange}
//             onBlur={handleBlur}
//             style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
//           />
//           {touched.confirmPassword && errors.confirmPassword && (
//             <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.confirmPassword}</div>
//           )}

//           <button
//             type="submit"
//             style={{
//               padding: '0.75rem',
//               borderRadius: '4px',
//               background: '#007bff',
//               color: '#fff',
//               border: 'none',
//               cursor: 'pointer',
//             }}
//           >
//             Register
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch, useAppSelector } from './hooks';
import { addUser, resetRegistrationStatus } from './userSlice';

const registrationSchema = Yup.object({
  name: Yup.string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters'),
  email: Yup.string()
    .email('Invalid email format')
    .required('Email is required'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { users, registrationSuccess } = useAppSelector((state) => state.user);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: registrationSchema,
    onSubmit: (values, { resetForm }) => {
      const userData = {
        name: values.name,
        email: values.email,
        password: values.password,
      };

      dispatch(addUser(userData));
      resetForm();
    },
  });

  const { handleBlur, handleChange, values, touched, handleSubmit, errors } = formik;

  // Reset success status after showing message
  useEffect(() => {
    if (registrationSuccess) {
      alert('Registration successful!');
      dispatch(resetRegistrationStatus());
    }
  }, [registrationSuccess, dispatch]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        width: '100vw',
        background: '#0f1e1b',
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '2rem',
          borderRadius: '12px',
          width: '100%',
          maxWidth: '400px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h2 style={{ marginBottom: '1.5rem' }}>Register</h2>

        {/* Display total users */}
        {users.length > 0 && (
          <div style={{ marginBottom: '1rem', color: '#28a745', fontSize: '0.9rem' }}>
            Total registered users: {users.length}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '1rem' }}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {touched.name && errors.name && <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.name}</div>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {touched.email && errors.email && <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.email}</div>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {touched.password && errors.password && <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.password}</div>}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={values.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <div style={{ color: 'red', fontSize: '0.8rem' }}>{errors.confirmPassword}</div>
          )}

          <button
            type="submit"
            style={{
              padding: '0.75rem',
              borderRadius: '4px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Register
          </button>
        </form>

        {/* Display list of registered users */}
        {users.length > 0 && (
          <div style={{ marginTop: '1.5rem', width: '100%' }}>
            <h4>Registered Users:</h4>
            <ul>
              {users.map((u, index) => (
                <li key={index}>
                  {u.name} - {u.email}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
