const CodePreview = ({ code }) => {
  const lines = code.split('\n');

  const tokenize = (line) => {
    // Simple syntax highlighting
    return line
      .replace(/\/\/.*/g, match => `<span class="text-slate-500 italic">${match}</span>`)
      .replace(/\b(function|return|const|let|var)\b/g, '<span class="text-violet-400">$1</span>')
      .replace(/\b(data|processed)\b/g, '<span class="text-blue-300">$1</span>')
      .replace(/"([^"]*)"/g, '<span class="text-emerald-400">"$1"</span>')
      .replace(/(&lt;[A-Z][a-zA-Z]*[^&]*\/&gt;|&lt;[A-Z][a-zA-Z]*[^&]*&gt;)/g, '<span class="text-cyan-400">$1</span>')
      .replace(/\b(heavyComputation)\b/g, '<span class="text-yellow-400">$1</span>');
  };

  return (
    <div className="bg-[#13161e] rounded-2xl border border-white/5 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="text-xs text-slate-500 font-mono ml-2">jsx</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>
      {/* Code */}
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-xs leading-relaxed">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="text-slate-600 select-none w-6 shrink-0 text-right mr-4">{i + 1}</span>
              <span
                className="text-slate-300"
                dangerouslySetInnerHTML={{ __html: tokenize(line.replace(/</g, '&lt;').replace(/>/g, '&gt;')) }}
              />
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export default CodePreview;
