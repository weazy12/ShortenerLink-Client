import { AppRouter } from '@/routes/app-router/AppRouter';
import { AuthProvider } from '@/contexts/auth/AuthProvider';

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;

