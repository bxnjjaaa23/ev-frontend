import React from "react";
import { Card, Button, Image } from "react-bootstrap";
import ProfileInfo from "../molecules/ProfileInfo";
import avatar from "../../assets/img/loggo.png"; // usa tu imagen o avatar

const ProfileCard = () => {
  return (
    <Card className="shadow p-4" style={{ maxWidth: "450px", margin: "0 auto" }}>
      <div className="text-center mb-3">
        <Image
          src={avatar}
          roundedCircle
          style={{ width: "120px", height: "120px", objectFit: "cover" }}
        />
      </div>

      <h3 className="text-center fw-bold mb-3">Mi Perfil</h3>

      <ProfileInfo label="Nombre" value="Usuario Ejemplo" />
      <ProfileInfo label="Correo" value="usuario@correo.com" />
      <ProfileInfo label="País" value="Chile" />

      <Button variant="dark" className="mt-3 w-100">
        Editar Perfil
      </Button>
    </Card>
  );
};

export default ProfileCard;
