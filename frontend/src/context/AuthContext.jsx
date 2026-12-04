import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: '', icon: 'check_circle' });
  const [isAppLocked, setIsAppLocked] = useState(false);

  const showToast = useCallback((message, icon = 'check_circle') => {
    setToast({ visible: true, message, icon });
    window.clearTimeout(window.__roohToastTimer);
    window.__roohToastTimer = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  const startDemoSession = useCallback(async () => {
    const { data } = await api.post('/auth/session');
    localStorage.setItem('rooh_token', data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const bootstrapAuth = useCallback(async () => {
    setLoading(true);
    try {
      const existingToken = localStorage.getItem('rooh_token');
      if (existingToken) {
        try {
          const { data } = await api.get('/auth/me');
          setUser(data.user);
          setLoading(false);
          return;
        } catch {
          localStorage.removeItem('rooh_token');
        }
      }
      await startDemoSession();
    } catch (err) {
      console.error('Sanctuary bootstrap error:', err);
    } finally {
      setLoading(false);
    }
  }, [startDemoSession]);

  useEffect(() => {
    bootstrapAuth();
  }, [bootstrapAuth]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('rooh_token', data.token);
    setUser(data.user);
    setIsAppLocked(false);
    showToast(`Welcome back to your sanctuary, ${data.user.name}.`);
    return data.user;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('rooh_token', data.token);
    setUser(data.user);
    setIsAppLocked(false);
    showToast(`Your private sanctuary is ready, ${data.user.name}.`);
    return data.user;
  };

  const updateProfile = async (updates) => {
    const { data } = await api.patch('/auth/profile', updates);
    setUser(data.user);
    return data.user;
  };

  const verifyPasscode = async (pin) => {
    const { data } = await api.post('/auth/verify-passcode', { pin });
    return Boolean(data.verified);
  };

  const switchToDemo = async () => {
    const demoUser = await startDemoSession();
    setIsAppLocked(false);
    showToast(`Entered ${demoUser.name}'s Sanctuary.`);
    return demoUser;
  };

  const deleteAccount = async () => {
    await api.delete('/auth/account');
    localStorage.removeItem('rooh_token');
    setIsAppLocked(false);
    await startDemoSession();
    showToast('Your account and all private entries were permanently deleted.', 'delete');
  };

  const getAvatarSrc = () => {
    return user?.avatarStyle === 'illustrated'
      ? '/images/avatar-illustrated.png'
      : '/images/avatar-realistic.png';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        toast,
        showToast,
        isAppLocked,
        setIsAppLocked,
        login,
        register,
        updateProfile,
        verifyPasscode,
        switchToDemo,
        deleteAccount,
        getAvatarSrc,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
