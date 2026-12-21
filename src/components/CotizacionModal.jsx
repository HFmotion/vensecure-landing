import { useState, useEffect, useRef } from 'react';
import { X, Check, ChevronDown, MessageSquare, Mail, Shield, Zap, Network, Building2, HeartPulse, Landmark, Store, Home, Factory } from 'lucide-react';
import './CotizacionModal.css';

const pilaresOptions = [
  { id: 'pilar-1', label: 'Pilar 1: Seguridad Electrónica y Sistemas Inteligentes', icon: Shield, color: '#5c9cff' },
  { id: 'pilar-2', label: 'Pilar 2: Infraestructura Eléctrica, Redes e Iluminación', icon: Zap, color: '#5c9cff' },
  { id: 'pilar-3', label: 'Pilar 3: Seguridad Física, Industrial y Protección Ejecutiva', icon: Network, color: '#5c9cff' },
];

const sectoresOptions = [
  { id: 'banca-casinos', label: 'Banca & Casinos', icon: Landmark },
  { id: 'salud-clinicas', label: 'Salud & Clínicas', icon: HeartPulse },
  { id: 'industria-corporativo', label: 'Industria & Corporativo', icon: Factory },
  { id: 'comercial-eventos', label: 'Comercial & Eventos', icon: Store },
  { id: 'residencial-institucional', label: 'Residencial & Institucional', icon: Home },
];

export default function CotizacionModal({ isOpen, onClose, preselectedSector = null }) {
  const [formData, setFormData] = useState({
    pilares: [],
    sector: preselectedSector || '',
    nombre: '',
    empresa: '',
    telefono: '',
    detalle: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const modalRef = useRef(null);
  const focusRef = useRef(null);

  // Focus trap y reset al abrir
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        sector: preselectedSector || prev.sector,
      }));
      setErrors({});
      setSubmitSuccess(false);
      setTimeout(() => focusRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, preselectedSector]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const togglePilar = (pilarId) => {
    setFormData((prev) => ({
      ...prev,
      pilares: prev.pilares.includes(pilarId)
        ? prev.pilares.filter((id) => id !== pilarId)
        : [...prev.pilares, pilarId],
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.pilares.length === 0) {
      newErrors.pilares = 'Seleccione al menos un pilar';
    }
    if (!formData.sector) {
      newErrors.sector = 'Seleccione un sector';
    }
    if (!formData.nombre.trim()) {
      newErrors.nombre = 'Nombre es obligatorio';
    }
    if (!formData.empresa.trim()) {
      newErrors.empresa = 'Empresa es obligatoria';
    }
    if (!formData.telefono.trim()) {
      newErrors.telefono = 'Teléfono es obligatorio';
    } else if (!/^[\d\s\-\+\(\)]{10,}$/.test(formData.telefono)) {
      newErrors.telefono = 'Formato de teléfono inválido';
    }
    if (!formData.detalle.trim()) {
      newErrors.detalle = 'Describa brevemente su necesidad';
    } else if (formData.detalle.trim().length < 20) {
      newErrors.detalle = 'Mínimo 20 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppText = () => {
    const pilaresLabels = formData.pilares
      .map((id) => pilaresOptions.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    const sectorLabel = sectoresOptions.find((s) => s.id === formData.sector)?.label || formData.sector;

    return `Hola Vensecure, solicito cotización de seguridad integral.

*Datos del solicitante:*
• Nombre: ${formData.nombre}
• Empresa: ${formData.empresa}
• Teléfono: ${formData.telefono}

*Alcance técnico:*
• Sector: ${sectorLabel}
• Pilares: ${pilaresLabels}

*Detalle de la necesidad:*
${formData.detalle}

Quedo atento a su respuesta técnica.`;
  };

  const generateMailtoLink = () => {
    const subject = `Cotización Vensecure - ${sectoresOptions.find((s) => s.id === formData.sector)?.label || 'General'}`;
    const body = generateWhatsAppText();
    return `mailto:vensecure@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const generateWhatsAppLink = () => {
    return `https://wa.me/584142347345?text=${encodeURIComponent(generateWhatsAppText())}`;
  };

  const handleSubmit = (method) => {
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simular envío
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);

      if (method === 'whatsapp') {
        window.open(generateWhatsAppLink(), '_blank', 'noopener,noreferrer');
      } else if (method === 'email') {
        window.location.href = generateMailtoLink();
      }

      // Reset y cerrar después de 3 segundos
      setTimeout(() => {
        onClose();
        setFormData({
          pilares: [],
          sector: '',
          nombre: '',
          empresa: '',
          telefono: '',
          detalle: '',
        });
        setSubmitSuccess(false);
      }, 3000);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      data-lenis-prevent
    >
      <div
        ref={modalRef}
        className="modal-drawer"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Header - X arriba a la derecha, luego título + ícono abajo */}
        <div className="modal-header">
          <div className="modal-close-row">
            <button
              className="modal-close"
              onClick={onClose}
              aria-label="Cerrar formulario de cotización"
            >
              <X size={20} />
            </button>
          </div>
          <div className="modal-title-group">
            <div className="modal-icon">
              <MessageSquare size={24} aria-hidden="true" />
            </div>
            <div>
              <h2 id="modal-title" className="modal-title">Solicitar Cotización Técnica</h2>
              <p id="modal-description" className="modal-subtitle">
                Complete el formulario y genere su solicitud por WhatsApp o correo electrónico.
              </p>
            </div>
          </div>
        </div>

        {/* Success State */}
        {submitSuccess && (
          <div className="modal-success" role="status" aria-live="polite">
            <div className="success-icon">
              <Check size={32} />
            </div>
            <h3 className="success-title">¡Solicitud generada!</h3>
            <p className="success-text">
              Se ha abierto {method === 'whatsapp' ? 'WhatsApp' : 'su cliente de correo'} con el mensaje prellenado.
              Nuestro equipo técnico le contactará en menos de 4 horas hábiles.
            </p>
          </div>
        )}

        {/* Form */}
        {!submitSuccess && (
          <form className="modal-form" onSubmit={(e) => e.preventDefault()}>
            {/* Paso 1: Pilares */}
            <fieldset className="form-step">
              <legend className="step-legend">
                <span className="step-number">01</span>
                <span className="step-label">Pilares de Interés</span>
                <span className="step-hint">Seleccione uno o varios</span>
              </legend>
              <div className="pilares-options" role="group" aria-label="Pilares técnicos">
                {pilaresOptions.map((pilar) => {
                  const isSelected = formData.pilares.includes(pilar.id);
                  const Icon = pilar.icon;
                  return (
                    <button
                      key={pilar.id}
                      type="button"
                      className={`pilar-option ${isSelected ? 'selected' : ''}`}
                      onClick={() => togglePilar(pilar.id)}
                      style={{ '--pilar-color': pilar.color }}
                      aria-pressed={isSelected}
                    >
                      <div className="pilar-option-icon" style={{ background: pilar.color }}>
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div className="pilar-option-content">
                        <span className="pilar-option-label">{pilar.label}</span>
                      </div>
                      <div className="pilar-option-check" aria-hidden="true">
                        <Check size={18} />
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.pilares && (
                <p className="field-error" role="alert">{errors.pilares}</p>
              )}
            </fieldset>

            {/* Paso 2: Sector */}
            <fieldset className="form-step">
              <legend className="step-legend">
                <span className="step-number">02</span>
                <span className="step-label">Sector</span>
                <span className="step-hint">Seleccione uno</span>
              </legend>
              <div className="sector-select-wrapper">
                <select
                  className={`sector-select ${errors.sector ? 'error' : ''}`}
                  value={formData.sector}
                  onChange={(e) => handleChange('sector', e.target.value)}
                  aria-invalid={!!errors.sector}
                  aria-describedby={errors.sector ? 'sector-error' : undefined}
                >
                  <option value="">— Seleccione sector —</option>
                  {sectoresOptions.map((sector) => (
                    <option key={sector.id} value={sector.id}>{sector.label}</option>
                  ))}
                </select>
                <ChevronDown className="select-arrow" aria-hidden="true" />
              </div>
              {errors.sector && (
                <p id="sector-error" className="field-error" role="alert">{errors.sector}</p>
              )}
            </fieldset>

            {/* Paso 3: Datos de Contacto */}
            <fieldset className="form-step">
              <legend className="step-legend">
                <span className="step-number">03</span>
                <span className="step-label">Datos de Contacto</span>
              </legend>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="nombre" className="field-label">Nombre *</label>
                  <input
                    ref={focusRef}
                    type="text"
                    id="nombre"
                    className={`field-input ${errors.nombre ? 'error' : ''}`}
                    value={formData.nombre}
                    onChange={(e) => handleChange('nombre', e.target.value)}
                    placeholder="Juan Pérez"
                    aria-invalid={!!errors.nombre}
                    aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.nombre && (
                    <p id="nombre-error" className="field-error" role="alert">{errors.nombre}</p>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="empresa" className="field-label">Empresa *</label>
                  <input
                    type="text"
                    id="empresa"
                    className={`field-input ${errors.empresa ? 'error' : ''}`}
                    value={formData.empresa}
                    onChange={(e) => handleChange('empresa', e.target.value)}
                    placeholder="Empresa C.A."
                    aria-invalid={!!errors.empresa}
                    aria-describedby={errors.empresa ? 'empresa-error' : undefined}
                    disabled={isSubmitting}
                  />
                  {errors.empresa && (
                    <p id="empresa-error" className="field-error" role="alert">{errors.empresa}</p>
                  )}
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="telefono" className="field-label">Teléfono / WhatsApp *</label>
                <input
                  type="tel"
                  id="telefono"
                  className={`field-input ${errors.telefono ? 'error' : ''}`}
                  value={formData.telefono}
                  onChange={(e) => handleChange('telefono', e.target.value)}
                  placeholder="(0414) 000.00.00"
                  aria-invalid={!!errors.telefono}
                  aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                  disabled={isSubmitting}
                />
                {errors.telefono && (
                  <p id="telefono-error" className="field-error" role="alert">{errors.telefono}</p>
                )}
              </div>
            </fieldset>

            {/* Paso 4: Detalle */}
            <fieldset className="form-step">
              <legend className="step-legend">
                <span className="step-number">04</span>
                <span className="step-label">Descripción de la Necesidad</span>
                <span className="step-hint">Mínimo 20 caracteres</span>
              </legend>
              <div className="form-field">
                <textarea
                  id="detalle"
                  className={`field-textarea ${errors.detalle ? 'error' : ''}`}
                  value={formData.detalle}
                  onChange={(e) => handleChange('detalle', e.target.value)}
                  placeholder="Describa el alcance, ubicación, riesgos identificados, normativas aplicables, cronograma estimado..."
                  rows={4}
                  aria-invalid={!!errors.detalle}
                  aria-describedby={errors.detalle ? 'detalle-error' : 'detalle-hint'}
                  disabled={isSubmitting}
                />
                {errors.detalle ? (
                  <p id="detalle-error" className="field-error" role="alert">{errors.detalle}</p>
                ) : (
                  <p id="detalle-hint" className="field-hint">
                    <span className="char-count">{formData.detalle.length}</span>/500 caracteres
                  </p>
                )}
              </div>
            </fieldset>

            {/* Acciones */}
            <div className="modal-actions">
              <button
                type="button"
                className="modal-action-btn btn-secondary"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="modal-action-btn btn-whatsapp"
                onClick={() => handleSubmit('whatsapp')}
                disabled={isSubmitting || formData.pilares.length === 0 || !formData.sector}
              >
                <MessageSquare className="btn-icon" aria-hidden="true" size={16} />
                <span>{isSubmitting ? 'Generando...' : 'Enviar por WhatsApp'}</span>
              </button>
              <button
                type="button"
                className="modal-action-btn btn-email"
                onClick={() => handleSubmit('email')}
                disabled={isSubmitting || formData.pilares.length === 0 || !formData.sector}
              >
                <Mail className="btn-icon" aria-hidden="true" size={16} />
                <span>{isSubmitting ? 'Generando...' : 'Enviar por Correo'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}