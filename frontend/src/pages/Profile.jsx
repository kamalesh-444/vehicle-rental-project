import { useEffect, useState } from "react";
import api from "../services/api";

export default function Profile() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    profile_image: "",
  });

  const [image, setImage] = useState(null);


  useEffect(() => {

    if (user?.id) {
      loadProfile();
    }

  }, []);


  const loadProfile = async () => {

    try {

      const res = await api.get(`/auth/profile/${user.id}`);

      setProfile(res.data);

    } catch (err) {

      console.log(err);

    }

  };


  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

  };


  const saveProfile = async (e) => {

    e.preventDefault();

    try {

      const res = await api.put(
        `/auth/profile/${user.id}`,
        {
          name: profile.name,
          phone: profile.phone,
          address: profile.address,
        }
      );


      alert(res.data.message);


      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          name: profile.name,
        })
      );


      loadProfile();


    } catch (err) {

      console.log(err);

    }

  };



  const uploadImage = async () => {


    if (!image) {

      return alert("Please select an image");

    }


    if (image.size > 2 * 1024 * 1024) {

      return alert("Image size should be less than 2MB");

    }



    const formData = new FormData();


    formData.append(
      "image",
      image
    );



    try {


      const res = await api.post(

        `/auth/profile/upload/${user.id}`,

        formData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }

      );



      alert(res.data.message);



      setImage(null);



      loadProfile();



    } catch (err) {


      console.log(err);


      alert("Image upload failed");


    }


  };



  return (

    <div className="min-h-screen bg-gray-100 py-10">


      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">


        <div className="text-center">


          <img

            src={

              profile.profile_image

                ? `http://localhost:5000/uploads/${profile.profile_image}?t=${Date.now()}`

                : "https://via.placeholder.com/180"

            }

            alt="Profile"

            className="w-40 h-40 rounded-full object-cover mx-auto border-4 border-blue-600"

          />



          <h2 className="text-3xl font-bold mt-5">

            Owner Profile

          </h2>


        </div>




        {/* Image Upload Section */}

        <div className="mt-6">


          <label className="font-semibold">

            Upload Profile Picture

          </label>



          <input

            type="file"

            accept="image/*"

            className="w-full mt-2"

            onChange={(e) => setImage(e.target.files[0])}

          />



          <button

            type="button"

            onClick={uploadImage}

            className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded mt-4"

          >

            Upload Image

          </button>


        </div>





        {/* Profile Form */}


        <form

          onSubmit={saveProfile}

          className="space-y-5 mt-8"

        >



          <div>

            <label>Name</label>


            <input

              name="name"

              value={profile.name}

              onChange={handleChange}

              className="w-full border p-3 rounded mt-2"

            />


          </div>





          <div>


            <label>Email</label>


            <input

              value={profile.email}

              readOnly

              className="w-full border p-3 rounded mt-2 bg-gray-100"

            />


          </div>





          <div>


            <label>Phone</label>


            <input

              name="phone"

              value={profile.phone || ""}

              onChange={handleChange}

              className="w-full border p-3 rounded mt-2"

            />


          </div>





          <div>


            <label>Address</label>


            <textarea

              rows="4"

              name="address"

              value={profile.address || ""}

              onChange={handleChange}

              className="w-full border p-3 rounded mt-2"

            />


          </div>





          <button

            type="submit"

            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg"

          >

            Save Profile

          </button>



        </form>



      </div>



    </div>

  );

}