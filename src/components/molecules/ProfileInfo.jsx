import React from "react";

const ProfileInfo = ({ label, value }) => {
  return (
    <p className="mb-1">
      <strong>{label}:</strong> {value}
    </p>
  );
};

export default ProfileInfo;
