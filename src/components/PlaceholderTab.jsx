import React from 'react';

const PlaceholderTab = ({ icon, title, description }) => {
  return (
    <div className="tab-content-placeholder">
      {icon}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default PlaceholderTab;
