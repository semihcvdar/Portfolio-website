import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { useFormStatus } from 'react-dom';
import { useLanguage } from "@/context/language-context";

export default function SubmitBtn() {
  const { pending } = useFormStatus();
  const { language } = useLanguage();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`group flex items-center justify-center gap-2
        h-12 rounded-full border border-[#00a86b] bg-[#00a86b] px-6 text-sm text-[#0f0e1a]
        transition hover:bg-transparent hover:text-[#00a86b]
        disabled:cursor-not-allowed disabled:opacity-60
        dark:border-[#00ff99] dark:bg-[#00ff99] dark:hover:bg-transparent dark:hover:text-[#00ff99]`}
    >
      {pending ? (
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        <>
          {language === 'tr' ? 'Gönder' : 'Send'}
          <FaPaperPlane
            className="text-xs opacity-70 transition-all group-hover:translate-x-1 group-hover:-translate-y-2"
          />
        </>
      )}
    </button>
  );
}
