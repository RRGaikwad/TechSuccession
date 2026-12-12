import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Lock, Check, ShieldCheck, AlertTriangle } from 'lucide-react';

const ManageSettings = () => {
  const { updateAdminPassword } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 6) {
      setStatus({ type: 'error', message: 'Password must be at least 6 characters long' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match' });
      return;
    }

    setIsLoading(true);
    try {
      await updateAdminPassword(newPassword);
      setStatus({ type: 'success', message: 'Password updated successfully! Next time you login, use your new password.' });
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to update password. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-ink font-heading">Admin Settings</h1>
        <p className="text-ink-muted">Manage your administrative access and security</p>
      </div>

      <div className="grid gap-6">
        {/* Security Info Card */}
        <div className="card-surface p-6 rounded-2xl border-l-4 border-l-brand">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-brand" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-ink mb-1">Access Security</h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Your admin password is now stored securely in Firebase Firestore.
                This ensures that your changes sync across all devices instantly.
                Keep your password safe as it provides full control over your portfolio content.
              </p>
            </div>
          </div>
        </div>

        {/* Change Password Form */}
        <div className="card-surface p-8 rounded-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-5 h-5 text-brand" />
            <h2 className="text-xl font-bold text-ink font-heading">Change Admin Password</h2>
          </div>

          <form onSubmit={handleUpdatePassword} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-canvas border border-border-warm rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-canvas border border-border-warm rounded-xl px-4 py-3 text-ink focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {status.type && (
              <div className={`p-4 rounded-xl flex items-center gap-3 ${
                status.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {status.type === 'success' ? <Check className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
                <p className="text-sm font-medium">{status.message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="bg-brand hover:bg-brand-hover text-white font-bold py-3 px-8 rounded-xl shadow-md shadow-brand/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Check className="w-5 h-5" />
              )}
              Update Password
            </button>
          </form>
        </div>

        {/* Warning Card */}
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
          <p className="text-xs text-amber-800 flex items-start gap-2 font-medium">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-warm" />
            Warning: Changing your password will affect all devices currently logged in.
            If you forget your password, you will need to manually update the 'settings' document in your Firebase Console.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ManageSettings;
