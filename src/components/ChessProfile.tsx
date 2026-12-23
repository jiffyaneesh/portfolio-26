import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import ChessPuzzleModal from './ChessPuzzleModal';

interface ChessStats {
  blitz: number;
  rapid: number;
  bullet: number;
}

// A small, static "teaser" position shown on the card. It is decorative only —
// the real, rule-checked puzzle lives in ChessPuzzleModal, opened on click.
interface PreviewPiece {
  glyph: string;
  color: 'w' | 'b';
  col: number;
  row: number;
}

const PREVIEW_PIECES: PreviewPiece[] = [
  { glyph: '♚', color: 'b', col: 6, row: 0 }, // black king
  { glyph: '♜', color: 'w', col: 0, row: 1 }, // white rook
  { glyph: '♛', color: 'w', col: 6, row: 3 }, // white queen
];

/** Chess.com card: current ratings, plus a playable mate-in-one. */
export default function ChessProfile() {
  const { t } = useTranslation();
  const [stats, setStats] = useState<ChessStats>({ blitz: 640, rapid: 690, bullet: 455 });
  const [loading, setLoading] = useState(true);
  const [puzzleOpen, setPuzzleOpen] = useState(false);

  useEffect(() => {
    fetch('https://api.chess.com/pub/player/aneesh1024/stats')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch');
        return r.json();
      })
      .then((data) => {
        setStats({
          blitz: data.chess_blitz?.last?.rating || 640,
          rapid: data.chess_rapid?.last?.rating || 690,
          bullet: data.chess_bullet?.last?.rating || 455,
        });
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const boardCells = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const isDark = (row + col) % 2 === 1;
      const piece = PREVIEW_PIECES.find((p) => p.col === col && p.row === row);
      boardCells.push(
        <span
          key={`${col}-${row}`}
          className="relative flex items-center justify-center"
          style={{ backgroundColor: isDark ? 'var(--board-dark, #769656)' : 'var(--board-light, #eeeed2)' }}
        >
          {piece && (
            <span
              className={`text-[12px] leading-none xl:text-[17px] font-bold ${
                piece.color === 'w'
                  ? 'text-white drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.85)]'
                  : 'text-[#1e1e1e] drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)]'
              }`}
            >
              {piece.glyph}
            </span>
          )}
        </span>
      );
    }
  }

  const ratings = [
    { label: t('chessBullet'), value: stats.bullet },
    { label: t('chessBlitz'), value: stats.blitz },
    { label: t('chessRapid'), value: stats.rapid },
  ];

  return (
    <>
      <div className="surface flex min-w-0 justify-between gap-4 p-5 xl:gap-6 xl:p-6">
        <div className="flex min-w-0 flex-1 flex-col">
          <a
            href="https://www.chess.com/member/aneesh1024"
            target="_blank"
            rel="noopener noreferrer"
            className="card-link self-start"
          >
            Chess.com
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <dl className="mt-auto space-y-2 pt-6 font-label text-sm">
            {ratings.map((r) => (
              <div key={r.label} className="flex items-baseline justify-between gap-3">
                <dt className="text-outline">{r.label}</dt>
                <dd className="text-base font-semibold tabular-nums text-on-surface">
                  {loading ? '...' : r.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The board opens the interactive puzzle */}
        <button
          type="button"
          onClick={() => setPuzzleOpen(true)}
          className="group/puzzle shrink-0 rounded-lg text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <span
            aria-hidden="true"
            className="grid h-24 w-24 grid-cols-8 xl:h-32 xl:w-32 grid-rows-8 overflow-hidden rounded-lg"
          >
            {boardCells}
          </span>
          <span className="mx-auto mt-3 block max-w-24 font-label xl:max-w-32 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 group-hover/puzzle:decoration-primary">
            {t('chessSolve')}: {t('chessPuzzle')}
          </span>
        </button>
      </div>

      <ChessPuzzleModal open={puzzleOpen} onClose={() => setPuzzleOpen(false)} />
    </>
  );
}
