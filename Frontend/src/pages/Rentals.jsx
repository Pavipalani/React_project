// import EquipmentCard from "./EquipmentCard";
// import equipmentData from "./equipmentData";
// import Nav from './Navbar';
// import Foot from './Footer';
// import RentalForm from './RentalForm';
// function Rentals() {

//    return (
//     <div className="container mt-4">
//       <h2 className="text-center mb-4">
//         Add Rental Equipment
//       </h2>

//       <RentalForm />
//     </div>
//   );
// }

// export default Rentals;



// import RentalForm from "./RentalForm";
// import EquipmentCard from "./EquipmentCard";

// import Nav from './Navbar';
// import Foot from './Footer';

// import axios from "axios";
// import { useEffect, useState } from "react";

// function Rentals() {

//   const [rentals, setRentals] = useState([]);

// useEffect(() => {

//     fetchRentals();

// }, []);

// const fetchRentals = async () => {

//     try {

//         const response = await axios.get(
//             "http://localhost:5000/rentals"
//         );

//         setRentals(response.data);

//     } catch (error) {

//         console.log(error);
//     }
// };
//   return (
//     <>
//       <Nav />

//       <div className="container mt-4">

//         <h2 className="text-center mb-4">
//           Add Rental Equipment
//         </h2>

//         {/* Form */}
//         <RentalForm />

//         <hr className="my-5" />

//         <h2 className="text-center mb-4">
//           Available Rentals
//         </h2>

//         <div className="row">

//     {rentals.map((item) => (

//         <div
//             className="col-md-4 mb-4"
//             key={item.id}
//         >

//             <EquipmentCard item={item} />

//         </div>
//     ))}

// </div>
//       </div>

//       <Foot />
//     </>
//   );
// }

// export default Rentals;


import { useEffect, useState } from "react";
import axios from "axios";

import RentalForm from "./RentalForm";
import EquipmentCard from "../components/EquipmentCard";

import Nav from "../components/Navbar";
import Foot from "../components/Footer";

function Rentals() {

  const [rentals, setRentals] = useState([]);

  useEffect(() => {

    fetchRentals();

  }, []);

  const fetchRentals = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/rentals"
      );

      setRentals(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <>
      <Nav />

      <div className="container mt-4">

        <h2 className="text-center mb-4">
          Add Rental Equipment
        </h2>

        <RentalForm />

        <hr className="my-4" />

        <h2 className="text-center mb-4">
          Available Rentals
        </h2>

        <div className="row">

          {rentals.map((item) => (

            <div
              className="col-md-4 mb-4"
              key={item.id}
            >

              <EquipmentCard item={item} />

            </div>
          ))}

        </div>

      </div>

      <Foot />
    </>
  );
}

export default Rentals;