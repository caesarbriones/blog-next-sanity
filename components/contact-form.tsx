"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Resetear el formulario después de 3 segundos
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ email: "", message: "" });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-950">
        <p className="text-sm font-medium text-green-800 dark:text-green-200">
          ¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-foreground/80">
          Correo electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="tu@email.com"
          className="w-full rounded-lg border border-black/10 bg-background px-3 py-2 text-sm placeholder:text-foreground/40 focus:border-foreground/20 focus:outline-none focus:ring-2 focus:ring-foreground/10 dark:border-white/10 dark:focus:border-white/20"
        />
      </div>
      
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-foreground/80">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Cuéntame sobre esa serie que quieres recomendarme..."
          className="w-full rounded-lg border border-black/10 bg-background px-3 py-2 text-sm placeholder:text-foreground/40 focus:border-foreground/20 focus:outline-none focus:ring-2 focus:ring-foreground/10 dark:border-white/10 dark:focus:border-white/20 resize-none"
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
