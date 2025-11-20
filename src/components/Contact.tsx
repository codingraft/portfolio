import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { Send, Terminal } from 'lucide-react';

const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_PUBLIC_KEY
      );
      toast.success('TRANSMISSION SUCCESSFUL');
      formRef.current.reset();
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('TRANSMISSION FAILED');
    }
    setIsSubmitting(false);
  };

  return (
    <section id='contact' className="scroll-mt-24 border-t border-slate-800 pt-12">
      <div className="space-y-12 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <span className="text-cyan-400 text-xl font-bold">{'>'} INITIATE_CONTACT</span>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        <div className="border border-slate-800 bg-black/80 p-1">
          <div className="border border-slate-800 p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2 text-cyan-500 mb-6 border-b border-slate-800 pb-4">
              <Terminal className="w-5 h-5" />
              <span className="text-sm tracking-widest">SECURE_CHANNEL_ESTABLISHED</span>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="space-y-2 group">
                <label
                  htmlFor="name"
                  className="text-xs font-bold text-slate-500 uppercase tracking-wider group-focus-within:text-cyan-400 transition-colors"
                >
                  // Enter_Identity
                </label>
                <input
                  type="text" 
                  name="from_name"
                  id="name"
                  required
                  placeholder="USER_NAME"
                  className="w-full bg-black border-b border-slate-800 px-4 py-3 text-sm text-slate-300 placeholder-slate-700 focus:border-cyan-500 focus:outline-none focus:bg-cyan-950/10 transition-all font-mono"
                />
              </div>

              <div className="space-y-2 group">
                <label
                  htmlFor="email"
                  className="text-xs font-bold text-slate-500 uppercase tracking-wider group-focus-within:text-fuchsia-400 transition-colors"
                >
                  // Enter_Coordinates
                </label>
                <input
                  type="email"
                  name="from_email"
                  id="email"
                  required
                  placeholder="EMAIL_ADDRESS"
                  className="w-full bg-black border-b border-slate-800 px-4 py-3 text-sm text-slate-300 placeholder-slate-700 focus:border-fuchsia-500 focus:outline-none focus:bg-fuchsia-950/10 transition-all font-mono"
                />
              </div>

              <div className="space-y-2 group">
                <label
                  htmlFor="message"
                  className="text-xs font-bold text-slate-500 uppercase tracking-wider group-focus-within:text-yellow-400 transition-colors"
                >
                  // Enter_Payload
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  placeholder="MESSAGE_CONTENT..."
                  className="w-full bg-black border-b border-slate-800 px-4 py-3 text-sm text-slate-300 placeholder-slate-700 focus:border-yellow-500 focus:outline-none focus:bg-yellow-950/10 transition-all font-mono resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full group relative px-6 py-4 bg-cyan-950/20 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all duration-300 uppercase tracking-wider text-sm font-bold mt-8"
              >
                <span className="flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin">/</span> TRANSMITTING...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" /> [ EXECUTE_TRANSMISSION ]
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;