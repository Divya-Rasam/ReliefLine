import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const IncidentList = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/incidents')
      .then(response => {
        setIncidents(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching incidents:', error);
        setLoading(false);
      });
  }, []);

  const deleteIncident = (id) => {
    if (window.confirm('Are you sure you want to delete this incident?')) {
      axios.delete(`http://localhost:8080/api/incidents/${id}`)
        .then(() => {
          setIncidents(incidents.filter(incident => incident.id !== id));
        })
        .catch(error => {
          console.error('Error deleting incident:', error);
        });
    }
  };

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'LOW': return 'bg-success';
      case 'MEDIUM': return 'bg-warning';
      case 'HIGH': return 'bg-danger';
      case 'CRITICAL': return 'bg-dark text-white';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'OPEN': return 'bg-primary';
      case 'IN_PROGRESS': return 'bg-info';
      case 'RESOLVED': return 'bg-success';
      case 'CLOSED': return 'bg-secondary';
      default: return '';
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>Incidents</h2>
      <Link to="/incidents/new" className="btn btn-primary mb-3">Report New Incident</Link>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map(incident => (
            <tr key={incident.id}>
              <td>{incident.id}</td>
              <td>{incident.title}</td>
              <td>{incident.location}</td>
              <td>
                <span className={`badge ${getSeverityClass(incident.severity)}`}>
                  {incident.severity}
                </span>
              </td>
              <td>
                <span className={`badge ${getStatusClass(incident.status)}`}>
                  {incident.status.replace('_', ' ')}
                </span>
              </td>
              <td>
                <Link to={`/incidents/${incident.id}`} className="btn btn-info btn-sm">View</Link>
                <Link to={`/incidents/edit/${incident.id}`} className="btn btn-warning btn-sm ml-1">Edit</Link>
                <button onClick={() => deleteIncident(incident.id)} className="btn btn-danger btn-sm ml-1">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IncidentList;