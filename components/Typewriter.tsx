import { useEffect, useState } from "react";

/** Types each word, pauses, deletes it, then moves to the next. */
export default function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const t = setTimeout(() => {
      if (done) setDeleting(true);
      else if (empty) { setDeleting(false); setI(i + 1); }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, done ? 1600 : deleting ? 40 : 90);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block w-[0.6ch] animate-blink bg-accent">&nbsp;</span>
    </span>
  );
}
