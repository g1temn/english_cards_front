import { useState } from "react";
import { motion } from "motion/react";
import CloseIcon from "@mui/icons-material/Close";

export default function EditCardMenu({ cardData, onClose, onSave }) {
  const [title, setTitle] = useState(cardData.title);
  const [phonetics, setPhonetics] = useState(cardData.phonetics);
  const [meaning, setMeaning] = useState(cardData.meaning);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(cardData.cardId, title, phonetics, meaning);
    setIsSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 font-plus-jakarta-sans text-text-main">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        className="w-full max-w-md bg-bg-main rounded-xl shadow-2xl p-6 relative flex flex-col"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 hover:brightness-50 transition-all duration-150"
        >
          <CloseIcon />
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">Edit Card</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="title" className="font-semibold text-sm">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="p-2 rounded-md outline-none border border-transparent focus:border-text-main bg-white/50"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="phonetics" className="font-semibold text-sm">
              Phonetics
            </label>
            <input
              id="phonetics"
              type="text"
              value={phonetics}
              onChange={(e) => setPhonetics(e.target.value)}
              className="p-2 rounded-md outline-none border border-transparent focus:border-text-main bg-white/50"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="meaning" className="font-semibold text-sm">
              Meaning
            </label>
            <textarea
              id="meaning"
              rows="3"
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              className="p-2 rounded-md outline-none border border-transparent focus:border-text-main bg-white/50 resize-none"
              required
            />
          </div>

          <div className="flex flex-row justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg font-bold text-text-accent hover:brightness-90 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-2 rounded-lg font-bold bg-text-main text-white hover:brightness-90 transition-all disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
