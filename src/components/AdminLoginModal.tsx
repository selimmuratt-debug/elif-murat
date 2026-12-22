import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUser = username.trim().toLowerCase();
    if ((normalizedUser === 'burak' || normalizedUser === 'elif') && password === '123456') {
      setError('');
      setUsername('');
      setPassword('');
      onLoginSuccess();
      onClose();
    } else {
      setError('Kullanıcı adı veya şifre hatalı. Lütfen tekrar deneyiniz.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div className="w-full max-w-sm bg-white border-2 border-[#BAE6FD] rounded-2xl overflow-hidden shadow-2xl">
        <div className="h-1.5 rainbow-ribbon" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <div className="flex items-center gap-1.5 text-[#0284C7] mb-1">
                <Lock className="w-4 h-4" />
                <span className="text-xs font-bold">Öğretmen Paneli</span>
              </div>
              <h2
                id="admin-login-title"
                className="text-xl font-semibold text-[#0F172A]"
              >
                Yönetici Girişi
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="p-2 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs font-medium text-[#475569] leading-relaxed mb-5">
            Öğrenci takibini güncellemek, yeni etkinlik, oyun, ders planı veya
            duyuru eklemek için öğretmen hesabınızla giriş yapınız.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold text-[#334155] mb-1.5"
              >
                Kullanıcı Adı
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="burak"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#0EA5E9] text-[#0F172A]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-[#334155] mb-1.5"
              >
                Şifre
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#0EA5E9] text-[#0F172A]"
              />
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#BE123C] bg-[#FFE4E6] border border-[#FECDD3] rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-[#0EA5E9] hover:bg-[#0284C7] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Giriş Yap
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
