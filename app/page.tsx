import { supabase } from '@/lib/supabase';

export default async function Home() {
  const { data: novels } = await supabase.from('novels').select('*');

  return (
    <div className="p-4">
      <h1>All Novels</h1>
      <ul>
        {novels?.map((novel) => (
          <li key={novel.id}>{novel.title} - {novel.description}</li>
        ))}
      </ul>
    </div>
  );
}