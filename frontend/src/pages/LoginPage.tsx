import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { Label } from '@/components/atoms/Label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/atoms/Card';
import translations from '@/i18n/he.json';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'שגיאה בהתחברות');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center">{translations.auth.welcomeBack}</CardTitle>
          <CardDescription className="text-center">
            {translations.auth.loginToContinue}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">{translations.auth.email}</Label>
              <Input
                id="email"
                type="text"
                placeholder="admin@uzoshop.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{translations.auth.password}</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? translations.common.loading : translations.auth.loginButton}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              {translations.auth.noAccount}{' '}
              <Link to="/register" className="text-primary hover:underline">
                {translations.auth.createAccount}
              </Link>
            </p>

            <div className="mt-4 p-3 bg-blue-50 rounded-md text-sm text-blue-800">
              <p className="font-semibold mb-1">👤 חשבונות לדוגמה:</p>
              <p>מנהל ראשי: admin@uzoshop.com / admin123</p>
              <p>מנהל שיווק: marketing@uzoshop.com / manager123</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
