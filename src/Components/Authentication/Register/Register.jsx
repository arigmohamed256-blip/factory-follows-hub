import { useFormik } from "formik";
import * as Yup from "yup";
import { supabase } from "../../../services/supabase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {

    let navigation= useNavigate()
    let [errorMessage,setErrorMessage]=useState("")
    let validator= Yup.object().shape(
        {
          firstName: Yup.string().when("role", {
            is: "client",
            then: () =>
                Yup.string().min(3,"invalid name").max(20,"invalid name").required("First name is required")}),
            lastName: Yup.string().when("role", {
            is: "client",
            then: () =>
                Yup.string().min(3,"invalid name").max(20,"invalid name").required("Last name is required")}),
            email: Yup.string().min(15).max(30).email("invalid email").required("email is required"),
            password: Yup.string().min(8,"password must be at least 8").max(20,"password too long").required("password is required"),
            phone: Yup.string().matches(/^01[0125][0-9]{8}$/, "invalid egyptian phone").required("phone is required"),
            role: Yup.string().required("role is required"),
            factoryName: Yup.string().when("role", {
            is: "factory",
            then: () =>
                Yup.string() .required("factory name is required")}),
                factoryAddress: Yup.string().when("role", {
            is: "factory",
            then: () =>
                Yup.string().required("factory address is required")}),
            industryCategory: Yup.string().when("role", {
  is: "factory",
  then: () =>
    Yup.string().required("industry category is required"),
}),
        }
    )
    async function registerSubmit(values) {

  setErrorMessage("")

  const { data, error } =
    await supabase.auth.signUp({

      email: values.email,
      password: values.password,
    })
    

  if (error) {

    setErrorMessage(error.message)

  }else {

    const user = data?.user

    const { error: profileError } =
      await supabase
        .from("profiles")
        .insert([

          {
            id: user.id,
            role: values.role,
            email: values.email,
            phone: values.phone,
          },

        ])
  if (profileError) {
    console.log(profileError)
    setErrorMessage(profileError.message);
    return;
  }

  // 3) If CLIENT → insert into clients table
  if (values.role === "client") {
    const { error: clientError } = await supabase
      .from("clients")
      .insert([
        {
          id: user.id,
          first_name: values.firstName,
          last_name: values.lastName,
        },
      ]);

    if (clientError) {
      setErrorMessage(clientError.message);
      return;
    }
  }

  // 4) If FACTORY → insert into factories table
  if (values.role === "factory") {
    const { error: factoryError } = await supabase
      .from("factories")
      .insert([
        {
          id: user.id,
          factory_name: values.factoryName,
          factory_address: values.factoryAddress,
          industry_category: values.industryCategory,
        },
      ]);

    if (factoryError) {
      setErrorMessage(factoryError.message);
      return;
    }
  }

  // 5) Success → redirect
  navigation("/");
}
}

let formData = useFormik({

  initialValues: {
  firstName: "",
  lastName: "",
    email: "",
    password: "",
    phone: "",
    role: "client",
    factoryName: "",
    factoryAddress: "",
    industryCategory: "",
  },

  validationSchema: validator,

  onSubmit: registerSubmit,

})



return (
  <>
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-4 py-10">

      {/* Card */}
      <div className="w-full max-w-md bg-[#162235]/90 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl">

        {/* Logo */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            F
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-white">
          Create an Account
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-7">
          Join Factory Fellows Hub today
        </p>

        {/* Error */}
        {errorMessage ? (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-xl mb-4 text-sm">
            {errorMessage}
          </div>
        ) : null}

        {/* Form */}
        <form
          onSubmit={formData.handleSubmit}
          className="space-y-5"
        >

          {/* Role Toggle */}
          <div className="bg-[#0F172A] p-1 rounded-2xl flex">

            <button
              type="button"
              onClick={() =>
                formData.setFieldValue("role", "client")
              }
              className={`w-1/2 py-3 rounded-xl font-medium transition-all duration-300
              ${
                formData.values.role === "client"
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-white shadow-lg"
                  : "text-gray-400"
              }`}
            >
              Customer
            </button>

            <button
              type="button"
              onClick={() =>
                formData.setFieldValue("role", "factory")
              }
              className={`w-1/2 py-3 rounded-xl font-medium transition-all duration-300
              ${
                formData.values.role === "factory"
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                  : "text-gray-400"
              }`}
            >
              Factory
            </button>

          </div>

          {/* Client Fields */}
          {formData.values.role === "client" ? (
            <>
<div className="grid grid-cols-2 gap-4">

  {/* First Name */}

  <div>

    <label className="text-sm text-sm mb-2 block text-gray-300">
      First Name
    </label>

    <input
      type="text"
      name="firstName"
      placeholder="John"
      value={formData.values.firstName}
      onChange={formData.handleChange}
      onBlur={formData.handleBlur}
  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400 transition-all duration-300"
    />

    {formData.errors.firstName &&
    formData.touched.firstName ? (

      <p className="text-red-500 text-sm mt-1">
        {formData.errors.firstName}
      </p>

    ) : null}

  </div>

  {/* Last Name */}

  <div>

    <label className="text-sm text-sm mb-2 block text-gray-300">
      Last Name
    </label>

    <input
      type="text"
      name="lastName"
      placeholder="Doe"
      value={formData.values.lastName}
      onChange={formData.handleChange}
      onBlur={formData.handleBlur}
  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400 transition-all duration-300"
    />

    {formData.errors.lastName &&
    formData.touched.lastName ? (

      <p className="text-red-500 text-sm mt-1">
        {formData.errors.lastName}
      </p>

    ) : null}

  </div>

</div>

            </>
          ) : (
            <>
              <div>
                <label className="text-gray-300 text-sm mb-2 block">
                  Factory Name
                </label>

                <input
                  type="text"
                  name="factoryName"
                  value={formData.values.factoryName}
                  onChange={formData.handleChange}
                  onBlur={formData.handleBlur}
                  placeholder="Acme Manufacturing"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
                />

                {formData.errors.factoryName &&
                formData.touched.factoryName ? (
                  <p className="text-red-400 text-sm mt-1">
                    {formData.errors.factoryName}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block">
                  Factory Address
                </label>

                <input
                  type="text"
                  name="factoryAddress"
                  value={formData.values.factoryAddress}
                  onChange={formData.handleChange}
                  onBlur={formData.handleBlur}
                  placeholder="123 Industrial Blvd"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
                />

                {formData.errors.factoryAddress &&
                formData.touched.factoryAddress ? (
                  <p className="text-red-400 text-sm mt-1">
                    {formData.errors.factoryAddress}
                  </p>
                ) : null}
              </div>
              <div>

  <label className="text-gray-300 text-sm mb-2 block">
    Industry Category
  </label>

  <select
    name="industryCategory"
    value={formData.values.industryCategory}
    onChange={formData.handleChange}
    onBlur={formData.handleBlur}
    className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-400"
  >

    <option value="">
      Select Industry
    </option>

    <option value="Textile Manufacturing">
      Textile Manufacturing
    </option>

    <option value="Food & Beverage">
      Food & Beverage
    </option>

    <option value="Electronics Manufacturing">
      Electronics Manufacturing
    </option>

    <option value="Plastic Manufacturing">
      Plastic Manufacturing
    </option>

    <option value="Packaging">
      Packaging
    </option>

    <option value="Furniture Manufacturing">
      Furniture Manufacturing
    </option>

    <option value="Chemical Manufacturing">
      Chemical Manufacturing
    </option>

    <option value="Automotive Parts">
      Automotive Parts
    </option>

    <option value="Metal Fabrication">
      Metal Fabrication
    </option>

    <option value="Medical Supplies">
      Medical Supplies
    </option>

    <option value="Paper Manufacturing">
      Paper Manufacturing
    </option>

    <option value="Cosmetics Manufacturing">
      Cosmetics Manufacturing
    </option>

    <option value="Construction Materials">
      Construction Materials
    </option>

    <option value="Agriculture Products">
      Agriculture Products
    </option>

    <option value="Leather Manufacturing">
      Leather Manufacturing
    </option>

    <option value="Glass Manufacturing">
      Glass Manufacturing
    </option>

    <option value="Pharmaceutical Manufacturing">
      Pharmaceutical Manufacturing
    </option>

    <option value="Home Appliances">
      Home Appliances
    </option>

    <option value="Printing & Publishing">
      Printing & Publishing
    </option>

    <option value="Other">
      Other
    </option>

  </select>

  {formData.errors.industryCategory &&
  formData.touched.industryCategory ? (

    <p className="text-red-400 text-sm mt-1">
      {formData.errors.industryCategory}
    </p>

  ) : null}

</div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm mb-2 block">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.values.email}
              onChange={formData.handleChange}
              onBlur={formData.handleBlur}
              placeholder="john@example.com"
              className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />

            {formData.errors.email &&
            formData.touched.email ? (
              <p className="text-red-400 text-sm mt-1">
                {formData.errors.email}
              </p>
            ) : null}
          </div>

          {/* Phone */}
          <div>
            <label className="text-gray-300 text-sm mb-2 block">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.values.phone}
              onChange={formData.handleChange}
              onBlur={formData.handleBlur}
              placeholder="+20 1012345678"
              className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />

            {formData.errors.phone &&
            formData.touched.phone ? (
              <p className="text-red-400 text-sm mt-1">
                {formData.errors.phone}
              </p>
            ) : null}
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300 text-sm mb-2 block">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.values.password}
              onChange={formData.handleChange}
              onBlur={formData.handleBlur}
              placeholder="••••••••"
              className="w-full bg-[#0F172A] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />

            {formData.errors.password &&
            formData.touched.password ? (
              <p className="text-red-400 text-sm mt-1">
                {formData.errors.password}
              </p>
            ) : null}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`w-full py-3 rounded-xl text-white font-semibold text-lg transition-all duration-300 shadow-lg
            ${
              formData.values.role === "client"
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 hover:scale-[1.02]"
                : "bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-[1.02]"
            }`}
          >
            {formData.values.role === "client"
              ? "Create Customer Account"
              : "Create Factory Account"}
          </button>

          {/* Footer */}
          <p className="text-center text-gray-500 text-sm">
            Already have an account?{" "}
            <span
            onClick={() => navigation("/login")}
            className="text-cyan-400 cursor-pointer hover:underline">
              Sign in
            </span>
          </p>

        </form>
      </div>
    </div>
  </>
);
}



//   return (
//     <>
// <div className="min-h-screen bg-gray-100 flex items-center justify-center py-10">

//   <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">

//     <h1 className="text-3xl font-bold text-center mb-6">
//       Register Now
//     </h1>

//     {errorMessage ? (
//       <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
//         {errorMessage}
//       </div>
//     ) : null}

//     <form
//       onSubmit={formData.handleSubmit}
//       className="space-y-4"
//     >

//       {/* Role */}

//       <div>
//         <label className="block mb-2 font-medium">
//           Role
//         </label>

//         <select
//           name="role"
//           value={formData.values.role}
//           onChange={formData.handleChange}
//           className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           <option value="client">
//             Client
//           </option>

//           <option value="factory">
//             Factory
//           </option>
//         </select>
//       </div>

//       {/* Client */}

//       {formData.values.role === "client" ? (
//         <>

//           <div>
//             <label className="block mb-2 font-medium">
//               User Name
//             </label>

//             <input
//               type="text"
//               name="userName"
//               value={formData.values.userName}
//               onChange={formData.handleChange}
//               onBlur={formData.handleBlur}
//               className="w-full border border-gray-300 rounded-lg p-3"
//             />

//             {formData.errors.userName &&
//             formData.touched.userName ? (

//               <p className="text-red-500 text-sm mt-1">
//                 {formData.errors.userName}
//               </p>

//             ) : null}
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">
//               Age
//             </label>

//             <input
//               type="number"
//               name="age"
//               value={formData.values.age}
//               onChange={formData.handleChange}
//               onBlur={formData.handleBlur}
//               className="w-full border border-gray-300 rounded-lg p-3"
//             />

//             {formData.errors.age &&
//             formData.touched.age ? (

//               <p className="text-red-500 text-sm mt-1">
//                 {formData.errors.age}
//               </p>

//             ) : null}
//           </div>

//         </>
//       ) : (

//         <>
//           <div>
//             <label className="block mb-2 font-medium">
//               Factory Name
//             </label>

//             <input
//               type="text"
//               name="factoryName"
//               value={formData.values.factoryName}
//               onChange={formData.handleChange}
//               onBlur={formData.handleBlur}
//               className="w-full border border-gray-300 rounded-lg p-3"
//             />

//             {formData.errors.factoryName &&
//             formData.touched.factoryName ? (

//               <p className="text-red-500 text-sm mt-1">
//                 {formData.errors.factoryName}
//               </p>

//             ) : null}
//           </div>

//           <div>
//             <label className="block mb-2 font-medium">
//               Factory Address
//             </label>

//             <input
//               type="text"
//               name="factoryAddress"
//               value={formData.values.factoryAddress}
//               onChange={formData.handleChange}
//               onBlur={formData.handleBlur}
//               className="w-full border border-gray-300 rounded-lg p-3"
//             />

//             {formData.errors.factoryAddress &&
//             formData.touched.factoryAddress ? (

//               <p className="text-red-500 text-sm mt-1">
//                 {formData.errors.factoryAddress}
//               </p>

//             ) : null}
//           </div>

//         </>
//       )}

//       {/* Email */}

//       <div>
//         <label className="block mb-2 font-medium">
//           Email
//         </label>

//         <input
//           type="email"
//           name="email"
//           value={formData.values.email}
//           onChange={formData.handleChange}
//           onBlur={formData.handleBlur}
//           className="w-full border border-gray-300 rounded-lg p-3"
//         />

//         {formData.errors.email &&
//         formData.touched.email ? (

//           <p className="text-red-500 text-sm mt-1">
//             {formData.errors.email}
//           </p>

//         ) : null}
//       </div>

//       {/* Password */}

//       <div>
//         <label className="block mb-2 font-medium">
//           Password
//         </label>

//         <input
//           type="password"
//           name="password"
//           value={formData.values.password}
//           onChange={formData.handleChange}
//           onBlur={formData.handleBlur}
//           className="w-full border border-gray-300 rounded-lg p-3"
//         />

//         {formData.errors.password &&
//         formData.touched.password ? (

//           <p className="text-red-500 text-sm mt-1">
//             {formData.errors.password}
//           </p>

//         ) : null}
//       </div>

//       {/* Phone */}

//       <div>
//         <label className="block mb-2 font-medium">
//           Phone Number
//         </label>

//         <input
//           type="tel"
//           name="phone"
//           value={formData.values.phone}
//           onChange={formData.handleChange}
//           onBlur={formData.handleBlur}
//           className="w-full border border-gray-300 rounded-lg p-3"
//         />

//         {formData.errors.phone &&
//         formData.touched.phone ? (

//           <p className="text-red-500 text-sm mt-1">
//             {formData.errors.phone}
//           </p>

//         ) : null}
//       </div>

//       {/* Button */}

//       <button
//         type="submit"
//         className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition duration-300"
//       >
//         Submit
//       </button>

//     </form>

//   </div>

// </div>
// </>
//     )
// }