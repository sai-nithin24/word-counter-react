import { useEffect, useRef, useState } from "react";

const WordCounter = () => {
  const [text, setText] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const textRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  const applyOnSelection = (fn) => {
    const ta = textRef.current;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    if (start !== end) {
      setText(text.slice(0, start) + fn(text.slice(start, end)) + text.slice(end));
    } else {
      setText(fn(text));
    }
  };

  const replaceText = () => {
    if (!find) return;
    applyOnSelection((t) => t.split(find).join(replace));
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const sentences = text.match(/[^.!?]+[.!?]*/g)?.length || 0;
  const readTime = (words * 0.008).toFixed(2);

  return (
    <div className="min-h-screen bg-gradient-to-br 
      from-gray-50 to-gray-200 
      dark:from-gray-900 dark:to-black
      text-gray-900 dark:text-white transition-all">

      <div className="max-w-4xl mx-auto p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold tracking-wide">Word Counter</h1>

          <button
            onClick={() => setDark(!dark)}
            className="px-4 py-2 rounded-lg font-semibold
                       bg-black text-white
                       dark:bg-white dark:text-black"
          >
            {dark ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Textarea */}
        <textarea
          ref={textRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or select text here"
          className="w-full h-44 p-4 rounded-xl shadow-lg
                     bg-white border border-gray-300
                     focus:ring-2 focus:ring-indigo-400
                     dark:bg-gray-900 dark:border-gray-700"
        />

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mt-4">
          <button onClick={() => applyOnSelection(t => t.toUpperCase())} className="btn">
            UPPER
          </button>
          <button onClick={() => applyOnSelection(t => t.toLowerCase())} className="btn">
            lower
          </button>
          <button
            onClick={() =>
              applyOnSelection(t =>
                t.replace(/\b\w/g, c => c.toUpperCase())
              )
            }
            className="btn"
          >
            Capitalize
          </button>
          <button
            onClick={() => setText("")}
            className="btn btn-danger"
          >
            Clear
          </button>
        </div>

        {/* Find & Replace */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <input value={find} onChange={e => setFind(e.target.value)} placeholder="Find" className="input" />
          <input value={replace} onChange={e => setReplace(e.target.value)} placeholder="Replace" className="input" />
          <button onClick={replaceText} className="btn w-full">
            Replace
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          <div className="card">Words<br /><b className="text-xl">{words}</b></div>
          <div className="card">Chars<br /><b className="text-xl">{chars}</b></div>
          <div className="card">Sentences<br /><b className="text-xl">{sentences}</b></div>
          <div className="card">Read Time<br /><b className="text-xl">{readTime} min</b></div>
        </div>

        {/* Preview */}
        <div className="mt-8 p-4 rounded-xl bg-white/70 dark:bg-gray-800/70">
          <h2 className="font-semibold mb-1">Preview</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {text || "Type Something"}
          </p>
        </div>

      </div>
    </div>
  );
};

export default WordCounter;