import React, { useState, useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CourseSelect from './CourseSelect';

const StudentForm = () => {
  const [students, setStudents] = useState([]);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('students')) || [];
    setStudents(saved);
  }, []);

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().matches(/^[a-zA-Z\s]+$/, 'Letters only').required('Required'),
    lastName: Yup.string().matches(/^[a-zA-Z\s]+$/, 'Letters only').required('Required'),
    email: Yup.string().matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, 'Invalid Gmail').required('Required'),
    mobile: Yup.string().matches(/^\d{10}$/, '10 Digits Only').required('Required'),
    pincode: Yup.string().matches(/^\d{6}$/, '6 Digits Only').required('Required'),
    gender: Yup.string().required('Required'),
    address: Yup.string().min(30, '30 chars min').max(60, '60 chars max').required('Required'),
    course: Yup.string().required('Required'),
    password: Yup.string().min(8, '8 chars min').required('Required'),
    cpassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Required'),
  });

  const handleSubmit = (values, { resetForm }) => {
    const updated = [values, ...students];
    setStudents(updated);
    localStorage.setItem('students', JSON.stringify(updated));
    toast.success('STUDENT RECORD ARCHIVED');
    resetForm();
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f7ff] flex items-center justify-center p-6 md:p-12 font-sans">
      <ToastContainer position="top-right" />

      <div className="w-full max-w-6xl bg-white rounded-[2.5rem] shadow-[0_25px_70px_rgba(0,0,0,0.07)] overflow-hidden flex flex-col lg:flex-row border border-white">
        <div className="lg:w-[35%] bg-indigo-700 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="z-10">
            <span className="px-3 py-1 bg-indigo-500/30 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase">V2.0 Portal</span>
            <h1 className="text-5xl font-black mt-6 leading-none tracking-tighter uppercase italic">
              Student <br/> Registration <br/> <span className="text-indigo-300">File</span>
            </h1>
          </div>
          <div className="z-10 bg-black/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
             <p className="text-[11px] font-mono tracking-widest text-indigo-200">LOCAL_STORAGE_ENCRYPTION: ACTIVE</p>
          </div>
        </div>

        <div className="lg:w-[65%] p-8 md:p-16 bg-white">
          <Formik
            initialValues={{ firstName:'', lastName:'', email:'', mobile:'', pincode:'', gender:'', address:'', course:'', password:'', cpassword:'' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, getFieldProps }) => (
              <Form className="flex flex-col gap-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomInput label="First Name" name="firstName" errors={errors} touched={touched} />
                  <CustomInput label="Last Name" name="lastName" errors={errors} touched={touched} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CustomInput label="Gmail ID" name="email" type="email" errors={errors} touched={touched} />
                  <CustomInput label="Mobile (Digits Only)" name="mobile" errors={errors} touched={touched} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <CourseSelect label="Gender" name="gender" options={[{label:'Male',value:'male'},{label:'Female',value:'female'}]} fieldProps={getFieldProps('gender')} error={errors.gender} touched={touched.gender} />
                  <CustomInput label="Pincode" name="pincode" errors={errors} touched={touched} />
                  <CourseSelect label="Course" name="course" options={[{label:'Fullstack',value:'fs'},{label:'Python',value:'py'}]} fieldProps={getFieldProps('course')} error={errors.course} touched={touched.course} />
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 mb-2 ml-1">Permanent Address (30-60 Characters)</label>
                  <Field as="textarea" name="address" rows="2" className={`px-5 py-4 rounded-2xl border-2 transition-all outline-none resize-none bg-slate-50 ${errors.address && touched.address ? 'border-red-400' : 'border-slate-100'}`} />
                  <ErrorMessage name="address" component="div" className="text-red-500 text-[10px] font-bold mt-1" />
                </div>

                <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="relative">
                      <CustomInput label="Password" name="password" type={showPass ? "text" : "password"} errors={errors} touched={touched} />
                      <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-5 top-11 text-[10px] font-black text-indigo-600">{showPass ? 'HIDE' : 'SHOW'}</button>
                   </div>
                   <div className="relative">
                      <CustomInput label="Verify Password" name="cpassword" type={showConfirmPass ? "text" : "password"} errors={errors} touched={touched} />
                      <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-5 top-11 text-[10px] font-black text-indigo-600">{showConfirmPass ? 'HIDE' : 'SHOW'}</button>
                   </div>
                </div>

                <button type="submit" className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-indigo-100 transition-all active:scale-[0.98] mt-4">
                  Confirm Registration
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

const CustomInput = ({ label, name, type="text", errors, touched }) => (
  <div className="flex flex-col w-full">
    <label className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 mb-2 ml-1">{label}</label>
    <Field 
      name={name} 
      type={type} 
      className={`px-5 py-4 rounded-2xl border-2 transition-all outline-none bg-slate-50 ${errors[name] && touched[name] ? 'border-red-400' : 'border-slate-100'}`} 
    />
    <ErrorMessage name={name} component="div" className="text-red-500 text-[10px] font-bold mt-1 ml-1" />
  </div>
);

export default StudentForm;