import { useState, useEffect, useCallback } from 'react';

interface CmdBlock {
  cmd: string;
  output: string | string[];
}

interface Props {
  commands: CmdBlock[];
  prompt?: string;
}

export default function Terminal({ commands, prompt = 'root@janderik:~#' }: Props) {
  const [visibleLines, setVisibleLines] = useState<{ type: 'cmd' | 'output'; text: string }[]>([]);
  const [currentCmd, setCurrentCmd] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const advance = useCallback(() => {
    if (currentCmd >= commands.length) return;

    const block = commands[currentCmd];
    if (currentChar < block.cmd.length) {
      setCurrentChar((c) => c + 1);
      return;
    }

    const outputs = Array.isArray(block.output) ? block.output : [block.output];
    const done = visibleLines.filter((l) => l.type === 'output').length + visibleLines.filter((l) => l.type === 'cmd').length;
    const outputCount = visibleLines.filter((l) => l.type === 'output').length;

    if (outputCount < outputs.length) {
      setVisibleLines((prev) => [...prev, { type: 'output', text: outputs[outputCount] }]);
      return;
    }

    if (currentCmd < commands.length - 1) {
      setCurrentCmd((c) => c + 1);
      setCurrentChar(0);
    }
  }, [currentCmd, currentChar, commands, visibleLines]);

  useEffect(() => {
    const t = setTimeout(advance, 40);
    return () => clearTimeout(t);
  }, [advance]);

  useEffect(() => {
    const iv = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(iv);
  }, []);

  const cmdLines = visibleLines.filter((l) => l.type === 'cmd');
  const outLines = visibleLines.filter((l) => l.type === 'output');

  return (
    <div className="terminal-window">
      <div className="terminal-bar">
        <span className="terminal-dot red" />
        <span className="terminal-dot amber" />
        <span className="terminal-dot green" />
        <span className="terminal-label">terminal — janderik</span>
      </div>
      <div className="terminal-body">
        {cmdLines.map((l, i) => (
          <div key={`cmd-${i}`} className="terminal-line">
            <span className="terminal-prompt">{prompt}</span> {l.text}
          </div>
        ))}
        {currentCmd < commands.length && (
          <div className="terminal-line">
            <span className="terminal-prompt">{prompt}</span>{' '}
            {commands[currentCmd].cmd.slice(0, currentChar)}
            {showCursor && <span className="terminal-cursor" />}
          </div>
        )}
        {outLines.map((l, i) => (
          <div key={`out-${i}`} className="terminal-output">
            {l.text}
          </div>
        ))}
      </div>
    </div>
  );
}
