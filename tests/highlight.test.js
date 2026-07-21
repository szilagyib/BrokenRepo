import { describe, it, expect } from 'vitest';

import { highlight } from '../src/stages/stage1-bug.js';
import { SNIPPET } from '../src/logic/bug.js';

describe('highlight', () => {
  it('wraps a comment', () => {
    expect(highlight('// src/core.js')).toBe('<span class="tok-comment">// src/core.js</span>');
  });

  it('wraps keywords and numbers', () => {
    expect(highlight('let beats = 0;')).toBe(
      '<span class="tok-keyword">let</span> beats = <span class="tok-number">0</span>;'
    );
  });

  it('never highlights the markup it just emitted', () => {
    // The bug this guards: a sequential string rule matching class="tok-comment".
    for (const line of SNIPPET.lines) {
      const output = highlight(line);
      expect(output).not.toMatch(/class="<span/);
      expect(output).not.toContain('"tok-comment"</span>');
      expect(output.match(/<span/g)?.length ?? 0).toBe(
        output.match(/<\/span>/g)?.length ?? 0
      );
    }
  });

  it('escapes HTML before highlighting', () => {
    expect(highlight('a < b && c > d')).toBe('a &lt; b &amp;&amp; c &gt; d');
  });

  it('leaves plain text alone', () => {
    expect(highlight('  }')).toBe('  }');
  });
});
