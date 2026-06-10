import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

function AuthForm({ mode }: { mode: 'signin' | 'signup' }) {
  const { signIn, signUp } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'signup') {
        await signUp(username, password);
      } else {
        await signIn(username, password);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor={`${mode}-username`} className="text-amber-800">Username</Label>
        <Input
          id={`${mode}-username`}
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
          minLength={mode === 'signup' ? 3 : 1}
          className="border-amber-300 focus:border-amber-500"
          placeholder="Enter username"
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor={`${mode}-password`} className="text-amber-800">Password</Label>
        <Input
          id={`${mode}-password`}
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={mode === 'signup' ? 6 : 1}
          className="border-amber-300 focus:border-amber-500"
          placeholder={mode === 'signup' ? 'Min 6 characters' : 'Enter password'}
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-amber-600 hover:bg-amber-700 text-white"
      >
        {loading ? 'Please wait...' : mode === 'signup' ? 'Create Account' : 'Sign In'}
      </Button>
    </form>
  );
}

export default function AuthScreen() {
  const { playAsGuest } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-amber-100 flex items-center justify-center p-8">
      <Card className="w-full max-w-md border-2 border-amber-300 shadow-xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-3xl text-amber-900">🏴‍☠️ Treasure Hunt 🏴‍☠️</CardTitle>
          <p className="text-amber-700 text-sm mt-1">Sign in to save your scores</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="signin">
            <TabsList className="w-full bg-amber-100">
              <TabsTrigger value="signin" className="flex-1 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                Sign In
              </TabsTrigger>
              <TabsTrigger value="signup" className="flex-1 data-[state=active]:bg-amber-600 data-[state=active]:text-white">
                Sign Up
              </TabsTrigger>
            </TabsList>
            <TabsContent value="signin" className="mt-4">
              <AuthForm mode="signin" />
            </TabsContent>
            <TabsContent value="signup" className="mt-4">
              <AuthForm mode="signup" />
            </TabsContent>
          </Tabs>

          <div className="flex items-center gap-3">
            <Separator className="flex-1 bg-amber-200" />
            <span className="text-amber-600 text-xs">or</span>
            <Separator className="flex-1 bg-amber-200" />
          </div>

          <Button
            variant="ghost"
            onClick={playAsGuest}
            className="w-full text-amber-700 hover:bg-amber-100 hover:text-amber-900"
          >
            Play as Guest
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
