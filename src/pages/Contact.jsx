import React, { useState, useRef } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ submitted: false, loading: true, error: null });

    emailjs
      .sendForm(
        "service_vhwtpwz",
        "template_xoezjbl",
        form.current,
        "SL6hOs8UZ3QkzA_9Y"
      )
      .then(() => {
        setFormStatus({ submitted: true, loading: false, error: null });
        setFormData({ name: "", email: "", subject: "", message: "" });
      })
      .catch(() => {
        setFormStatus({
          submitted: false,
          loading: false,
          error: "संदेश पाठवताना अडचण आली. कृपया पुन्हा प्रयत्न करा.",
        });
      });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header */}
      <div className="max-w-2xl mx-auto text-center mb-10">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            Get in Touch
          </span>
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
        </div>
        <h1
          className="font-serif text-3xl sm:text-4xl font-bold"
          style={{ color: "#7A1F2B" }}
        >
          संपर्क साधा
        </h1>
        <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
          मला तुमच्याकडून ऐकायला आवडेल. कवितांविषयी अभिप्राय, काव्यवाचन निमंत्रण किंवा साहित्यिक संवादासाठी खालील फॉर्म भरा किंवा थेट संपर्क साधा.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details Card */}
        <aside className="lg:col-span-5 bg-paper-warm border border-paper-border rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">
              Contact Information
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              थेट संपर्कासाठी खालील माहिती वापरा:
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-paper-card border border-paper-border flex items-center justify-center text-accent shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Address
                </h3>
                <p className="text-sm text-ink mt-0.5 leading-relaxed">
                  Kalaprasad, Saicity, Yeola Road,
                  <br />
                  Kopargaon, Ahilyanagar,
                  <br />
                  Maharashtra
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-paper-card border border-paper-border flex items-center justify-center text-accent shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Email
                </h3>
                <a
                  href="mailto:gaurichavan2005@gmail.com"
                  className="text-sm font-medium text-ink hover:text-accent transition-colors break-all inline-block mt-0.5"
                >
                  gaurichavan2005@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-paper-card border border-paper-border flex items-center justify-center text-accent shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Phone
                </h3>
                <div className="flex flex-col gap-1 mt-0.5">
                  <a
                    href="tel:+919763606319"
                    className="text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    +91 97636 06319
                  </a>
                  <a
                    href="tel:+919421725245"
                    className="text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    +91 94217 25245
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-paper-border">
            <h3 className="text-sm font-semibold text-ink mb-2">
              वाचक अभिप्राय (Reader Feedback)
            </h3>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScFj_rrfvEfocgyNujV2jJRYOPVBmGHr0s_Lo_zd6N2Oa0aIg/viewform?usp=sf_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-2 w-full px-4 py-3 rounded-xl bg-paper-card border border-paper-border text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
            >
              <span>अभिप्राय देण्यासाठी येथे क्लिक करा</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </aside>

        {/* Contact Form Card */}
        <div className="lg:col-span-7 bg-paper-card border border-paper-border rounded-2xl p-6 sm:p-8 shadow-paper">
          {formStatus.submitted ? (
            <div className="py-10 text-center">
              <CheckCircle className="w-12 h-12 text-emerald-700 mx-auto mb-3" />
              <h2 className="font-serif text-2xl font-bold text-ink">
                संदेश पाठवल्याबद्दल धन्यवाद!
              </h2>
              <p className="text-sm text-ink-muted mt-2">
                तुमचा संदेश आम्हाला मिळाला आहे. आम्ही लवकरच संपर्क साधू.
              </p>
              <button
                type="button"
                onClick={() =>
                  setFormStatus({ submitted: false, loading: false, error: null })
                }
                className="mt-6 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors"
              >
                दुसरा संदेश पाठवा
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-serif text-2xl font-bold text-ink">
                संदेश पाठवा (Send a Message)
              </h2>

              {formStatus.error && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <p>{formStatus.error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-ink-muted mb-1.5"
                  >
                    तुमचे नाव (Your Name)
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-paper-border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-ink-muted mb-1.5"
                  >
                    ईमेल (Email Address)
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-paper-border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-medium text-ink-muted mb-1.5"
                >
                  विषय (Subject)
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-paper-border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-ink-muted mb-1.5"
                >
                  संदेश (Message)
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  rows="5"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-paper-border text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15 transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={formStatus.loading}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                <span>{formStatus.loading ? "पाठवत आहे..." : "संदेश पाठवा"}</span>
                {!formStatus.loading && <Send className="w-4 h-4" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
