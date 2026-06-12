// import { useState } from "react";

// function RentalForm() {

//   const [formData, setFormData] = useState({
//     image: null,
//     name: "",
//     amount: "",
//     description: "",
//   });

//   const handleChange = (e) => {

//     const { name, value, files } = e.target;

//     if (name === "image") {
//       setFormData({
//         ...formData,
//         image: files[0],
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value,
//       });
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log(formData);

//     alert("Rental Equipment Added");
//   };

//   return (

//     <form
//       onSubmit={handleSubmit}
//       className="shadow p-4 rounded bg-light"
//     >

//       {/* Image Upload */}

//       <div className="mb-3">
//         <label className="form-label">
//           Equipment Image
//         </label>

//         <input
//           type="file"
//           className="form-control"
//           name="image"
//           onChange={handleChange}
//           required
//         />
//       </div>

//       {/* Equipment Name */}

//       <div className="mb-3">
//         <label className="form-label">
//           Equipment Name
//         </label>

//         <input
//           type="text"
//           className="form-control"
//           name="name"
//           placeholder="Enter equipment name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       {/* Amount Per Day */}

//       <div className="mb-3">
//         <label className="form-label">
//           Amount Per Day
//         </label>

//         <input
//           type="number"
//           className="form-control"
//           name="amount"
//           placeholder="Enter amount"
//           value={formData.amount}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       {/* Description */}

//       <div className="mb-3">
//         <label className="form-label">
//           Description
//         </label>

//         <textarea
//           className="form-control"
//           rows="4"
//           name="description"
//           placeholder="Enter description"
//           value={formData.description}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       {/* Submit Button */}

//       <button
//         type="submit"
//         className="btn btn-success w-100"
//       >
//         Submit
//       </button>

//     </form>
//   );
// }

// export default RentalForm;

import { useState } from "react";
import axios from "axios";
function RentalForm({ addRental }) {

  const [formData, setFormData] = useState({
    image: null,
    name: "",
    amount: "",
    description: "",
  });

  const handleChange = (e) => {


    const { name, value } = e.target;

  setFormData({
    ...formData,
    [name]: value,
  });

    };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const user = JSON.parse(
        localStorage.getItem("user")
    );
    console.log(user);
    const rentalData = {

        user_id: user.id,

        image: formData.image,

        name: formData.name,

        amount_per_day: formData.amount,

        description: formData.description
    };
    console.log(rentalData);
    try {

        const response = await axios.post(
            "http://localhost:5000/add-rental",
            rentalData
        );

        alert(response.data.message);
    } catch (error) {

        console.log(error);

        alert("Error adding rental");
    }
};

  return (

    <form
      onSubmit={handleSubmit}
      className="shadow p-4 rounded bg-light"
    >

      {/* Image */}

      <div className="mb-3">

        <label className="form-label">
          Equipment Image
        </label>

        <input
          type="text"
          className="form-control"
          name="image"
          placeholder="Enter image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

      </div>

      {/* Name */}

      <div className="mb-3">

        <label className="form-label">
          Equipment Name
        </label>

        <input
          type="text"
          className="form-control"
          name="name"
          placeholder="Enter equipment name"
          value={formData.name}
          onChange={handleChange}
          required
        />

      </div>

      {/* Amount */}

      <div className="mb-3">

        <label className="form-label">
          Amount Per Day
        </label>

        <input
          type="number"
          className="form-control"
          name="amount"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

      </div>

      {/* Description */}

      <div className="mb-3">

        <label className="form-label">
          Description
        </label>

        <textarea
          className="form-control"
          rows="4"
          name="description"
          placeholder="Enter description"
          value={formData.description}
          onChange={handleChange}
          required
        />

      </div>

      <button
        type="submit"
        className="btn btn-success w-100"
      >
        Submit
      </button>

    </form>
  );
}

export default RentalForm;