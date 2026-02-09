import { useState } from 'react';
import { Notepad } from './components/Notepad';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 flex items-center justify-center p-4">
      <Notepad />
    </div>
  );
}
