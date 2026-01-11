import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const AdForm = ({ onAdCreated }) => {
    // State to manage form inputs
    const [formData, setFormData] = useState({ name: '', platform: 'Meta Ads', budget: '', content: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`http://127.0.0.1:8000/ads?name=${formData.name}&platform=${formData.platform}&budget=${formData.budget}&content=${formData.content}`);
            
            // Beautiful Success Message
            Swal.fire({
                icon: 'success',
                title: 'Campaign Analyzed!',
                text: 'AI success score generated successfully.',
                timer: 2000,
                showConfirmButton: false,
                borderRadius: '12px'
            });

            setFormData({ name: '', platform: 'Meta Ads', budget: '', content: '' });
            onAdCreated();
        } catch (error) {
            Swal.fire('Error', 'Failed to connect to the AI Engine', 'error');
        }
    };

    return (
        <div className="card">
            <h3>Create New Campaign</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-grid">
                    <div className="input-group">
                        <label>Campaign Name</label>
                        <input 
                            placeholder="e.g. Summer Shampoo Sale" 
                            value={formData.name} 
                            onChange={e => setFormData({...formData, name: e.target.value})} 
                            required 
                        />
                    </div>
                    <div className="input-group">
                        <label>Budget ($)</label>
                        <input 
                            placeholder="1000" 
                            type="number" 
                            value={formData.budget} 
                            onChange={e => setFormData({...formData, budget: e.target.value})} 
                            required 
                        />
                    </div>
                    <div className="input-group">
                        <label>Target Platform</label>
                        <select value={formData.platform} onChange={e => setFormData({...formData, platform: e.target.value})}>
                            <option value="Meta Ads">Meta Ads (FB/IG)</option>
                            <option value="Google Search">Google Search</option>
                            <option value="LinkedIn">LinkedIn Ads</option>
                        </select>
                    </div>
                    <div className="input-group" style={{ gridColumn: 'span 3' }}>
                        <label>Ad Copy Content</label>
                        <textarea 
                            placeholder="Paste your ad copy here. Our AI logic will analyze the engagement potential based on keywords and budget..." 
                            value={formData.content} 
                            onChange={e => setFormData({...formData, content: e.target.value})} 
                            required 
                        />
                    </div>
                </div>
                <button type="submit" className="btn-primary">Analyze & Predict Success</button>
            </form>
        </div>
    );
};

export default AdForm;