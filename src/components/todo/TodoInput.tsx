import { useState } from 'react';
import { Plus } from 'lucide-react';

type TodoInputProps = { onAdd: (text: string) => void; };

export default function TodoInput({ onAdd } : TodoInputProps) { const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); onAdd(value); setValue(''); };

  return ( <form onSubmit={handleSubmit} className="flex gap-2 mb-6"> <input value={value} onChange={(e: React.FormEvent<HTMLInputElement>) => setValue((e.target as HTMLInputElement).value)} placeholder="What needs to be done?" className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-xs focus:outline-hidden focus:ring-2 focus:ring-violet-400 text-gray-800 placeholder-gray-400 transition" aria-label="New todo" /> <button type="submit" disabled={!value.trim()} className="flex items-center gap-1 px-5 py-3 rounded-xl bg-violet-500 hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold shadow-xs transition"><Plus size={18} /> Add</button> </form> );
}
