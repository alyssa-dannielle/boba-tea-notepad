import { useState } from 'react';
import { Trash2, Download, Coffee } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Notepad() {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('My Boba Notes');

  const clearNote = () => {
    if (window.confirm('Are you sure you want to clear your note?')) {
      setContent('');
    }
  };

  const downloadNote = () => {
    const element = document.createElement('a');
    const file = new Blob([`${title}\n\n${content}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${title}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const characterCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="w-full max-w-3xl">
      {/* Header with boba icon */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <Coffee className="w-8 h-8 text-amber-700" />
        <h1 className="text-4xl font-bold text-amber-900">Boba Notepad</h1>
        <Coffee className="w-8 h-8 text-amber-700" />
      </div>

      {/* Main notepad card */}
      <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-200">
        {/* Boba tea header image */}
        <div className="h-32 overflow-hidden relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1627781245399-a1fe415c0046?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2JhJTIwdGVhJTIwYnViYmxlJTIwdGVhfGVufDF8fHx8MTc3MDY0OTU4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Boba tea"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-100" />
        </div>

        {/* Content area */}
        <div className="p-6">
          {/* Title input */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-2xl font-semibold text-amber-900 bg-transparent border-b-2 border-amber-300 focus:border-amber-500 outline-none px-2 py-2 mb-4 placeholder:text-amber-400"
            placeholder="Note title..."
          />

          {/* Textarea */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-96 p-4 text-amber-950 bg-white/70 rounded-xl border-2 border-amber-200 focus:border-amber-400 outline-none resize-none placeholder:text-amber-400"
            placeholder="Start writing your notes... ☕🧋"
          />

          {/* Footer with stats and actions */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-amber-700 flex gap-4">
              <span>{characterCount} characters</span>
              <span>•</span>
              <span>{wordCount} words</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={downloadNote}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full hover:from-amber-700 hover:to-orange-700 transition-all shadow-md hover:shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Save</span>
              </button>
              <button
                onClick={clearNote}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full hover:from-pink-600 hover:to-rose-600 transition-all shadow-md hover:shadow-lg"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decorative boba pearls at bottom */}
        <div className="flex justify-center gap-2 pb-4">
          <div className="w-3 h-3 rounded-full bg-amber-800" />
          <div className="w-3 h-3 rounded-full bg-amber-900" />
          <div className="w-3 h-3 rounded-full bg-amber-800" />
          <div className="w-3 h-3 rounded-full bg-amber-900" />
          <div className="w-3 h-3 rounded-full bg-amber-800" />
        </div>
      </div>
    </div>
  );
}
