import { useMemo, useState } from "react";

// A tiny regex checker written for this page. CodeGuardian itself is a separate project.

type Rule = {
  test: RegExp;
  level: "Security" | "Bug risk";
  message: string;
  fix: (line: string) => string;
};

const RULES: Rule[] = [
  {
    test: /^\s*\w*(KEY|SECRET|TOKEN|PASSWORD)\w*\s*=\s*["'][^"']+["']/i,
    level: "Security",
    message: "A secret is written into the code",
    fix: (l) => l.replace(/^(\s*)(\w+)\s*=.*/, '$1$2 = os.environ["$2"]'),
  },
  {
    test: /def .*=\s*(\[\]|\{\})/,
    level: "Bug risk",
    message: "This default list is shared between calls",
    fix: (l) => l.replace(/=\s*(\[\]|\{\})/, "=()"),
  },
  {
    test: /[!=]= None/,
    level: "Bug risk",
    message: "Compare with None using “is”",
    fix: (l) => l.replace("== None", "is None").replace("!= None", "is not None"),
  },
  {
    test: /execute\(\s*f["']/,
    level: "Security",
    message: "SQL injection: user input goes straight into the query",
    fix: (l) => l.replace(/execute\(\s*f(["'])(.*?)\{(\w+)\}(.*?)\1\s*\)/, "execute($1$2?$4$1, ($3,))"),
  },
  {
    test: /except\s*:/,
    level: "Bug risk",
    message: "A bare except hides every error",
    fix: (l) => l.replace(/except\s*:/, "except LookupError:"),
  },
];

const SAMPLE = `import os

API_KEY = "a1b2c3d4e5"

def get_user(db, uid, fields=[]):
    if uid == None:
        return None
    try:
        return db.execute(f"SELECT * FROM users WHERE id={uid}")
    except:
        return None`;

export default function CodeCheck() {
  const [code, setCode] = useState(SAMPLE);
  const lines = code.split("\n");

  const findings = useMemo(
    () => code.split("\n").flatMap((line, i) => RULES.filter((r) => r.test.test(line)).map((rule) => ({ rule, line: i }))),
    [code],
  );
  const flagged = new Map(findings.map((f) => [f.line, f.rule.level]));

  const apply = (which: typeof findings) => {
    const next = [...lines];
    which.forEach((f) => (next[f.line] = f.rule.fix(next[f.line])));
    setCode(next.join("\n"));
  };

  return (
    <div className="check">
      <div className="check-editor" style={{ "--rows": Math.max(12, lines.length) } as React.CSSProperties}>
        <div className="check-gutter" aria-hidden="true">
          {lines.map((_, i) => (
            <span key={i} data-level={flagged.get(i)}>
              {i + 1}
            </span>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          wrap="off"
          aria-label="Python code to check. Edit it and the findings update."
        />
      </div>
      <div className="check-results">
        <div className="check-head">
          <strong aria-live="polite">
            {findings.length === 0 ? "No problems found" : `${findings.length} ${findings.length === 1 ? "problem" : "problems"} found`}
          </strong>
          {findings.length > 0 ? (
            <button onClick={() => apply(findings)}>Fix all</button>
          ) : (
            <button onClick={() => setCode(SAMPLE)}>Start over</button>
          )}
        </div>
        <ul>
          {findings.map((f) => (
            <li key={`${f.line}-${f.rule.message}`} data-level={f.rule.level}>
              <span>
                <b>
                  Line {f.line + 1}, {f.rule.level.toLowerCase()}
                </b>
                {f.rule.message}
              </span>
              <button onClick={() => apply([f])} aria-label={`Fix line ${f.line + 1}`}>
                Fix
              </button>
            </li>
          ))}
        </ul>
        <p className="demo-note">
          Try it: the code is editable. This is a five-rule sample made for this page. For the full engine, open the live app.
        </p>
      </div>
    </div>
  );
}
