import React, { useEffect, useMemo, useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import {
  addSavedCard,
  loadSavedCards,
  maskCardNumber,
  sanitizeCardNumber,
  validatePayment,
  formatExpirationInput,
} from "../../utils/paymentValidation";

const initialForm = {
  nombre: "",
  numero: "",
  expiracion: "",
  cvv: "",
};

const PaymentModal = ({ show, onClose, onConfirm, total, user }) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedCards, setSavedCards] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [saveForLater, setSaveForLater] = useState(false);

  useEffect(() => {
    if (show && user?.id) {
      setSavedCards(loadSavedCards(user.id));
    }
  }, [show, user?.id]);

  const selectedCard = useMemo(
    () => savedCards.find((card) => card.id === selectedCardId) || null,
    [savedCards, selectedCardId]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "expiracion" ? formatExpirationInput(value) : value;
    setForm({ ...form, [name]: nextValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = selectedCard
      ? { ...selectedCard, cvv: form.cvv }
      : form;

    const validationError = validatePayment(payload);

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const sanitizedPayload = {
        ...payload,
        nombre: payload.nombre.trim(),
        numero: sanitizeCardNumber(payload.numero),
      };

      if (!selectedCard && saveForLater && user?.id) {
        const cardToSave = {
          id: Date.now(),
          nombre: sanitizedPayload.nombre,
          numero: sanitizedPayload.numero,
          expiracion: sanitizedPayload.expiracion,
        };
        setSavedCards(addSavedCard(user.id, cardToSave));
      }

      await onConfirm(sanitizedPayload);
      setForm(initialForm);
      setSelectedCardId(null);
      setSaveForLater(false);
      onClose();
    } catch (err) {
      setError(err.message || "No se pudo procesar el pago.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirmar pago</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <p className="fw-bold">Total a pagar: ${total.toLocaleString()}</p>

          {error && <Alert variant="danger">{error}</Alert>}

          {savedCards.length > 0 && (
            <div className="mb-3">
              <Form.Label>Tarjetas guardadas</Form.Label>
              {savedCards.map((card) => (
                <Form.Check
                  key={card.id}
                  type="radio"
                  name="saved-card"
                  id={`saved-card-${card.id}`}
                  label={`${card.nombre} — ${maskCardNumber(card.numero)} (exp ${card.expiracion})`}
                  checked={selectedCardId === card.id}
                  onChange={() => {
                    setSelectedCardId(card.id);
                    setSaveForLater(false);
                    setForm((prev) => ({ ...prev, cvv: "" }));
                  }}
                  className="mb-2"
                />
              ))}
              {selectedCardId && (
                <Button
                  variant="link"
                  className="p-0"
                  onClick={() => setSelectedCardId(null)}
                >
                  Usar otra tarjeta
                </Button>
              )}
            </div>
          )}

          {!selectedCard && (
            <>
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

              <Form.Check
                type="checkbox"
                className="mb-3"
                label="Guardar tarjeta para futuras compras"
                checked={saveForLater}
                onChange={(e) => setSaveForLater(e.target.checked)}
              />
            </>
          )}

          {selectedCard && (
            <Form.Group className="mb-3">
              <Form.Label>CVV de la tarjeta seleccionada</Form.Label>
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
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button variant="dark" type="submit" disabled={loading}>
            {loading ? "Procesando..." : "Pagar"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default PaymentModal;
