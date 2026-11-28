import React from 'react';
import { DiagramId } from '@/src/types/modelcraft';

interface SymbolPreviewSvgProps {
  diagramId: DiagramId;
  previewType: string;
  className?: string;
}

export const SymbolPreviewSvg: React.FC<SymbolPreviewSvgProps> = ({
  diagramId,
  previewType,
  className = 'w-full h-24',
}) => {
  return (
    <svg
      viewBox="0 0 180 96"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* USE CASE SYMBOLS */}
      {diagramId === 'use-case' && previewType === 'actor' && (
        <g stroke="#000000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="90" cy="22" r="11" fill="#FFFFFF" />
          <line x1="90" y1="33" x2="90" y2="62" />
          <line x1="66" y1="44" x2="114" y2="44" />
          <line x1="90" y1="62" x2="72" y2="84" />
          <line x1="90" y1="62" x2="108" y2="84" />
        </g>
      )}
      {diagramId === 'use-case' && previewType === 'boundary' && (
        <g>
          <rect x="24" y="14" width="132" height="68" rx="4" stroke="#000" strokeWidth="2" fill="#FFF" />
          <text x="90" y="33" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            ATM System
          </text>
          <line x1="24" y1="40" x2="156" y2="40" stroke="#000" strokeWidth="1.2" strokeDasharray="3 3" />
          <ellipse cx="90" cy="60" rx="36" ry="12" stroke="#000" strokeWidth="1.4" fill="#FFF" />
        </g>
      )}
      {diagramId === 'use-case' && previewType === 'oval' && (
        <g>
          <ellipse cx="90" cy="48" rx="64" ry="26" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text x="90" y="52" textAnchor="middle" fill="#000" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
            Withdraw Cash
          </text>
        </g>
      )}
      {diagramId === 'use-case' && previewType === 'association' && (
        <g>
          <circle cx="34" cy="34" r="7" stroke="#000" strokeWidth="2" fill="#FFF" />
          <line x1="34" y1="41" x2="34" y2="60" stroke="#000" strokeWidth="2" />
          <line x1="23" y1="48" x2="45" y2="48" stroke="#000" strokeWidth="2" />
          <line x1="34" y1="60" x2="26" y2="73" stroke="#000" strokeWidth="2" />
          <line x1="34" y1="60" x2="42" y2="73" stroke="#000" strokeWidth="2" />
          <line x1="50" y1="48" x2="96" y2="48" stroke="#000" strokeWidth="2.2" />
          <ellipse cx="130" cy="48" rx="34" ry="18" stroke="#000" strokeWidth="2" fill="#FFF" />
          <text x="130" y="52" textAnchor="middle" fill="#000" fontSize="10" fontWeight="600">
            Goal
          </text>
        </g>
      )}
      {diagramId === 'use-case' && previewType === 'include' && (
        <g>
          <line x1="20" y1="54" x2="152" y2="54" stroke="#000" strokeWidth="2" strokeDasharray="5 4" />
          <polyline points="142,46 155,54 142,62" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
          <text x="86" y="39" textAnchor="middle" fill="#000" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {'<<include>>'}
          </text>
        </g>
      )}
      {diagramId === 'use-case' && previewType === 'extend' && (
        <g>
          <line x1="160" y1="54" x2="28" y2="54" stroke="#000" strokeWidth="2" strokeDasharray="5 4" />
          <polyline points="38,46 25,54 38,62" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
          <text x="94" y="39" textAnchor="middle" fill="#000" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {'<<extend>>'}
          </text>
        </g>
      )}

      {/* CLASS SYMBOLS */}
      {diagramId === 'class' && previewType === 'class-box' && (
        <g>
          <rect x="28" y="10" width="124" height="76" stroke="#000" strokeWidth="2" fill="#FFF" />
          <line x1="28" y1="32" x2="152" y2="32" stroke="#000" strokeWidth="1.6" />
          <line x1="28" y1="58" x2="152" y2="58" stroke="#000" strokeWidth="1.6" />
          <text x="90" y="25" textAnchor="middle" fill="#000" fontSize="12" fontWeight="700">Book</text>
          <text x="36" y="48" fill="#000" fontSize="10" fontFamily="JetBrains Mono, monospace">-title: String</text>
          <text x="36" y="75" fill="#000" fontSize="10" fontFamily="JetBrains Mono, monospace">+borrow()</text>
        </g>
      )}
      {diagramId === 'class' && previewType === 'visibility' && (
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600" fill="#000">
          <rect x="22" y="14" width="136" height="68" rx="6" stroke="#000" strokeWidth="1.8" fill="#FFF" />
          <text x="34" y="34">+ publicMethod()</text>
          <text x="34" y="53">- privateField</text>
          <text x="34" y="72"># protectedData</text>
        </g>
      )}
      {diagramId === 'class' && previewType === 'inheritance' && (
        <g>
          <rect x="60" y="10" width="60" height="22" stroke="#000" strokeWidth="1.8" fill="#FFF" />
          <text x="90" y="25" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">Member</text>
          <line x1="90" y1="45" x2="90" y2="66" stroke="#000" strokeWidth="2" />
          <polygon points="90,33 81,46 99,46" stroke="#000" strokeWidth="2" fill="#FFF" />
          <rect x="60" y="66" width="60" height="22" stroke="#000" strokeWidth="1.8" fill="#FFF" />
          <text x="90" y="81" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">Student</text>
        </g>
      )}
      {diagramId === 'class' && previewType === 'multiplicity' && (
        <g>
          <rect x="14" y="30" width="48" height="34" stroke="#000" strokeWidth="1.8" fill="#FFF" />
          <text x="38" y="51" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">Member</text>
          <line x1="62" y1="47" x2="118" y2="47" stroke="#000" strokeWidth="2" />
          <text x="67" y="40" fill="#000" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">1</text>
          <text x="98" y="40" fill="#000" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">0..*</text>
          <rect x="118" y="30" width="48" height="34" stroke="#000" strokeWidth="1.8" fill="#FFF" />
          <text x="142" y="51" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">Loan</text>
        </g>
      )}

      {/* ACTIVITY SYMBOLS */}
      {diagramId === 'activity' && previewType === 'start-end' && (
        <g>
          <circle cx="52" cy="48" r="14" fill="#000" />
          <text x="52" y="80" textAnchor="middle" fill="#000" fontSize="10" fontWeight="600">Start</text>
          <line x1="72" y1="48" x2="104" y2="48" stroke="#000" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="126" cy="48" r="16" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <circle cx="126" cy="48" r="9" fill="#000" />
          <text x="126" y="80" textAnchor="middle" fill="#000" fontSize="10" fontWeight="600">End</text>
        </g>
      )}
      {diagramId === 'activity' && previewType === 'action' && (
        <g>
          <rect x="28" y="26" width="124" height="44" rx="14" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text x="90" y="52" textAnchor="middle" fill="#000" fontSize="12" fontWeight="600">Select Item</text>
        </g>
      )}
      {diagramId === 'activity' && previewType === 'decision' && (
        <g>
          <polygon points="90,14 134,48 90,82 46,48" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text x="90" y="52" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700">In stock?</text>
          <text x="148" y="42" fill="#000" fontSize="10" fontFamily="JetBrains Mono, monospace">[yes]</text>
          <text x="16" y="42" fill="#000" fontSize="10" fontFamily="JetBrains Mono, monospace">[no]</text>
        </g>
      )}
      {diagramId === 'activity' && previewType === 'fork-join' && (
        <g>
          <line x1="90" y1="12" x2="90" y2="34" stroke="#000" strokeWidth="2" />
          <rect x="34" y="34" width="112" height="7" rx="2" fill="#000" />
          <line x1="56" y1="41" x2="56" y2="76" stroke="#000" strokeWidth="2" />
          <line x1="124" y1="41" x2="124" y2="76" stroke="#000" strokeWidth="2" />
          <polyline points="50,69 56,77 62,69" stroke="#000" strokeWidth="2" fill="none" />
          <polyline points="118,69 124,77 130,69" stroke="#000" strokeWidth="2" fill="none" />
        </g>
      )}
      {diagramId === 'activity' && previewType === 'swimlane' && (
        <g>
          <rect x="20" y="12" width="140" height="72" stroke="#000" strokeWidth="2" fill="#FFF" />
          <line x1="90" y1="12" x2="90" y2="84" stroke="#000" strokeWidth="1.8" />
          <line x1="20" y1="34" x2="160" y2="34" stroke="#000" strokeWidth="1.6" />
          <text x="55" y="27" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">Customer</text>
          <text x="125" y="27" textAnchor="middle" fill="#000" fontSize="10" fontWeight="700">System</text>
          <rect x="30" y="46" width="50" height="22" rx="6" stroke="#000" strokeWidth="1.4" fill="#FFF" />
          <rect x="100" y="46" width="50" height="22" rx="6" stroke="#000" strokeWidth="1.4" fill="#FFF" />
        </g>
      )}

      {/* SEQUENCE SYMBOLS */}
      {diagramId === 'sequence' && previewType === 'lifeline' && (
        <g>
          <rect x="52" y="12" width="76" height="28" stroke="#000" strokeWidth="2" fill="#FFF" />
          <text x="90" y="30" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700">Server</text>
          <line x1="90" y1="40" x2="90" y2="86" stroke="#000" strokeWidth="2" strokeDasharray="5 4" />
        </g>
      )}
      {diagramId === 'sequence' && previewType === 'sync' && (
        <g>
          <line x1="22" y1="54" x2="146" y2="54" stroke="#000" strokeWidth="2.2" />
          <polygon points="158,54 143,46 143,62" fill="#000" />
          <text x="90" y="38" textAnchor="middle" fill="#000" fontSize="11" fontFamily="JetBrains Mono, monospace">login()</text>
        </g>
      )}
      {diagramId === 'sequence' && previewType === 'return' && (
        <g>
          <line x1="158" y1="54" x2="34" y2="54" stroke="#000" strokeWidth="2" strokeDasharray="6 4" />
          <polyline points="42,46 28,54 42,62" stroke="#000" strokeWidth="2" fill="none" />
          <text x="94" y="38" textAnchor="middle" fill="#000" fontSize="11" fontFamily="JetBrains Mono, monospace">200 OK</text>
        </g>
      )}
      {diagramId === 'sequence' && previewType === 'async' && (
        <g>
          <line x1="22" y1="54" x2="152" y2="54" stroke="#000" strokeWidth="2.2" />
          <polyline points="140,46 155,54 140,62" stroke="#000" strokeWidth="2.2" fill="none" />
          <text x="90" y="38" textAnchor="middle" fill="#000" fontSize="11" fontFamily="JetBrains Mono, monospace">logEvent()</text>
        </g>
      )}
      {diagramId === 'sequence' && previewType === 'alt' && (
        <g>
          <rect x="20" y="12" width="140" height="72" stroke="#000" strokeWidth="2" fill="#FFF" />
          <polygon points="20,12 56,12 56,26 48,32 20,32" fill="#000" />
          <text x="36" y="25" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="700">alt</text>
          <text x="64" y="26" fill="#000" fontSize="9.5" fontFamily="JetBrains Mono, monospace">[valid]</text>
          <line x1="20" y1="50" x2="160" y2="50" stroke="#000" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="30" y="66" fill="#000" fontSize="9.5" fontFamily="JetBrains Mono, monospace">[else]</text>
        </g>
      )}

      {/* ER SYMBOLS */}
      {diagramId === 'er' && previewType === 'entity' && (
        <g>
          <rect x="34" y="26" width="112" height="44" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text x="90" y="53" textAnchor="middle" fill="#000" fontSize="13" fontWeight="700">Student</text>
        </g>
      )}
      {diagramId === 'er' && previewType === 'attribute' && (
        <g>
          <ellipse cx="90" cy="48" rx="58" ry="24" stroke="#000" strokeWidth="2" fill="#FFF" />
          <text x="90" y="52" textAnchor="middle" fill="#000" fontSize="12" fontWeight="600">name</text>
        </g>
      )}
      {diagramId === 'er' && previewType === 'pk' && (
        <g>
          <ellipse cx="90" cy="48" rx="64" ry="25" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text
            x="90"
            y="52"
            textAnchor="middle"
            fill="#000"
            fontSize="12"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
            textDecoration="underline"
          >
            student_id
          </text>
        </g>
      )}
      {diagramId === 'er' && previewType === 'relationship' && (
        <g>
          <line x1="12" y1="48" x2="48" y2="48" stroke="#000" strokeWidth="2" />
          <line x1="132" y1="48" x2="168" y2="48" stroke="#000" strokeWidth="2" />
          <polygon points="90,18 134,48 90,78 46,48" stroke="#000" strokeWidth="2.2" fill="#FFF" />
          <text x="90" y="52" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700">Enrolls</text>
          <text x="26" y="40" fill="#000" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">M</text>
          <text x="148" y="40" fill="#000" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">N</text>
        </g>
      )}
    </svg>
  );
};
