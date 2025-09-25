import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import Spinner from '../ui/Spinner';

const Profile = () => {
  const { user, uploadProfilePhoto } = useAuth();
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState(user?.profilePhoto || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      formData.append('profilePhoto', profilePhoto);

      const result = await uploadProfilePhoto(formData);
      
      if (result.success) {
        setSuccess('Profile photo updated successfully!');
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to upload profile photo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      
      {error && <Alert type="error" message={error} />}
      {success && <Alert type="success" message={success} />}
      
      <div className="profile-content">
        <div className="profile-photo-section">
          <div className="current-photo">
            <h3>Current Profile Photo</h3>
            <div className="photo-preview">
              <img 
                src={preview || '/default-avatar.jpg'} 
                alt="Profile" 
                className="profile-photo-large"
              />
            </div>
          </div>
          
          <div className="upload-photo">
            <h3>Upload New Photo</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="file"
                  name="profilePhoto"
                  onChange={onFileChange}
                  accept="image/*"
                  disabled={loading}
                />
              </div>
              
              <Button 
                type="submit" 
                disabled={loading || !profilePhoto}
              >
                {loading ? <Spinner /> : 'Upload Photo'}
              </Button>
            </form>
          </div>
        </div>
        
        <div className="user-info-section">
          <h3>User Information</h3>
          <div className="info-item">
            <strong>Name:</strong> {user?.name}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-item">
            <strong>Role:</strong> {user?.role}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
