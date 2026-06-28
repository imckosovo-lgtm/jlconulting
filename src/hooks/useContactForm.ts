import { useCallback, useEffect, useState } from 'react';
import { sendContactRequest } from '../firebase';
import type { ContactPayload } from '../firebase';
import type { Lang } from './useLang';

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState | 'gdpr', string>>;

const EMPTY: FormState = { name: '', email: '', phone: '', message: '' };

/**
 * Encapsulates the contact form: state, i18n-aware validation, GDPR gate,
 * submission to Firestore, success/error toast. Errors are looked up from the
 * supplied `errorText` map so the messages match the active language.
 */
export function useContactForm(lang: Lang, errorText: Record<Lang, Record<'name' | 'email' | 'message' | 'gdpr', string>>) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [gdpr, setGdpr] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Auto-dismiss toast after 7 s.
  useEffect(() => {
    if (!showToast) return;
    const t = window.setTimeout(() => setShowToast(false), 7000);
    return () => window.clearTimeout(t);
  }, [showToast]);

  const validate = useCallback((): boolean => {
    const next: Errors = {};
    const txt = errorText[lang];
    if (form.name.trim().length < 2) next.name = txt.name;
    if (!EMAIL_RE.test(form.email)) next.email = txt.email;
    if (form.message.trim().length < 5) next.message = txt.message;
    if (!gdpr) next.gdpr = txt.gdpr;
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [form, gdpr, lang, errorText]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof Errors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors],
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      setIsSubmitting(true);
      setSubmitStatus('idle');
      try {
        const payload: ContactPayload = {
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || undefined,
          message: form.message.trim(),
        };
        const result = await sendContactRequest(payload);
        if (result.success) {
          setSubmitStatus('success');
          setSubmitMessage(
            lang === 'de'
              ? 'Vielen Dank für Ihr Vertrauen. Liridon Jetullahu wird sich schnellstmöglich persönlich mit Ihnen in Verbindung setzen.'
              : 'Thank you for your trust. Liridon Jetullahu will personally get back to you as soon as possible.',
          );
          setForm(EMPTY);
          setGdpr(false);
        } else {
          // Narrowed to the failure variant here.
          setSubmitStatus('error');
          setSubmitMessage((result as { success: false; error: string }).error);
        }
      } catch (err) {
        setSubmitStatus('error');
        setSubmitMessage(err instanceof Error ? err.message : 'Unexpected error');
      } finally {
        setIsSubmitting(false);
        setShowToast(true);
      }
    },
    [validate, form, lang],
  );

  return {
    form,
    errors,
    gdpr,
    setGdpr,
    isSubmitting,
    submitStatus,
    submitMessage,
    showToast,
    handleChange,
    handleSubmit,
  };
}