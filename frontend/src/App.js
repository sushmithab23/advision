import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdForm from './AdForm';
import './App.css'; 
import Swal from 'sweetalert2';

function App() {
  const [ads, setAds] = useState([]);

  const fetchAds = async () => {
    const res = await axios.get('http://127.0.0.1:8000/ads');
    setAds(res.data);
  };

  const deleteAd = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "This campaign will be permanently removed.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444', 
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete it!',
      borderRadius: '12px'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://127.0.0.1:8000/ads/${id}`);
          fetchAds();
          Swal.fire({
            title: 'Deleted!',
            text: 'Your campaign has been removed.',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
          });
        } catch (error) {
          Swal.fire('Error', 'Could not delete the ad', 'error');
        }
      }
    });
  };

  useEffect(() => { fetchAds(); }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>AdVision Engine</h1>
        <p>AI-Driven Predictive Scoring for Modern Marketing</p>
      </div>

      <AdForm onAdCreated={fetchAds} />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Platform</th>
              <th>Budget</th>
              <th>AI Score</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {ads.map(ad => (
              <tr key={ad.id}>
                <td style={{ fontWeight: '500' }}>{ad.name}</td>
                <td>{ad.platform}</td>
                <td>${parseFloat(ad.budget).toLocaleString()}</td>
                <td>
                  <span className={`badge ${ad.ai_score > 70 ? 'badge-high' : 'badge-medium'}`}>
                    {parseFloat(ad.ai_score).toFixed(1)}% Probability
                  </span>
                </td>
                <td>
                  <button 
                    onClick={() => deleteAd(ad.id)} 
                    style={{color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold'}}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;