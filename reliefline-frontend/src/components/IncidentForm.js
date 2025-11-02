import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';

const IncidentForm = () => {
  const [incident, setIncident] = useState({
    title: '',
    description: '',
    location: '',
    severity: 'MEDIUM',
    status: 'OPEN'
  });
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      axios.get(`http://localhost:8080/api/incidents/${id}`)
        .then(response => {
          setIncident(response.data);
        })
        .catch(error => {
          console.error('Error fetching incident:', error);
        });
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIncident({
      ...incident,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditing) {
      axios.put(`http://localhost:8080/api/incidents/${id}`, incident)
        .then(() => {
          navigate('/incidents');
        })
        .catch(error => {
          console.error('Error updating incident:', error);
        });
    } else {
      axios.post('http://localhost:8080/api/incidents', incident)
        .then(() => {
          navigate('/incidents');
        })
        .catch(error => {
          console.error('Error creating incident:', error);
        });
    }
  };

  return (
    <div className="container mt-4">
      <h2>{isEditing ? 'Edit Incident' : 'Report New Incident'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            value={incident.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            value={incident.description}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>
        </div>
        <div className="mb-3">
          <label htmlFor="location" className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            id="location"
            name="location"
            value={incident.location}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="severity" className="form-label">Severity</label>
          <select
            className="form-control"
            id="severity"
            name="severity"
            value={incident.severity}
            onChange={handleChange}
            required
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="status" className="form-label">Status</label>
          <select
            className="form-control"
            id="status"
            name="status"
            value={incident.status}
            onChange={handleChange}
            required
          >
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update' : 'Create'}
        </button>
        <Link to="/incidents" className="btn btn-secondary ml-2">Cancel</Link>
      </form>
    </div>
  );
};

export default IncidentForm;