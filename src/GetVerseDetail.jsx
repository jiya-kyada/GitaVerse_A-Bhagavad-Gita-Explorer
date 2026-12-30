import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getChapter, getVerse, pickTranslation, pickCommentary } from "./api";
import { useAppContext } from "./AppContext";

const DEVANAGARI_RE = /[\u0900-\u097F]/;

function pickSpeechVoice(voices, langPrefix) {
  if (!voices?.length) return null;
  const normalized = (lang) => (lang || "").toLowerCase().replace("_", "-");

  if (langPrefix === "hi") {
    return (
      voices.find((v) => normalized(v.lang) === "hi-in") ||
      voices.find((v) => normalized(v.lang).startsWith("hi-")) ||
      voices.find((v) => normalized(v.lang) === "hi") ||
      voices.find((v) => /hindi|हिन्दी|हिंदी/i.test(v.name || "")) ||
      null
    );
  }

  return (
    voices.find((v) => normalized(v.lang) === "en-in") ||
    voices.find((v) => normalized(v.lang) === "en-us") ||
    voices.find((v) => normalized(v.lang) === "en-gb") ||
    voices.find((v) => normalized(v.lang).startsWith("en-")) ||
    null
  );
}

// Split long text along sentence boundaries so browsers (especially Chrome)
// don't cut off or silently drop Hindi/long TTS utterances mid-passage.
function chunkSpeechText(text, maxLength = 200) {
  const cleaned = (text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLength) return [cleaned];

  const parts = cleaned.split(/(?<=[।|!?.])\s+/);
  const chunks = [];
  let current = "";

  for (const part of parts) {
    if (!current) {
      current = part;
    } else if (current.length + 1 + part.length <= maxLength) {
      current = `${current} ${part}`;
    } else {
      chunks.push(current);
      current = part;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function GetVerseDetail() {
  const { chapterId, verseId } = useParams();
  const navigate = useNavigate();
  const { language } = useAppContext();

  const [chapterData, setChapterData] = useState(null);
  const [verseData, setVerseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioNotice, setAudioNotice] = useState(null);
  const [voices, setVoices] = useState([]);
  const speechSessionRef = useRef(0);

  const stopSpeech = () => {
    speechSessionRef.current += 1;
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  };

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    const loadVoices = () => {
      setVoices(synth.getVoices());
    };
    loadVoices();
    synth.addEventListener?.("voiceschanged", loadVoices);
    return () => synth.removeEventListener?.("voiceschanged", loadVoices);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapterId, verseId]);

  useEffect(() => {
    if (!chapterId || !verseId) {
      setError("Invalid Chapter or Verse ID.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    stopSpeech();
    setAudioNotice(null);

    Promise.all([getChapter(chapterId), getVerse(chapterId, verseId)])
      .then(([chapter, verse]) => {
        setChapterData(chapter);
        setVerseData(verse);
      })
      .catch((err) => setError(err.message || "An error occurred while fetching the verse."))
      .finally(() => setLoading(false));
  }, [chapterId, verseId]);

  useEffect(() => {
    stopSpeech();
    setAudioNotice(null);
  }, [language]);

  useEffect(() => () => stopSpeech(), []);

  const handlePlayAudio = () => {
    const synth = window.speechSynthesis;
    if (!verseData || !synth) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const availableVoices = synth.getVoices().length ? synth.getVoices() : voices;
    const translation = pickTranslation(verseData, language);
    const translationText = (translation?.description || "").replace(/\s+/g, " ").trim();
    const isHindiMode = language === "hindi";
    const translationIsHindi = DEVANAGARI_RE.test(translationText);

    const hindiVoice = pickSpeechVoice(availableVoices, "hi");
    const englishVoice = pickSpeechVoice(availableVoices, "en");

    if ((isHindiMode || translationIsHindi) && availableVoices.length > 0 && !hindiVoice) {
      setAudioNotice(
        "No Hindi voice was found in this browser. Install a Hindi language voice in your device/browser settings for full Hindi translation audio."
      );
    } else {
      setAudioNotice(null);
    }

    const segments = [];
    if (isHindiMode) {
      segments.push({
        text: `श्रीमद्भगवद्गीता, अध्याय ${chapterId}, श्लोक ${verseData.verse_number}।`,
        lang: "hi-IN",
        voice: hindiVoice,
        rate: 0.9,
      });
    } else {
      segments.push({
        text: `Bhagavad Gita, chapter ${chapterId}, verse ${verseData.verse_number}.`,
        lang: englishVoice?.lang || "en-US",
        voice: englishVoice,
        rate: 0.92,
      });
    }

    if (translationText) {
      const prefix = translationIsHindi ? "अनुवाद: " : "Translation: ";
      const lang = translationIsHindi ? "hi-IN" : englishVoice?.lang || "en-US";
      const voice = translationIsHindi ? hindiVoice : englishVoice;
      const rate = translationIsHindi ? 0.9 : 0.92;
      const chunks = chunkSpeechText(`${prefix}${translationText}`);
      for (const chunk of chunks) {
        segments.push({ text: chunk, lang, voice, rate });
      }
    }

    synth.cancel();
    const sessionId = speechSessionRef.current + 1;
    speechSessionRef.current = sessionId;
    setIsSpeaking(true);

    const speakAt = (index) => {
      if (speechSessionRef.current !== sessionId) return;
      if (index >= segments.length) {
        setIsSpeaking(false);
        return;
      }

      const seg = segments[index];
      const utterance = new SpeechSynthesisUtterance(seg.text);
      utterance.lang = seg.voice?.lang || seg.lang;
      if (seg.voice) utterance.voice = seg.voice;
      utterance.rate = seg.rate;
      utterance.onend = () => speakAt(index + 1);
      utterance.onerror = (event) => {
        if (speechSessionRef.current !== sessionId) return;
        if (event?.error === "canceled" || event?.error === "interrupted") return;
        setIsSpeaking(false);
      };
      synth.speak(utterance);
    };

    speakAt(0);
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <p>Loading verse detail...</p>
        <div className="d-flex justify-content-center mb-3">
          <div className="spinner-border text-danger" style={{ width: '5rem', height: '5rem' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return <p className="text-center mt-5 text-danger">Error: {error}</p>;
  }

  if (!verseData) {
    return <p className="text-center mt-5 text-danger">Verse not found.</p>;
  }

  const translation = pickTranslation(verseData, language);
  const commentary = pickCommentary(verseData, language);

  const verseNum = verseData.verse_number;
  const totalVerses = chapterData?.verses_count;
  const hasPrev = verseNum > 1;
  const hasNextInChapter = totalVerses ? verseNum < totalVerses : true;

  const goPrev = () => {
    if (hasPrev) navigate(`/chapter/${chapterId}/verse/${verseNum - 1}`);
  };
  const goNext = () => {
    if (hasNextInChapter) navigate(`/chapter/${chapterId}/verse/${verseNum + 1}`);
  };

  return (
    <>
      <div className="container my-5" style={{ maxWidth: "700px", margin: "auto" }}>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Link to={`/chapter/${chapterId}`} className="text-decoration-none">&larr; Back to Chapter {chapterId}</Link>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={handlePlayAudio}
            disabled={!window.speechSynthesis}
            title={window.speechSynthesis ? "Play audio" : "Audio not supported in this browser"}
          >
            {isSpeaking ? "\u23F9 Stop" : "\u25B6 Play Audio"}
          </button>
        </div>

        {audioNotice && (
          <p className="text-muted text-end mb-2" style={{ fontSize: "0.85rem" }}>
            {audioNotice}
          </p>
        )}

        <h1 className="text-center mb-4 display-5" style={{ fontWeight: "700" }}>
          BG {chapterId}.{verseData.verse_number}
        </h1>

        <p className="lead fs-2 text-center" style={{ color: "orangered", fontFamily: "serif" }}>
          {verseData.text || "Text not available"}
        </p>

        {verseData.transliteration && (
          <p className="text-muted fs-4 text-center mt-4">
            {verseData.transliteration}
          </p>
        )}

        <p className="text-dark text-center" style={{ fontSize: '32px', marginTop: "80px" }}>
          <strong>Translation</strong>
        </p>
        <p className="fs-4 text-start">{translation?.description || "No translation available."}</p>

        <section className="commentary text-dark" style={{ marginTop: "60px" }}>
          <p className="text-center" style={{ fontSize: '32px' }}><strong>Commentary</strong></p>
          {commentary ? (
            <p style={{ fontSize: '20px' }} className="text-start mx-auto text-justify">{commentary.description}</p>
          ) : (
            <p className="text-center text-muted">No commentary available for this verse.</p>
          )}
        </section>

        <div className="d-flex justify-content-between mt-5">
          <button className="btn btn-outline-warning" onClick={goPrev} disabled={!hasPrev}>
            &larr; Previous Verse
          </button>
          <button className="btn btn-outline-warning" onClick={goNext} disabled={!hasNextInChapter}>
            Next Verse &rarr;
          </button>
        </div>
      </div>
      <hr style={{ marginTop: '80px' }} />
    </>
  );
}

export default GetVerseDetail;
