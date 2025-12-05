import React, { useEffect, useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import {
  loadSavedCards,
  removeSavedCard,
  sanitizeCardNumber,
  saveSavedCards,
  validatePayment,
  maskCardNumber,
  formatExpirationInput,
} from "../../utils/paymentValidation";

const initialForm = {
  nombre: "",
  numero: "",
  expiracion: "",
  cvv: "",
};

const SavedCards = () => {
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  useEffect(() => {
    if (user?.id) {
      setCards(loadSavedCards(user.id));
    }
  }, [user?.id]);

  if (!user) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "expiracion" ? formatExpirationInput(value) : value;
    setForm({ ...form, [name]: nextValue });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    const validation = validatePayment(form);
    if (validation) {
      setError(validation);
      return;
    }

    const sanitized = sanitizeCardNumber(form.numero);
    const newCard = {
      id: Date.now(),
      nombre: form.nombre.trim(),
      numero: sanitized,
      expiracion: form.expiracion,
    };

    const updated = [...cards, newCard];
    setCards(updated);
    saveSavedCards(user.id, updated);
    setForm(initialForm);
    setExito("Tarjeta guardada correctamente.");
  };

  const handleDelete = (cardId) => {
    const updated = removeSavedCard(user.id, cardId);
    setCards(updated);
  };

  return (
    <section className="mt-5">
      <h4 className="fw-bold mb-3">Tarjetas guardadas</h4>

      {error && <Alert variant="danger">{error}</Alert>}
      {exito && <Alert variant="success">{exito}</Alert>}

      <Form onSubmit={handleAdd} className="card p-3 mb-4">
        <Form.Group className="mb-3">
          <Form.Label>Nombre del titular</Form.Label>
          <Form.Control
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Como aparece en la tarjeta"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Número de tarjeta</Form.Label>
          <Form.Control
            name="numero"
            value={form.numero}
            onChange={handleChange}
            placeholder="1111 2222 3333 4444"
            inputMode="numeric"
            required
          />
        </Form.Group>

        <div className="d-flex gap-3">
          <Form.Group className="mb-3 flex-fill">
            <Form.Label>Expiración (MM/AA)</Form.Label>
            <Form.Control
              name="expiracion"
              value={form.expiracion}
              onChange={handleChange}
              placeholder="08/28"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3 flex-fill">
            <Form.Label>CVV</Form.Label>
            <Form.Control
              name="cvv"
              type="password"
              value={form.cvv}
              onChange={handleChange}
              placeholder="123"
              inputMode="numeric"
              required
            />
          </Form.Group>
        </div>

        <Button variant="dark" type="submit">
          Guardar tarjeta
        </Button>
      </Form>

      {cards.length === 0 ? (
        <p className="text-muted">Aún no has guardado tarjetas.</p>
      ) : (
        <div className="list-group">
          {cards.map((card) => (
            <div
              key={card.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{card.nombre}</strong>
                <p className="mb-0">
                  {maskCardNumber(card.numero)} — exp {card.expiracion}
                </p>
              </div>
              <Button variant="outline-danger" onClick={() => handleDelete(card.id)}>
                Eliminar
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default SavedCards;
