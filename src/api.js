// Central place for all Bhagavad Gita API access.
// Every page used to hardcode its own copy of the API key and repeat the same
// fetch boilerplate. That's consolidated here so there is one source of truth.

const API_KEY = import.meta.env.VITE_GITA_API_KEY;
const API_HOST = import.meta.env.VITE_GITA_API_HOST || "bhagavad-gita3.p.rapidapi.com";
const BASE_URL = `https://${API_HOST}/v2`;

async function gitaFetch(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "x-rapidapi-host": API_HOST,
      "x-rapidapi-key": API_KEY,
    },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Gita API request failed (${res.status}): ${body || res.statusText}`);
  }

  return res.json();
}

export function getChapters() {
  return gitaFetch(`/chapters/`);
}

export function getChapter(chapterId) {
  return gitaFetch(`/chapters/${chapterId}/`);
}

export function getVerses(chapterId) {
  return gitaFetch(`/chapters/${chapterId}/verses/`);
}

export function getVerse(chapterId, verseId) {
  return gitaFetch(`/chapters/${chapterId}/verses/${verseId}/`);
}

// Pick the best-matching translation for a verse in the requested language.
// Falls back to English, then to whatever is first available, so the UI
// never silently breaks the way the old hardcoded `commentaries[15]` did.
export function pickTranslation(verse, language = "english") {
  if (!verse?.translations?.length) return null;
  return (
    verse.translations.find((t) => t.language?.toLowerCase() === language) ||
    verse.translations.find((t) => t.language?.toLowerCase() === "english") ||
    verse.translations[0]
  );
}

export function pickCommentary(verse, language = "english") {
  if (!verse?.commentaries?.length) return null;
  return (
    verse.commentaries.find((c) => c.language?.toLowerCase() === language && c.description) ||
    verse.commentaries.find((c) => c.language?.toLowerCase() === "english" && c.description) ||
    verse.commentaries.find((c) => c.description)
  );
}

// Chapter titles/summaries come back from the API with several possible
// field shapes depending on the endpoint version (a flat "_hindi" suffixed
// field, a nested { en, hi } object, or only an English field). These
// helpers try every shape we might get and always fall back to whatever
// English content is available, so switching languages never blanks a page.
export function pickChapterTitle(chapter, language = "english") {
  if (!chapter) return "";
  if (language === "hindi") {
    return (
      chapter.name_translated_hindi ||
      chapter.name_meaning_hindi ||
      chapter.meaning?.hi ||
      chapter.name_meaning ||
      chapter.name ||
      chapter.name_transliterated ||
      chapter.name_translation ||
      chapter.translation ||
      ""
    );
  }
  return (
    chapter.name_transliterated ||
    chapter.name_translation ||
    chapter.translation ||
    chapter.name ||
    ""
  );
}

export function pickChapterSummary(chapter, language = "english") {
  if (!chapter) return "";
  if (language === "hindi") {
    return (
      chapter.chapter_summary_hindi ||
      chapter.summary_hindi ||
      chapter.summary?.hi ||
      chapter.chapter_summary ||
      chapter.summary?.en ||
      ""
    );
  }
  return chapter.chapter_summary || chapter.summary?.en || chapter.summary || "";
}
