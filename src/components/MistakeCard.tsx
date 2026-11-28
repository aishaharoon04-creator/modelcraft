import React from 'react';
import { Check, X } from 'lucide-react';
import { MistakeExample } from '@/src/types/modelcraft';

interface MistakeCardProps {
  mistake: MistakeExample;
}

const MistakeVisualSvg: React.FC<{ mistake: MistakeExample; mode: 'wrong' | 'correct' }> = ({
  mistake,
  mode,
}) => {
  const { diagramType, variant } = mistake;

  return (
    <svg viewBox="0 0 240 100" className="w-full h-24" fill="none" aria-hidden="true">
      {/* USE CASE MISTAKES */}
      {diagramType === 'use-case' && variant === 1 && (
        mode === 'wrong' ? (
          <g>
            <ellipse cx="48" cy="52" rx="40" ry="18" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="48" y="56" textAnchor="middle" fontSize="9.5" fill="#000">Withdraw</text>
            <line x1="88" y1="52" x2="148" y2="52" stroke="#000" strokeWidth="1.6" strokeDasharray="4 3" />
            <polyline points="141,47 150,52 141,57" stroke="#000" strokeWidth="1.6" />
            <text x="118" y="42" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono">{'<<extend>>'}</text>
            <ellipse cx="192" cy="52" rx="40" ry="18" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="192" y="56" textAnchor="middle" fontSize="9.5" fill="#000">Verify PIN</text>
          </g>
        ) : (
          <g>
            <ellipse cx="48" cy="52" rx="40" ry="18" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="48" y="56" textAnchor="middle" fontSize="9.5" fill="#000">Withdraw</text>
            <line x1="88" y1="52" x2="148" y2="52" stroke="#000" strokeWidth="1.8" strokeDasharray="4 3" />
            <polyline points="141,47 150,52 141,57" stroke="#000" strokeWidth="1.8" />
            <text x="118" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">{'<<include>>'}</text>
            <ellipse cx="192" cy="52" rx="40" ry="18" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="192" y="56" textAnchor="middle" fontSize="9.5" fill="#000">Verify PIN</text>
          </g>
        )
      )}

      {diagramType === 'use-case' && variant === 2 && (
        mode === 'wrong' ? (
          <g>
            <rect x="30" y="14" width="180" height="72" rx="8" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="120" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#000">ATM System</text>
            <circle cx="65" cy="48" r="6" stroke="#000" strokeWidth="1.6" />
            <line x1="65" y1="54" x2="65" y2="70" stroke="#000" strokeWidth="1.6" />
            <line x1="55" y1="60" x2="75" y2="60" stroke="#000" strokeWidth="1.6" />
            <ellipse cx="150" cy="60" rx="42" ry="16" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="150" y="64" textAnchor="middle" fontSize="9.5">Withdraw</text>
          </g>
        ) : (
          <g>
            <circle cx="34" cy="42" r="7" stroke="#000" strokeWidth="1.8" />
            <line x1="34" y1="49" x2="34" y2="68" stroke="#000" strokeWidth="1.8" />
            <line x1="23" y1="56" x2="45" y2="56" stroke="#000" strokeWidth="1.8" />
            <line x1="46" y1="56" x2="96" y2="56" stroke="#000" strokeWidth="1.6" />
            <rect x="74" y="14" width="142" height="72" rx="8" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="145" y="29" textAnchor="middle" fontSize="9.5" fontWeight="700">ATM System</text>
            <ellipse cx="145" cy="56" rx="45" ry="17" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="145" y="60" textAnchor="middle" fontSize="9.5">Withdraw</text>
          </g>
        )
      )}

      {diagramType === 'use-case' && variant === 3 && (
        mode === 'wrong' ? (
          <g>
            <ellipse cx="52" cy="52" rx="38" ry="17" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="52" y="56" textAnchor="middle" fontSize="9">Step 1</text>
            <line x1="90" y1="52" x2="146" y2="52" stroke="#000" strokeWidth="1.8" />
            <polygon points="150,52 142,47 142,57" fill="#000" />
            <ellipse cx="188" cy="52" rx="38" ry="17" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="188" y="56" textAnchor="middle" fontSize="9">Step 2</text>
          </g>
        ) : (
          <g>
            <circle cx="34" cy="44" r="7" stroke="#000" strokeWidth="1.8" />
            <line x1="34" y1="51" x2="34" y2="70" stroke="#000" strokeWidth="1.8" />
            <line x1="44" y1="54" x2="108" y2="34" stroke="#000" strokeWidth="1.6" />
            <line x1="44" y1="58" x2="108" y2="72" stroke="#000" strokeWidth="1.6" />
            <ellipse cx="158" cy="32" rx="46" ry="16" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="158" y="36" textAnchor="middle" fontSize="9.5">Withdraw</text>
            <ellipse cx="158" cy="72" rx="46" ry="16" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="158" y="76" textAnchor="middle" fontSize="9.5">Check Balance</text>
          </g>
        )
      )}

      {/* CLASS MISTAKES */}
      {diagramType === 'class' && variant === 1 && (
        mode === 'wrong' ? (
          <g>
            <rect x="80" y="10" width="80" height="24" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="120" y="26" textAnchor="middle" fontSize="10" fontWeight="700">Member</text>
            <line x1="120" y1="34" x2="120" y2="55" stroke="#000" strokeWidth="1.6" />
            <polygon points="120,66 112,55 128,55" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <rect x="80" y="68" width="80" height="24" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="120" y="84" textAnchor="middle" fontSize="10" fontWeight="700">Student</text>
          </g>
        ) : (
          <g>
            <rect x="80" y="10" width="80" height="24" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="120" y="26" textAnchor="middle" fontSize="10" fontWeight="700">Member</text>
            <polygon points="120,35 112,47 128,47" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <line x1="120" y1="47" x2="120" y2="68" stroke="#000" strokeWidth="1.8" />
            <rect x="80" y="68" width="80" height="24" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="120" y="84" textAnchor="middle" fontSize="10" fontWeight="700">Student</text>
          </g>
        )
      )}

      {diagramType === 'class' && variant === 2 && (
        mode === 'wrong' ? (
          <g>
            <rect x="60" y="16" width="120" height="68" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <line x1="60" y1="40" x2="180" y2="40" stroke="#000" strokeWidth="1.4" />
            <text x="120" y="32" textAnchor="middle" fontSize="12" fontWeight="700">Books</text>
            <text x="70" y="58" fontSize="9.5" fontFamily="JetBrains Mono">-titles: list</text>
          </g>
        ) : (
          <g>
            <rect x="60" y="16" width="120" height="68" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <line x1="60" y1="40" x2="180" y2="40" stroke="#000" strokeWidth="1.4" />
            <text x="120" y="32" textAnchor="middle" fontSize="12" fontWeight="700">Book</text>
            <text x="70" y="58" fontSize="9.5" fontFamily="JetBrains Mono">-title: String</text>
          </g>
        )
      )}

      {diagramType === 'class' && variant === 3 && (
        mode === 'wrong' ? (
          <g>
            <rect x="16" y="32" width="66" height="36" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="49" y="54" textAnchor="middle" fontSize="10" fontWeight="700">Member</text>
            <line x1="82" y1="50" x2="158" y2="50" stroke="#000" strokeWidth="1.6" />
            <rect x="158" y="32" width="66" height="36" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="191" y="54" textAnchor="middle" fontSize="10" fontWeight="700">Loan</text>
          </g>
        ) : (
          <g>
            <rect x="16" y="32" width="66" height="36" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="49" y="54" textAnchor="middle" fontSize="10" fontWeight="700">Member</text>
            <line x1="82" y1="50" x2="158" y2="50" stroke="#000" strokeWidth="1.8" />
            <text x="88" y="42" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">1</text>
            <text x="132" y="42" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">0..*</text>
            <rect x="158" y="32" width="66" height="36" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="191" y="54" textAnchor="middle" fontSize="10" fontWeight="700">Loan</text>
          </g>
        )
      )}

      {/* ACTIVITY MISTAKES */}
      {diagramType === 'activity' && variant === 1 && (
        mode === 'wrong' ? (
          <g>
            <polygon points="80,22 120,50 80,78 40,50" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="80" y="53" textAnchor="middle" fontSize="9" fontWeight="700">Stock?</text>
            <line x1="120" y1="42" x2="195" y2="28" stroke="#000" strokeWidth="1.6" />
            <line x1="120" y1="58" x2="195" y2="74" stroke="#000" strokeWidth="1.6" />
          </g>
        ) : (
          <g>
            <polygon points="80,22 120,50 80,78 40,50" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="80" y="53" textAnchor="middle" fontSize="9" fontWeight="700">Stock?</text>
            <line x1="120" y1="42" x2="195" y2="28" stroke="#000" strokeWidth="1.8" />
            <text x="155" y="26" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">[yes]</text>
            <line x1="120" y1="58" x2="195" y2="74" stroke="#000" strokeWidth="1.8" />
            <text x="155" y="82" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">[no]</text>
          </g>
        )
      )}

      {diagramType === 'activity' && variant === 2 && (
        mode === 'wrong' ? (
          <g>
            <polygon points="60,26 94,50 60,74 26,50" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="60" y="53" textAnchor="middle" fontSize="8">Both?</text>
            <line x1="94" y1="42" x2="136" y2="28" stroke="#000" strokeWidth="1.6" />
            <line x1="94" y1="58" x2="136" y2="72" stroke="#000" strokeWidth="1.6" />
            <rect x="138" y="14" width="76" height="24" rx="8" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="176" y="30" textAnchor="middle" fontSize="9">Payment</text>
            <rect x="138" y="60" width="76" height="24" rx="8" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="176" y="76" textAnchor="middle" fontSize="9">Address</text>
          </g>
        ) : (
          <g>
            <rect x="52" y="22" width="8" height="56" rx="2" fill="#000" />
            <line x1="60" y1="30" x2="136" y2="30" stroke="#000" strokeWidth="1.8" />
            <line x1="60" y1="70" x2="136" y2="70" stroke="#000" strokeWidth="1.8" />
            <rect x="138" y="18" width="76" height="24" rx="8" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="176" y="34" textAnchor="middle" fontSize="9">Payment</text>
            <rect x="138" y="58" width="76" height="24" rx="8" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="176" y="74" textAnchor="middle" fontSize="9">Address</text>
          </g>
        )
      )}

      {diagramType === 'activity' && variant === 3 && (
        mode === 'wrong' ? (
          <g>
            <rect x="46" y="32" width="110" height="34" rx="10" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="101" y="53" textAnchor="middle" fontSize="10" fontWeight="600">Confirm Order</text>
            <text x="182" y="53" fontSize="12" fontWeight="700">?</text>
          </g>
        ) : (
          <g>
            <rect x="34" y="32" width="104" height="34" rx="10" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="86" y="53" textAnchor="middle" fontSize="10" fontWeight="600">Confirm Order</text>
            <line x1="138" y1="49" x2="176" y2="49" stroke="#000" strokeWidth="1.8" />
            <circle cx="192" cy="49" r="12" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <circle cx="192" cy="49" r="6" fill="#000" />
          </g>
        )
      )}

      {/* SEQUENCE MISTAKES */}
      {diagramType === 'sequence' && variant === 1 && (
        mode === 'wrong' ? (
          <g>
            <line x1="36" y1="20" x2="36" y2="86" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="204" y1="20" x2="204" y2="86" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="204" y1="54" x2="44" y2="54" stroke="#000" strokeWidth="1.8" />
            <polygon points="36,54 48,48 48,60" fill="#000" />
            <text x="120" y="44" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono">return user (solid!)</text>
          </g>
        ) : (
          <g>
            <line x1="36" y1="20" x2="36" y2="86" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="204" y1="20" x2="204" y2="86" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="204" y1="54" x2="42" y2="54" stroke="#000" strokeWidth="1.8" strokeDasharray="5 4" />
            <polyline points="48,48 38,54 48,60" stroke="#000" strokeWidth="1.8" />
            <text x="120" y="44" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono">userRecord (dashed)</text>
          </g>
        )
      )}

      {diagramType === 'sequence' && variant === 2 && (
        mode === 'wrong' ? (
          <g>
            <line x1="40" y1="14" x2="40" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="200" y1="14" x2="200" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="40" y1="74" x2="194" y2="30" stroke="#000" strokeWidth="1.8" />
            <polygon points="200,28 188,26 192,36" fill="#000" />
            <text x="120" y="82" textAnchor="middle" fontSize="9">Upward in time</text>
          </g>
        ) : (
          <g>
            <line x1="40" y1="14" x2="40" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="200" y1="14" x2="200" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="40" y1="36" x2="192" y2="36" stroke="#000" strokeWidth="1.8" />
            <polygon points="200,36 189,31 189,41" fill="#000" />
            <line x1="200" y1="68" x2="46" y2="68" stroke="#000" strokeWidth="1.8" strokeDasharray="5 4" />
            <polyline points="52,63 42,68 52,73" stroke="#000" strokeWidth="1.8" />
          </g>
        )
      )}

      {diagramType === 'sequence' && variant === 3 && (
        mode === 'wrong' ? (
          <g>
            <line x1="44" y1="16" x2="44" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="196" y1="16" x2="196" y2="88" stroke="#000" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="196" y1="36" x2="48" y2="36" stroke="#000" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="120" y="30" textAnchor="middle" fontSize="9">200 OK</text>
            <line x1="196" y1="68" x2="48" y2="68" stroke="#000" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="120" y="62" textAnchor="middle" fontSize="9">401 Error</text>
          </g>
        ) : (
          <g>
            <rect x="30" y="14" width="180" height="74" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <rect x="30" y="14" width="28" height="16" fill="#000" />
            <text x="44" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFF">alt</text>
            <text x="64" y="26" fontSize="8.5" fontFamily="JetBrains Mono">[valid] 200 OK</text>
            <line x1="30" y1="50" x2="210" y2="50" stroke="#000" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="40" y="70" fontSize="8.5" fontFamily="JetBrains Mono">[else] 401 Error</text>
          </g>
        )
      )}

      {/* ER MISTAKES */}
      {diagramType === 'er' && variant === 1 && (
        mode === 'wrong' ? (
          <g>
            <rect x="64" y="48" width="112" height="36" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="120" y="70" textAnchor="middle" fontSize="11" fontWeight="700">Student</text>
            <ellipse cx="120" cy="22" rx="44" ry="14" stroke="#000" strokeWidth="1.4" fill="#FFF" />
            <text x="120" y="26" textAnchor="middle" fontSize="9.5">name (no PK)</text>
            <line x1="120" y1="36" x2="120" y2="48" stroke="#000" strokeWidth="1.4" />
          </g>
        ) : (
          <g>
            <rect x="64" y="48" width="112" height="36" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="120" y="70" textAnchor="middle" fontSize="11" fontWeight="700">Student</text>
            <ellipse cx="120" cy="22" rx="48" ry="14" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="120" y="26" textAnchor="middle" fontSize="9.5" fontWeight="700" textDecoration="underline" fontFamily="JetBrains Mono">student_id</text>
            <line x1="120" y1="36" x2="120" y2="48" stroke="#000" strokeWidth="1.6" />
          </g>
        )
      )}

      {diagramType === 'er' && variant === 2 && (
        mode === 'wrong' ? (
          <g>
            <rect x="50" y="20" width="140" height="62" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="120" y="38" textAnchor="middle" fontSize="10" fontWeight="700">Student</text>
            <line x1="50" y1="44" x2="190" y2="44" stroke="#000" strokeWidth="1.2" />
            <text x="60" y="62" fontSize="8.5" fontFamily="JetBrains Mono">courses: "CS101,CS102"</text>
          </g>
        ) : (
          <g>
            <rect x="12" y="34" width="54" height="32" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="39" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700">Student</text>
            <rect x="86" y="34" width="68" height="32" stroke="#000" strokeWidth="1.8" fill="#000" />
            <text x="120" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFF">Enrollment</text>
            <rect x="174" y="34" width="54" height="32" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="201" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700">Course</text>
            <line x1="66" y1="50" x2="86" y2="50" stroke="#000" strokeWidth="1.6" />
            <line x1="154" y1="50" x2="174" y2="50" stroke="#000" strokeWidth="1.6" />
          </g>
        )
      )}

      {diagramType === 'er' && variant === 3 && (
        mode === 'wrong' ? (
          <g>
            <rect x="16" y="32" width="66" height="34" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="49" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700">Teacher</text>
            <line x1="82" y1="49" x2="158" y2="49" stroke="#000" strokeWidth="1.6" />
            <text x="90" y="42" fontSize="9.5" fontFamily="JetBrains Mono">N</text>
            <text x="142" y="42" fontSize="9.5" fontFamily="JetBrains Mono">1</text>
            <rect x="158" y="32" width="66" height="34" stroke="#000" strokeWidth="1.6" fill="#FFF" />
            <text x="191" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700">Course</text>
          </g>
        ) : (
          <g>
            <rect x="16" y="32" width="66" height="34" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="49" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700">Teacher</text>
            <line x1="82" y1="49" x2="158" y2="49" stroke="#000" strokeWidth="1.8" />
            <text x="90" y="42" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">1</text>
            <text x="142" y="42" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">N</text>
            <rect x="158" y="32" width="66" height="34" stroke="#000" strokeWidth="1.8" fill="#FFF" />
            <text x="191" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700">Course</text>
          </g>
        )
      )}
    </svg>
  );
};

export const MistakeCard: React.FC<MistakeCardProps> = ({ mistake }) => {
  return (
    <div className="rounded-[20px] border-[1.5px] border-black bg-white p-5 flex flex-col gap-4">
      <h4 className="text-[18px] font-bold leading-snug">{mistake.title}</h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* WRONG CARD (diagonal hatch frame) */}
        <div className="rounded-[14px] border-[1.5px] border-black pattern-hatch p-2.5">
          <div className="rounded-[10px] border border-black bg-white p-3">
            <div className="flex items-center gap-1.5 font-bold text-[13px] mb-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-black bg-white">
                <X className="w-3 h-3" />
              </span>
              <span>Wrong</span>
            </div>
            <MistakeVisualSvg mistake={mistake} mode="wrong" />
            <p className="mt-2 text-[12.5px] font-mono leading-snug">
              {mistake.wrongLabel}
            </p>
          </div>
        </div>

        {/* CORRECT CARD (solid black header contrast) */}
        <div className="rounded-[14px] border-[1.5px] border-black bg-white p-2.5">
          <div className="rounded-[10px] border-[1.5px] border-black bg-white p-3 h-full flex flex-col">
            <div className="flex items-center gap-1.5 font-bold text-[13px] mb-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black text-white">
                <Check className="w-3 h-3" />
              </span>
              <span>Correct</span>
            </div>
            <MistakeVisualSvg mistake={mistake} mode="correct" />
            <p className="mt-2 text-[12.5px] font-mono leading-snug font-semibold">
              {mistake.correctLabel}
            </p>
          </div>
        </div>
      </div>

      <p className="text-[15px] leading-relaxed border-t border-black pt-3">
        {mistake.explanation}
      </p>
    </div>
  );
};
