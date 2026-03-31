'use client';

import { useState, useEffect, useCallback } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState, User, STORAGE_KEYS } from '@/types';

interface AuthStore extends AuthState {
  // Actions
  setUser: (user: Omit<User, 'passwordHash'> | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

// 用户认证状态存储
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      isLoading: false,

      setUser: (user) =>
        set({
          isAuthenticated: !!user,
          user: user,
        }),

      setLoading: (loading) =>
        set({
          isLoading: loading,
        }),

      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        }
        set({
          isAuthenticated: false,
          user: null,
        });
      },
    }),
    {
      name: 'natural-chronicles-auth',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);

// 认证操作钩子
export function useAuth() {
  const { isAuthenticated, user, isLoading, setUser, setLoading, logout } = useAuthStore();

  // 登录
  const login = useCallback(async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        if (typeof window !== 'undefined' && data.token) {
          localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
        }
        return { success: true, message: data.message || '登录成功' };
      }

      return { success: false, message: data.message || '登录失败' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: '登录失败，请稍后再试' };
    } finally {
      setLoading(false);
    }
  }, [setUser, setLoading]);

  // 注册
  const register = useCallback(async (username: string, email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (data.success && data.user) {
        setUser(data.user);
        if (typeof window !== 'undefined' && data.token) {
          localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
        }
        return { success: true, message: data.message || '注册成功' };
      }

      return { success: false, message: data.message || '注册失败' };
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, message: '注册失败，请稍后再试' };
    } finally {
      setLoading(false);
    }
  }, [setUser, setLoading]);

  // 登出
  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  // 检查是否是管理员
  const isAdmin = user?.role === 'admin';

  return {
    isAuthenticated,
    user,
    isLoading,
    isAdmin,
    login,
    register,
    logout: handleLogout,
  };
}
