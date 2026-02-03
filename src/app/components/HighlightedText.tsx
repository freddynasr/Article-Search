"use client";

export function HighlightedText({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  if (!query.trim()) {
    return <>{text}</>;
  }

  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark
            key={i}
            className="bg-amber-200 rounded px-0.5 font-medium"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

/**
 * Escapes characters that are special in regex so the string can be used safely
 * in new RegExp(). The regex below matches each special character; we replace
 * it with a backslash + the character (e.g. "." → "\.").
 *
 * Character class [ ] matches one of:
 *   .   any character (outside class)
 *   *   zero-or-more quantifier
 *   +   one-or-more quantifier
 *   ?   optional / lazy quantifier
 *   ^   start of string
 *   $   end of string
 *   { } quantifier range, e.g. {1,3}
 *   ( ) grouping / capture
 *   |   alternation (or)
 *   ]   end of character class (escaped as \] so it's literal)
 *   \   escape character (escaped as \\ so it's literal)
 *
 * Flags: g = global (replace every occurrence, not just the first).
 * Replacement "\\$&" = one backslash + the matched character ($&).
 */
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
