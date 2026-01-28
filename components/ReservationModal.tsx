"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Modal } from "@/components/ui/Modal";
import { User, Mail, Phone, Calendar, Clock, Users } from "lucide-react";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InputFieldProps {
  label: string;
  icon: React.ReactNode;
  type: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  error?: string;
}

function InputField({
  label,
  icon,
  type,
  value,
  onChange,
  required = true,
  placeholder,
  error,
}: InputFieldProps) {
  return (
    <div className="group">
      <label className="block text-bn-dark text-sm font-medium mb-2">
        {label}
      </label>
      <div className="relative">
        <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
          error ? "text-red-500" : "text-bn-body/60 group-focus-within:text-bn-accent"
        }`}>
          {icon}
        </div>
        <input
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full pl-11 pr-4 py-3 border-2 rounded-lg bg-white text-bn-dark
                     focus:outline-none focus:ring-2 transition-all duration-200 placeholder:text-bn-body/40
                     ${error
                       ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                       : "border-bn-body/20 focus:border-bn-accent focus:ring-bn-accent/20"
                     }`}
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
}

function getMinDate(): string {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

function getMaxDate(): string {
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 2);
  return maxDate.toISOString().split("T")[0];
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const minDate = useMemo(() => getMinDate(), []);
  const maxDate = useMemo(() => getMaxDate(), []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Ingresá un email válido";
    }

    const phoneRegex = /^[\d\s+()-]{8,}$/;
    if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Ingresá un teléfono válido";
    }

    if (!formData.date) {
      newErrors.date = "Seleccioná una fecha";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = "La fecha no puede ser en el pasado";
      }
    }

    if (!formData.time) {
      newErrors.time = "Seleccioná una hora";
    } else {
      const [hours] = formData.time.split(":").map(Number);
      if (hours < 12 || hours >= 23) {
        newErrors.time = "Horario: 12:00 - 23:00";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
    });
    onClose();
  };

  if (submitted) {
    return (
      <Modal isOpen={isOpen} onClose={handleClose} title="¡Reserva confirmada!">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-center py-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-gradient-to-br from-bn-accent to-bn-accent-hover rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-bn-accent/30"
          >
            <svg
              className="w-10 h-10 text-bn-dark"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>
          <h3 className="font-serif text-2xl text-bn-dark mb-3">
            ¡Te esperamos!
          </h3>
          <div className="bg-bn-dark/5 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center gap-6 text-bn-body">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-bn-accent" />
                <span>{formData.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-bn-accent" />
                <span>{formData.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-bn-accent" />
                <span>{formData.guests}</span>
              </div>
            </div>
          </div>
          <p className="text-bn-body/80 text-sm mb-6">
            Te enviamos un email de confirmación a <strong>{formData.email}</strong>
          </p>
          <button
            onClick={handleClose}
            className="bg-bn-dark text-bn-light px-8 py-3 rounded-lg font-medium hover:bg-bn-dark/90 transition-colors"
          >
            Cerrar
          </button>
        </motion.div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Reservar mesa">
      <form onSubmit={handleSubmit} className="space-y-5">
        <InputField
          label="Nombre completo"
          icon={<User size={18} />}
          type="text"
          value={formData.name}
          onChange={(value) => {
            setFormData({ ...formData, name: value });
            if (errors.name) setErrors({ ...errors, name: "" });
          }}
          placeholder="Tu nombre"
          error={errors.name}
        />

        <InputField
          label="Email"
          icon={<Mail size={18} />}
          type="email"
          value={formData.email}
          onChange={(value) => {
            setFormData({ ...formData, email: value });
            if (errors.email) setErrors({ ...errors, email: "" });
          }}
          placeholder="tu@email.com"
          error={errors.email}
        />

        <InputField
          label="Teléfono"
          icon={<Phone size={18} />}
          type="tel"
          value={formData.phone}
          onChange={(value) => {
            setFormData({ ...formData, phone: value });
            if (errors.phone) setErrors({ ...errors, phone: "" });
          }}
          placeholder="+54 11 1234-5678"
          error={errors.phone}
        />

        <div className="grid grid-cols-2 gap-4">
          <div className="group">
            <label className="block text-bn-dark text-sm font-medium mb-2">
              Fecha
            </label>
            <div className="relative">
              <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors pointer-events-none ${
                errors.date ? "text-red-500" : "text-bn-body/60 group-focus-within:text-bn-accent"
              }`}>
                <Calendar size={18} />
              </div>
              <input
                type="date"
                required
                min={minDate}
                max={maxDate}
                value={formData.date}
                onChange={(e) => {
                  setFormData({ ...formData, date: e.target.value });
                  if (errors.date) setErrors({ ...errors, date: "" });
                }}
                className={`w-full pl-11 pr-4 py-3 border-2 rounded-lg bg-white text-bn-dark
                           focus:outline-none focus:ring-2 transition-all duration-200
                           ${errors.date
                             ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                             : "border-bn-body/20 focus:border-bn-accent focus:ring-bn-accent/20"
                           }`}
              />
            </div>
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">{errors.date}</p>
            )}
          </div>
          <div className="group">
            <label className="block text-bn-dark text-sm font-medium mb-2">
              Hora <span className="text-bn-body/60 text-xs">(12-23hs)</span>
            </label>
            <div className="relative">
              <div className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors pointer-events-none ${
                errors.time ? "text-red-500" : "text-bn-body/60 group-focus-within:text-bn-accent"
              }`}>
                <Clock size={18} />
              </div>
              <input
                type="time"
                required
                min="12:00"
                max="23:00"
                value={formData.time}
                onChange={(e) => {
                  setFormData({ ...formData, time: e.target.value });
                  if (errors.time) setErrors({ ...errors, time: "" });
                }}
                className={`w-full pl-11 pr-4 py-3 border-2 rounded-lg bg-white text-bn-dark
                           focus:outline-none focus:ring-2 transition-all duration-200
                           ${errors.time
                             ? "border-red-400 focus:border-red-500 focus:ring-red-200"
                             : "border-bn-body/20 focus:border-bn-accent focus:ring-bn-accent/20"
                           }`}
              />
            </div>
            {errors.time && (
              <p className="text-red-500 text-xs mt-1">{errors.time}</p>
            )}
          </div>
        </div>

        <div className="group">
          <label className="block text-bn-dark text-sm font-medium mb-2">
            Cantidad de personas
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-bn-body/60 group-focus-within:text-bn-accent transition-colors pointer-events-none">
              <Users size={18} />
            </div>
            <select
              value={formData.guests}
              onChange={(e) =>
                setFormData({ ...formData, guests: e.target.value })
              }
              className="w-full pl-11 pr-4 py-3 border-2 border-bn-body/20 rounded-lg bg-white text-bn-dark
                         focus:outline-none focus:border-bn-accent focus:ring-2 focus:ring-bn-accent/20
                         transition-all duration-200 appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "persona" : "personas"}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-bn-body/60 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-bn-accent text-bn-dark py-4 rounded-lg font-semibold
                     hover:bg-bn-accent-hover transition-all duration-200 mt-6
                     shadow-lg shadow-bn-accent/20 hover:shadow-xl hover:shadow-bn-accent/30
                     active:scale-[0.98]"
        >
          Confirmar reserva
        </button>
      </form>
    </Modal>
  );
}
