import React, { useState } from "react";
import "./Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);         

  const [user, setUser] = useState({
    name: "Inaya Noshin",
    username: "inayanoshin",
    email: "inaya123@gmail.com",
    phone: "9526255190",
    address: "Kochi, Kerala",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setIsEditing(false);

   
  };

  return (
    <div className="profile-container">
      <h1>Profile</h1>

      <div className="profile-card">
        <div className="profile-img">
          <img
            src="https://th.bing.com/th/id/OIP.j5CuwiwqqkftRFVIRhwBcAHaHa?w=190&h=175&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
            alt="Profile"
          />
        </div>

        <div className="profile-details">

          {isEditing ? (
            <>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                placeholder="Name"
              />

              <input
                type="text"
                name="username"
                value={user.username}
                onChange={handleChange}
                placeholder="Username"
              />

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email"
              />

              <input
                type="text"
                name="phone"
                value={user.phone}
                onChange={handleChange}
                placeholder="Phone"
              />

              <input
                type="text"
                name="address"
                value={user.address}
                onChange={handleChange}
                placeholder="Address"
              />

              <button className="edit-btn" onClick={handleSave}>       
                Save
              </button>
            </>
          ) : (
            <>
              <h2>{user.name}</h2>

              <p>
                <strong>Username:</strong> {user.username}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Phone:</strong> {user.phone}
              </p>

              <p>
                <strong>Address:</strong> {user.address}
              </p>

              <button
                className="edit-btn"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;