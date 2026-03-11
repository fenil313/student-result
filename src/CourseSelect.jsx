import React from 'react';
import { ErrorMessage } from 'formik';

const CourseSelect = ({ label, name, options, fieldProps, error, touched }) => (
  <div className="flex flex-col w-full">
    <label className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400 mb-2 ml-1">
      {label}
    </label>
    <div className="relative">
      <select
        {...fieldProps}
        className={`w-full px-5 py-4 rounded-2xl border-2 transition-all outline-none bg-slate-50 appearance-none cursor-pointer ${
          error && touched ? 'border-red-400 ring-4 ring-red-50' : 'border-slate-100 focus:border-indigo-600 focus:bg-white'
        }`}
      >
        <option value="">Choose Option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
    </div>
    <ErrorMessage name={name} component="div" className="text-red-500 text-[10px] font-bold mt-1 ml-1" />
  </div>
);

export default CourseSelect;