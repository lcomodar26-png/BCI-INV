import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserPlus, Phone, Lock, User, CheckCircle2, AlertCircle, Loader2, ArrowRight, Ticket } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    inviteCode: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.text();

      if (response.ok) {
        setStatus('success');
        setMessage(data);
        setFormData({ name: '', phone: '', password: '', inviteCode: '' });
      } else {
        setStatus('error');
        setMessage(data || 'Algo deu errado');
      }
    } catch (err) {
      setStatus('error');
      setMessage('Erro de conexão');
    }
  };

  return (
    <div className="min-h-screen bg-slate-surface flex items-center justify-center p-4 font-sans selection:bg-brand-blue selection:text-white">
      <div className="w-full max-w-[420px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-12 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] border border-slate-border/80"
        >
          <div className="flex flex-col items-center mb-8 text-center">
            <span className="inline-block px-3 py-1 bg-[#f1f5f9] text-[#475569] rounded-full text-[11px] font-bold uppercase tracking-wider mb-4">
              CADASTRAR-SE
            </span>
            <h1 className="text-[28px] font-bold text-slate-header tracking-tight mb-2">
              Criar sua conta
            </h1>
            <p className="text-slate-muted text-[15px]">
              Junte-se à nossa plataforma em segundos
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2 text-left">
              <label className="block text-[13px] font-semibold text-[#475569] uppercase tracking-wide">Nome Completo</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Ex: Roberto Silva"
                  className="w-full bg-[#fcfdfe] border border-slate-border rounded-xl px-4 py-3.5 text-slate-ink placeholder:text-[#94a3b8] focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all outline-hidden text-[15px]"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-[13px] font-semibold text-[#475569] uppercase tracking-wide">Telefone</label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="+258 8x xxx xxxx"
                  className="w-full bg-[#fcfdfe] border border-slate-border rounded-xl px-4 py-3.5 text-slate-ink placeholder:text-[#94a3b8] focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all outline-hidden text-[15px]"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
                <span className="block text-[12px] text-[#94a3b8] mt-1 ml-1">Válido para Moçambique (8x)</span>
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-[13px] font-semibold text-[#475569] uppercase tracking-wide">Senha</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#fcfdfe] border border-slate-border rounded-xl px-4 py-3.5 text-slate-ink placeholder:text-[#94a3b8] focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all outline-hidden text-[15px]"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <label className="block text-[13px] font-semibold text-[#475569] uppercase tracking-wide">Código de Convite</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Código recebido"
                  className="w-full bg-[#fcfdfe] border border-slate-border rounded-xl px-4 py-3.5 text-slate-ink placeholder:text-[#94a3b8] focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all outline-hidden text-[15px]"
                  value={formData.inviteCode}
                  onChange={(e) => setFormData({...formData, inviteCode: e.target.value})}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  {message}
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 text-sm font-medium"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  {message}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-brand-blue text-white hover:bg-brand-blue/90 disabled:bg-slate-200 disabled:text-slate-400 rounded-xl py-4 font-bold shadow-[0_4px_6px_-1px_rgba(37,99,235,0.2)] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                'Criar Usuário'
              )}
            </button>
          </form>

          <div className="mt-7 text-center text-[14px] text-slate-muted">
            Já possui uma conta? <button className="text-brand-blue font-semibold hover:underline">Faça login</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
