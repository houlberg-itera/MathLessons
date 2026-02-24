/**
 * Login/Signup Page
 * Combined authentication page with toggle
 */

import type { Metadata } from 'next';
import AuthForm from '@/components/auth/AuthForm';

export const metadata: Metadata = {
  title: 'Log ind | Mattelektioner',
  description: 'Log ind som forælder eller opret konto til Mattelektioner',
};

export default function LoginPage() {
  return <AuthForm />;
}
