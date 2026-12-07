"use client";
import { useEffect, useState } from "react";

import { isLang, type Lang } from "./i18n-data";
export * from "./i18n-data";

const STORAGE_KEY = "gn_lang";
const EVENT_NAME = "gn-lang-change";

export function getSavedLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const urlLang = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
    if (isLang(urlLang)) {
      localStorage.setItem(STORAGE_KEY, urlLang);
      return urlLang;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {}
  return "en";
}

export function setSavedLang(lang: Lang) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: lang }));
}

export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    setLangState(getSavedLang());
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<Lang>).detail;
      if (isLang(next)) setLangState(next);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isLang(e.newValue)) setLangState(e.newValue);
    };
    window.addEventListener(EVENT_NAME, onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return [
    lang,
    (next: Lang) => {
      setLangState(next);
      setSavedLang(next);
    },
  ];
}

