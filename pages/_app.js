import '../styles/globals.css';
import { AuthProvider, useAuth } from '../lib/auth';
import { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';

const PUBLIC_PAGES = ['/login'];

function AppContent({ Component, pageProps }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0D0D0D' }}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-full border-4 border-voda-red border-t-transparent mx-auto mb-4 animate-spin"
            style={{ borderColor: 'rgba(228,0,0,0.3)', borderTopColor: '#E40000' }} />
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Loading...</p>
        </div>
      </div>
    );
  }

  const isPublic = PUBLIC_PAGES.includes(router.pathname);

  if (!user && !isPublic) {
    if (typeof window !== 'undefined') router.push('/login');
    return null;
  }

  if (isPublic) return <Component {...pageProps} />;

  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1A1A1A', color: '#fff', border: '1px solid rgba(228,0,0,0.3)' },
          success: { iconTheme: { primary: '#E40000', secondary: '#fff' } },
        }}
      />
      <AppContent Component={Component} pageProps={pageProps} />
    </AuthProvider>
  );
}
