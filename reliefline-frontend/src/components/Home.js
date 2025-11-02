import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container mt-5">
      <h1>Welcome to ReliefLine Emergency Response System</h1>
      <p className="lead">A platform for managing emergency responses and volunteers</p>
      <div className="mt-4">
        <Link to="/users" className="btn btn-primary">Manage Users</Link>
      </div>
    </div>
  );
};

export default Home;