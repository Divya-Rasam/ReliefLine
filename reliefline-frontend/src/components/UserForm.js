import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

const UserForm = () => {
  const [user, setUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'VOLUNTEER'
  });
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      // If ID is present, we're editing an existing user
      setIsEditing(true);
      axios.get(`http://localhost:8080/api/users/${id}`)
        .then(response => {
          setUser(response.data);
        })
        .catch(error => {
          console.error('Error fetching user:', error);
        });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      // Update existing user
      axios.put(`http://localhost:8080/api/users/${id}`, user)
        .then(() => {
          navigate('/users');
        })
        .catch(error => {
          console.error('Error updating user:', error);
        });
    } else {
      // Create new user
      axios.post('http://localhost:8080/api/users', user)
        .then(() => {
          navigate('/users');
        })
        .catch(error => {
          console.error('Error creating user:', error);
        });
    }
  };

  return (
    <div className="container mt-4">
      <h2>{isEditing ? 'Edit User' : 'Add New User'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={user.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="role" className="form-label">Role</label>
          <select
            className="form-control"
            id="role"
            name="role"
            value={user.role}
            onChange={handleChange}
            required
          >
            <option value="VOLUNTEER">Volunteer</option>
            <option value="COORDINATOR">Coordinator</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update' : 'Create'}
        </button>
        <Link to="/users" className="btn btn-secondary ml-2">Cancel</Link>
      </form>
    </div>
  );
};

export default UserForm;