export type PromotionPiece = "q" | "n" | "r" | "b";

export interface PromotionModalProps {
  color: "white" | "black";
  onSelect: (piece: PromotionPiece) => void;
  onCancel: () => void;
}

const OPTIONS: Array<{ id: PromotionPiece; label: string; whiteGlyph: string; blackGlyph: string }> =
  [
    { id: "q", label: "Dame", whiteGlyph: "♕\uFE0E", blackGlyph: "♛\uFE0E" },
    { id: "n", label: "Cavalier", whiteGlyph: "♘\uFE0E", blackGlyph: "♞\uFE0E" },
    { id: "r", label: "Tour", whiteGlyph: "♖\uFE0E", blackGlyph: "♜\uFE0E" },
    { id: "b", label: "Fou", whiteGlyph: "♗\uFE0E", blackGlyph: "♝\uFE0E" },
  ];

export function PromotionModal({ color, onSelect, onCancel }: PromotionModalProps) {
  return (
    <div
      onClick={onCancel}
      className="absolute inset-0 z-30 bg-black/65 backdrop-blur-sm flex items-center justify-center rounded-xl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-900 border border-amber-500/50 rounded-2xl p-4 shadow-2xl space-y-3"
      >
        <div className="text-xs font-semibold text-center text-zinc-200">
          Choisir la pièce de promotion
        </div>
        <div className="grid grid-cols-4 gap-2">
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className="flex flex-col items-center gap-1 p-3 rounded-xl bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 transition border border-zinc-700"
            >
              <span className="text-3xl leading-none">
                {color === "white" ? opt.whiteGlyph : opt.blackGlyph}
              </span>
              <span className="text-[11px] font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
