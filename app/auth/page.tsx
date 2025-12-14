'use client';  // 客户端组件

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';  // 如果用 Shadcn

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = async () => {
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert('注册成功！检查邮箱确认。');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
      else alert('登录成功！');
    }
  };

  return (
    <div className="p-4">
      <h1>{isSignUp ? '注册' : '登录'}</h1>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="邮箱" className="border p-2" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="密码" className="border p-2" />
      <Button onClick={handleAuth}>{isSignUp ? '注册' : '登录'}</Button>
      <Button variant="link" onClick={() => setIsSignUp(!isSignUp)}>{isSignUp ? '已有账号？登录' : '没有账号？注册'}</Button>
    </div>
  );
}