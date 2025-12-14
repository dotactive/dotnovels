'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function PublishPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handlePublish = async () => {
    const res = await fetch('/api/novels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description }),
    });
    if (res.ok) alert('Publish success!');
  };

  return (
    <div className="p-4">
      <h1>Publish Novel</h1>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <Button onClick={handlePublish}>Publish</Button>
    </div>
  );
}