import React from 'react';
import { DiagramId } from '@/src/types/modelcraft';

interface StaticExampleSvgProps {
  diagramId: DiagramId;
  /** Number of step groups revealed (undefined = show all / finished example) */
  visibleUpToStep?: number;
  /** Element group keys to highlight (from "Learn the symbols" hover/tap) */
  highlightedIds?: string[];
  /** Whether to show numbered black circle callouts 1..5 */
  showCallouts?: boolean;
  /** Show activity animated token at waypoint index */
  activityTokenIndex?: number | null;
  /** Show sequence messages up to index (1..8) */
  sequenceMessageLimit?: number;
  className?: string;
  svgRef?: React.Ref<SVGSVGElement>;
}

export const ACTIVITY_TOKEN_POINTS = [
  { x: 265, y: 112, label: 'Start' },
  { x: 265, y: 178, label: 'Login' },
  { x: 265, y: 255, label: 'Select Item' },
  { x: 725, y: 255, label: 'Decision: In stock? [yes]' },
  { x: 265, y: 357, label: 'Fork (Parallel Split)' },
  { x: 265, y: 419, label: 'Payment + Address' },
  { x: 265, y: 481, label: 'Join (Sync)' },
  { x: 725, y: 481, label: 'Confirm Order' },
  { x: 725, y: 540, label: 'End' },
];

export const StaticExampleSvg: React.FC<StaticExampleSvgProps> = ({
  diagramId,
  visibleUpToStep,
  highlightedIds = [],
  showCallouts = true,
  activityTokenIndex = null,
  sequenceMessageLimit = 8,
  className = 'w-full h-auto',
  svgRef,
}) => {
  const showStep = (step: number) =>
    visibleUpToStep === undefined || visibleUpToStep >= step;

  const isHi = (key: string) => highlightedIds.includes(key);
  const sw = (key: string, base = 2) => (isHi(key) ? base + 2 : base);

  // Reusable callout circle renderer
  const Callout = ({ n, x, y }: { n: number; x: number; y: number }) =>
    showCallouts ? (
      <g>
        <circle cx={x} cy={y} r="14" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
        <text
          x={x}
          y={y + 5}
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="16"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          {n}
        </text>
      </g>
    ) : null;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1000 600"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <rect x="0" y="0" width="1000" height="600" fill="#FFFFFF" />

      {/* ==================== 1. USE CASE (ATM SYSTEM) ==================== */}
      {diagramId === 'use-case' && (
        <g fontFamily="Inter, sans-serif">
          <defs>
            <marker
              id="uc-arrow"
              viewBox="0 0 12 12"
              refX="10"
              refY="6"
              markerWidth="10"
              markerHeight="10"
              orient="auto"
            >
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#000000" />
            </marker>
          </defs>

          {/* Step 1: System Boundary */}
          <g style={{ opacity: showStep(1) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <rect
              x="250"
              y="40"
              width="500"
              height="520"
              rx="14"
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth={sw('boundary', 2)}
            />
            <text
              x="500"
              y="74"
              textAnchor="middle"
              fill="#000000"
              fontSize="20"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              ATM System
            </text>
            <line x1="250" y1="88" x2="750" y2="88" stroke="#000000" strokeWidth="1.5" />
            <Callout n={2} x={275} y={64} />
          </g>

          {/* Step 2: Actors (Customer left x=100 y=300, Bank right x=900 y=300) */}
          <g style={{ opacity: showStep(2) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Customer */}
            <g>
              <circle
                cx="100"
                cy="255"
                r="18"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth={sw('actor-customer', 2)}
              />
              <line x1="100" y1="273" x2="100" y2="322" stroke="#000000" strokeWidth={sw('actor-customer', 2)} />
              <line x1="68" y1="292" x2="132" y2="292" stroke="#000000" strokeWidth={sw('actor-customer', 2)} />
              <line x1="100" y1="322" x2="74" y2="358" stroke="#000000" strokeWidth={sw('actor-customer', 2)} />
              <line x1="100" y1="322" x2="126" y2="358" stroke="#000000" strokeWidth={sw('actor-customer', 2)} />
              <text x="100" y="386" textAnchor="middle" fill="#000000" fontSize="18" fontWeight="700">
                Customer
              </text>
            </g>

            {/* Bank */}
            <g>
              <circle
                cx="900"
                cy="255"
                r="18"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth={sw('actor-bank', 2)}
              />
              <line x1="900" y1="273" x2="900" y2="322" stroke="#000000" strokeWidth={sw('actor-bank', 2)} />
              <line x1="868" y1="292" x2="932" y2="292" stroke="#000000" strokeWidth={sw('actor-bank', 2)} />
              <line x1="900" y1="322" x2="874" y2="358" stroke="#000000" strokeWidth={sw('actor-bank', 2)} />
              <line x1="900" y1="322" x2="926" y2="358" stroke="#000000" strokeWidth={sw('actor-bank', 2)} />
              <text x="900" y="386" textAnchor="middle" fill="#000000" fontSize="18" fontWeight="700">
                Bank
              </text>
            </g>
            <Callout n={1} x={56} y={248} />
          </g>

          {/* Step 3: Core Use Cases (all 190x64 => rx=95, ry=32) */}
          <g style={{ opacity: showStep(3) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Insert Card (420, 130) */}
            <ellipse
              cx="420"
              cy="130"
              rx="95"
              ry="32"
              fill={isHi('uc-insert') ? '#000000' : '#FFFFFF'}
              stroke="#000000"
              strokeWidth="2"
            />
            <text
              x="420"
              y="136"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={isHi('uc-insert') ? '#FFFFFF' : '#000000'}
            >
              Insert Card
            </text>

            {/* Withdraw Cash (420, 250) */}
            <ellipse
              cx="420"
              cy="250"
              rx="95"
              ry="32"
              fill={isHi('uc-withdraw') ? '#000000' : '#FFFFFF'}
              stroke="#000000"
              strokeWidth="2"
            />
            <text
              x="420"
              y="256"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={isHi('uc-withdraw') ? '#FFFFFF' : '#000000'}
            >
              Withdraw Cash
            </text>

            {/* Check Balance (420, 370) */}
            <ellipse
              cx="420"
              cy="370"
              rx="95"
              ry="32"
              fill={isHi('uc-balance') ? '#000000' : '#FFFFFF'}
              stroke="#000000"
              strokeWidth="2"
            />
            <text
              x="420"
              y="376"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={isHi('uc-balance') ? '#FFFFFF' : '#000000'}
            >
              Check Balance
            </text>

            <Callout n={3} x={316} y={108} />
          </g>

          {/* Step 4: Straight Solid Association Lines */}
          <g style={{ opacity: showStep(4) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <line
              x1="138"
              y1="274"
              x2="325"
              y2="130"
              stroke="#000000"
              strokeWidth={sw('link-cust-insert', 2)}
            />
            <line
              x1="138"
              y1="292"
              x2="325"
              y2="250"
              stroke="#000000"
              strokeWidth={sw('link-cust-withdraw', 2)}
            />
            <line
              x1="138"
              y1="312"
              x2="325"
              y2="370"
              stroke="#000000"
              strokeWidth={sw('link-cust-balance', 2)}
            />
          </g>

          {/* Step 5: Verify PIN + <<include>> + Bank link */}
          <g style={{ opacity: showStep(5) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <ellipse
              cx="630"
              cy="190"
              rx="95"
              ry="32"
              fill={isHi('uc-pin') ? '#000000' : '#FFFFFF'}
              stroke="#000000"
              strokeWidth="2"
            />
            <text
              x="630"
              y="196"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={isHi('uc-pin') ? '#FFFFFF' : '#000000'}
            >
              Verify PIN
            </text>

            {/* Bank to Verify PIN */}
            <line
              x1="862"
              y1="286"
              x2="722"
              y2="196"
              stroke="#000000"
              strokeWidth={sw('link-bank', 2)}
            />

            {/* Dashed <<include>> Withdraw Cash -> Verify PIN */}
            <line
              x1="504"
              y1="234"
              x2="546"
              y2="208"
              stroke="#000000"
              strokeWidth={sw('rel-include', 2)}
              strokeDasharray="6 5"
              markerEnd="url(#uc-arrow)"
            />
            <rect x="468" y="182" width="118" height="24" rx="4" fill="#FFFFFF" />
            <text
              x="527"
              y="200"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill="#000000"
            >
              {'<<include>>'}
            </text>
            <Callout n={4} x={527} y={160} />
          </g>

          {/* Step 6: Print Receipt + <<extend>> routed cleanly to right of Check Balance */}
          <g style={{ opacity: showStep(6) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <ellipse
              cx="420"
              cy="490"
              rx="95"
              ry="32"
              fill={isHi('uc-receipt') ? '#000000' : '#FFFFFF'}
              stroke="#000000"
              strokeWidth="2"
            />
            <text
              x="420"
              y="496"
              textAnchor="middle"
              fontSize="16"
              fontWeight="600"
              fill={isHi('uc-receipt') ? '#FFFFFF' : '#000000'}
            >
              Print Receipt
            </text>

            {/* Dashed <<extend>> Print Receipt -> Withdraw Cash curving cleanly around Check Balance */}
            <path
              d="M 515 490 Q 628 375 516 262"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('rel-extend', 2)}
              strokeDasharray="6 5"
              markerEnd="url(#uc-arrow)"
            />
            <rect x="528" y="362" width="114" height="24" rx="4" fill="#FFFFFF" />
            <text
              x="585"
              y="380"
              textAnchor="middle"
              fontSize="16"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill="#000000"
            >
              {'<<extend>>'}
            </text>
            <Callout n={5} x={655} y={374} />
          </g>
        </g>
      )}

      {/* ==================== 2. CLASS DIAGRAM (LIBRARY SYSTEM) ==================== */}
      {diagramId === 'class' && (
        <g fontFamily="Inter, sans-serif">
          {/* Step 1 & 2: Member, Book, Loan in one row */}
          <g style={{ opacity: showStep(1) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Member (left: x=40..280, y=45..225) */}
            <rect x="40" y="45" width="240" height="180" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-member', 2)} />
            <line x1="40" y1="87" x2="280" y2="87" stroke="#000000" strokeWidth="2" />
            <line x1="40" y1="154" x2="280" y2="154" stroke="#000000" strokeWidth="2" />
            <text x="160" y="72" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Member</text>
            <text x="54" y="114" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-memberId: int</text>
            <text x="54" y="138" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-name: String</text>
            <text x="54" y="182" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+borrowBook()</text>
            <text x="54" y="208" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+returnBook()</text>

            {/* Book (right: x=700..950, y=45..225) */}
            <rect x="700" y="45" width="250" height="180" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-book', 2)} />
            <line x1="700" y1="87" x2="950" y2="87" stroke="#000000" strokeWidth="2" />
            <line x1="700" y1="154" x2="950" y2="154" stroke="#000000" strokeWidth="2" />
            <text x="825" y="72" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Book</text>
            <text x="714" y="114" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-isbn: String</text>
            <text x="714" y="138" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-title: String</text>
            <text x="714" y="182" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+isAvailable()</text>
            <text x="714" y="208" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+reserve()</text>

            <Callout n={1} x={40} y={45} />
          </g>

          {/* Step 2: Visibility callout */}
          <g style={{ opacity: showStep(2) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <Callout n={2} x={274} y={114} />
          </g>

          {/* Step 3: Loan (center: x=370..610, y=45..225) & Librarian (bottom-right: x=700..950, y=365..545) */}
          <g style={{ opacity: showStep(3) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Loan */}
            <rect x="370" y="45" width="240" height="180" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-loan', 2)} />
            <line x1="370" y1="87" x2="610" y2="87" stroke="#000000" strokeWidth="2" />
            <line x1="370" y1="154" x2="610" y2="154" stroke="#000000" strokeWidth="2" />
            <text x="490" y="72" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Loan</text>
            <text x="384" y="114" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-loanId: int</text>
            <text x="384" y="138" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-dueDate: Date</text>
            <text x="384" y="182" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+isOverdue()</text>
            <text x="384" y="208" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+closeLoan()</text>

            {/* Librarian */}
            <rect x="700" y="370" width="250" height="165" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-librarian', 2)} />
            <line x1="700" y1="412" x2="950" y2="412" stroke="#000000" strokeWidth="2" />
            <line x1="700" y1="468" x2="950" y2="468" stroke="#000000" strokeWidth="2" />
            <text x="825" y="397" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Librarian</text>
            <text x="714" y="444" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-staffId: int</text>
            <text x="714" y="502" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+issueLoan()</text>
          </g>

          {/* Step 4: Associations & Multiplicity */}
          <g style={{ opacity: showStep(4) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Member -- Loan */}
            <line x1="280" y1="135" x2="370" y2="135" stroke="#000000" strokeWidth={sw('rel-member-loan', 2)} />
            <text x="290" y="122" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">1</text>
            <text x="328" y="122" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">0..*</text>

            {/* Loan -- Book */}
            <line x1="610" y1="135" x2="700" y2="135" stroke="#000000" strokeWidth={sw('rel-loan-book', 2)} />
            <text x="616" y="122" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">0..*</text>
            <text x="680" y="122" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">1</text>

            {/* Librarian -- Loan */}
            <polyline
              points="700,452 545,452 545,225"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('rel-librarian-loan', 2)}
            />
            <text x="556" y="252" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">0..*</text>
            <text x="676" y="440" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">1</text>
            <Callout n={3} x={655} y={165} />
          </g>

          {/* Step 5: Student & Teacher below Member with hollow triangle inheritance */}
          <g style={{ opacity: showStep(5) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Student (x=25..235, y=370..535) */}
            <rect x="25" y="370" width="210" height="165" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-student', 2)} />
            <line x1="25" y1="412" x2="235" y2="412" stroke="#000000" strokeWidth="2" />
            <line x1="25" y1="468" x2="235" y2="468" stroke="#000000" strokeWidth="2" />
            <text x="130" y="397" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Student</text>
            <text x="39" y="444" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-rollNo: String</text>
            <text x="39" y="502" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+maxBooks()</text>

            {/* Teacher (x=265..475, y=370..535) */}
            <rect x="265" y="370" width="210" height="165" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('cls-teacher', 2)} />
            <line x1="265" y1="412" x2="475" y2="412" stroke="#000000" strokeWidth="2" />
            <line x1="265" y1="468" x2="475" y2="468" stroke="#000000" strokeWidth="2" />
            <text x="370" y="397" textAnchor="middle" fontSize="18" fontWeight="700" fill="#000000">Teacher</text>
            <text x="279" y="444" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">-dept: String</text>
            <text x="279" y="502" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">+extendLoan()</text>

            {/* Inheritance Lines + Hollow Triangle pointing up to Member */}
            <polyline
              points="130,370 130,305 160,305 160,247"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('rel-inherit-student', 2)}
            />
            <polyline
              points="370,370 370,305 160,305"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('rel-inherit-teacher', 2)}
            />
            <polygon points="160,226 148,248 172,248" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <Callout n={4} x={200} y={272} />
          </g>
        </g>
      )}

      {/* ==================== 3. ACTIVITY DIAGRAM (ONLINE ORDER) ==================== */}
      {diagramId === 'activity' && (
        <g fontFamily="Inter, sans-serif">
          <defs>
            <marker
              id="act-arrow"
              viewBox="0 0 12 12"
              refX="10"
              refY="6"
              markerWidth="9"
              markerHeight="9"
              orient="auto"
            >
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#000000" />
            </marker>
          </defs>

          {/* Step 1: Two Swimlanes & Start Circle */}
          <g style={{ opacity: showStep(1) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <rect x="40" y="25" width="450" height="550" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('lane-customer', 2)} />
            <rect x="490" y="25" width="470" height="550" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('lane-system', 2)} />
            <line x1="40" y1="73" x2="960" y2="73" stroke="#000000" strokeWidth="2" />
            <text x="265" y="56" textAnchor="middle" fontSize="19" fontWeight="700" fill="#000000">Customer</text>
            <text x="725" y="56" textAnchor="middle" fontSize="19" fontWeight="700" fill="#000000">System</text>

            {/* Start node */}
            <circle cx="265" cy="112" r="14" fill="#000000" stroke="#000000" strokeWidth={sw('act-start', 2)} />
            <line x1="265" y1="126" x2="265" y2="152" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <Callout n={1} x={68} y={50} />
            <Callout n={2} x={225} y={112} />
          </g>

          {/* Step 2: Login & Select Item */}
          <g style={{ opacity: showStep(2) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <rect x="175" y="155" width="180" height="46" rx="14" fill={isHi('act-login') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="265" y="184" textAnchor="middle" fontSize="16" fontWeight="600" fill={isHi('act-login') ? '#FFFFFF' : '#000000'}>
              Login
            </text>
            <line x1="265" y1="201" x2="265" y2="229" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />

            <rect x="175" y="232" width="180" height="46" rx="14" fill={isHi('act-select') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="265" y="261" textAnchor="middle" fontSize="16" fontWeight="600" fill={isHi('act-select') ? '#FFFFFF' : '#000000'}>
              Select Item
            </text>
          </g>

          {/* Step 3: Decision "In stock?" with [yes]/[no] */}
          <g style={{ opacity: showStep(3) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <line x1="355" y1="255" x2="640" y2="255" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <polygon
              points="725,213 808,255 725,297 642,255"
              fill="#FFFFFF"
              stroke="#000000"
              strokeWidth={sw('act-decision', 2)}
            />
            <text x="725" y="261" textAnchor="middle" fontSize="16" fontWeight="700" fill="#000000">
              In stock?
            </text>

            {/* [no] loop back cleanly above Select Item */}
            <polyline
              points="725,213 725,178 425,178 425,244 358,244"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('edge-no', 2)}
              strokeDasharray="6 4"
              markerEnd="url(#act-arrow)"
            />
            <rect x="556" y="164" width="54" height="24" rx="4" fill="#FFFFFF" />
            <text x="583" y="182" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">
              [no]
            </text>

            {/* [yes] down & left to Fork */}
            <polyline
              points="725,297 725,326 265,326 265,348"
              fill="none"
              stroke="#000000"
              strokeWidth={sw('edge-yes', 2)}
              markerEnd="url(#act-arrow)"
            />
            <rect x="734" y="302" width="60" height="24" rx="4" fill="#FFFFFF" />
            <text x="764" y="320" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">
              [yes]
            </text>
            <Callout n={3} x={826} y={255} />
          </g>

          {/* Step 4: Fork Bar + Payment & Address */}
          <g style={{ opacity: showStep(4) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <rect x="115" y="352" width="300" height="10" rx="2" fill="#000000" />
            <line x1="175" y1="362" x2="175" y2="393" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <line x1="355" y1="362" x2="355" y2="393" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />

            <rect x="100" y="396" width="150" height="46" rx="14" fill={isHi('act-payment') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="175" y="425" textAnchor="middle" fontSize="16" fontWeight="600" fill={isHi('act-payment') ? '#FFFFFF' : '#000000'}>
              Payment
            </text>

            <rect x="280" y="396" width="150" height="46" rx="14" fill={isHi('act-address') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="355" y="425" textAnchor="middle" fontSize="16" fontWeight="600" fill={isHi('act-address') ? '#FFFFFF' : '#000000'}>
              Address
            </text>
            <Callout n={4} x={90} y={357} />
          </g>

          {/* Step 5: Join Bar + Confirm + End Bullseye */}
          <g style={{ opacity: showStep(5) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <line x1="175" y1="442" x2="175" y2="473" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <line x1="355" y1="442" x2="355" y2="473" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <rect x="115" y="476" width="300" height="10" rx="2" fill="#000000" />
            <line x1="415" y1="481" x2="627" y2="481" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />

            <rect x="630" y="458" width="190" height="46" rx="14" fill={isHi('act-confirm') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="725" y="487" textAnchor="middle" fontSize="16" fontWeight="600" fill={isHi('act-confirm') ? '#FFFFFF' : '#000000'}>
              Confirm Order
            </text>

            <line x1="725" y1="504" x2="725" y2="521" stroke="#000000" strokeWidth="2" markerEnd="url(#act-arrow)" />
            <circle cx="725" cy="540" r="16" fill="#FFFFFF" stroke="#000000" strokeWidth="2.5" />
            <circle cx="725" cy="540" r="9" fill="#000000" />
            <Callout n={5} x={772} y={540} />
          </g>

          {/* Activity Animated Token */}
          {activityTokenIndex !== null && ACTIVITY_TOKEN_POINTS[activityTokenIndex] && (
            <g
              transform={`translate(${ACTIVITY_TOKEN_POINTS[activityTokenIndex].x}, ${ACTIVITY_TOKEN_POINTS[activityTokenIndex].y})`}
              style={{ transition: 'transform 450ms ease' }}
            >
              <circle cx="0" cy="0" r="14" fill="#000000" stroke="#FFFFFF" strokeWidth="3" />
              <circle cx="0" cy="0" r="18" fill="none" stroke="#000000" strokeWidth="2" />
            </g>
          )}
        </g>
      )}

      {/* ==================== 4. SEQUENCE DIAGRAM (USER LOGIN) ==================== */}
      {diagramId === 'sequence' && (
        <g fontFamily="Inter, sans-serif">
          <defs>
            <marker
              id="seq-sync"
              viewBox="0 0 12 12"
              refX="10"
              refY="6"
              markerWidth="10"
              markerHeight="10"
              orient="auto"
            >
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#000000" />
            </marker>
            <marker
              id="seq-open"
              viewBox="0 0 12 12"
              refX="10"
              refY="6"
              markerWidth="10"
              markerHeight="10"
              orient="auto"
            >
              <path d="M 1 1 L 10 6 L 1 11" fill="none" stroke="#000000" strokeWidth="2" />
            </marker>
          </defs>

          {/* Step 1: Four Lifelines Evenly Spaced + Activation Bars */}
          <g style={{ opacity: showStep(1) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {[
              { id: 'll-user', x: 130, label: 'User' },
              { id: 'll-app', x: 375, label: 'App' },
              { id: 'll-server', x: 620, label: 'Server' },
              { id: 'll-db', x: 865, label: 'Database' },
            ].map((ll) => (
              <g key={ll.id}>
                <rect
                  x={ll.x - 75}
                  y="32"
                  width="150"
                  height="46"
                  rx="8"
                  fill={isHi(ll.id) ? '#000000' : '#FFFFFF'}
                  stroke="#000000"
                  strokeWidth={sw(ll.id, 2)}
                />
                <text
                  x={ll.x}
                  y="61"
                  textAnchor="middle"
                  fontSize="18"
                  fontWeight="700"
                  fill={isHi(ll.id) ? '#FFFFFF' : '#000000'}
                >
                  {ll.label}
                </text>
                <line
                  x1={ll.x}
                  y1="78"
                  x2={ll.x}
                  y2="565"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeDasharray="7 6"
                />
              </g>
            ))}

            {/* Activation Bars */}
            <rect x="367" y="122" width="16" height="416" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <rect x="612" y="176" width="16" height="328" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <rect x="857" y="232" width="16" height="114" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <Callout n={1} x={130} y={24} />
          </g>

          {/* Step 2: Messages 1 & 2 (Sync) */}
          <g
            style={{
              opacity: showStep(2) && sequenceMessageLimit >= 1 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="130" y1="132" x2="365" y2="132" stroke="#000000" strokeWidth={sw('msg-1', 2)} markerEnd="url(#seq-sync)" />
            <rect x="150" y="102" width="198" height="22" fill="#FFFFFF" />
            <text x="249" y="119" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              1. enterCredentials()
            </text>
          </g>

          <g
            style={{
              opacity: showStep(2) && sequenceMessageLimit >= 2 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="383" y1="186" x2="610" y2="186" stroke="#000000" strokeWidth={sw('msg-2', 2)} markerEnd="url(#seq-sync)" />
            <rect x="424" y="156" width="146" height="22" fill="#FFFFFF" />
            <text x="497" y="173" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              2. POST /login
            </text>
            <Callout n={2} x={402} y={132} />
          </g>

          {/* Step 3: Messages 3 & 4 (DB query + Return) */}
          <g
            style={{
              opacity: showStep(3) && sequenceMessageLimit >= 3 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="628" y1="242" x2="855" y2="242" stroke="#000000" strokeWidth={sw('msg-3', 2)} markerEnd="url(#seq-sync)" />
            <rect x="658" y="212" width="170" height="22" fill="#FFFFFF" />
            <text x="743" y="229" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              3. findUser(email)
            </text>
          </g>

          <g
            style={{
              opacity: showStep(3) && sequenceMessageLimit >= 4 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="857" y1="292" x2="630" y2="292" stroke="#000000" strokeWidth={sw('msg-4', 2)} strokeDasharray="7 5" markerEnd="url(#seq-open)" />
            <rect x="676" y="262" width="134" height="22" fill="#FFFFFF" />
            <text x="743" y="279" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              4. userRecord
            </text>
            <Callout n={3} x={888} y={292} />
          </g>

          {/* Step 4: Message 5 (Async) */}
          <g
            style={{
              opacity: showStep(4) && sequenceMessageLimit >= 5 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <line x1="628" y1="338" x2="855" y2="338" stroke="#000000" strokeWidth={sw('msg-5', 2)} markerEnd="url(#seq-open)" />
            <rect x="664" y="308" width="158" height="22" fill="#FFFFFF" />
            <text x="743" y="325" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              5. logAttempt()
            </text>
            <Callout n={4} x={888} y={338} />
          </g>

          {/* Step 5: Alt Frame + Messages 6, 7, 8 */}
          <g
            style={{
              opacity: showStep(5) && sequenceMessageLimit >= 6 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            <rect x="70" y="366" width="600" height="186" fill="none" stroke="#000000" strokeWidth={sw('alt-box', 2)} />
            <polygon points="70,366 126,366 126,390 112,398 70,398" fill="#000000" />
            <text x="98" y="388" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">alt</text>
            <rect x="136" y="372" width="158" height="22" fill="#FFFFFF" />
            <text x="215" y="389" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">
              [valid password]
            </text>

            {/* 6. 200 OK */}
            <line x1="612" y1="432" x2="385" y2="432" stroke="#000000" strokeWidth={sw('msg-6', 2)} strokeDasharray="7 5" markerEnd="url(#seq-open)" />
            <rect x="424" y="402" width="148" height="22" fill="#FFFFFF" />
            <text x="498" y="419" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              6. 200 OK + token
            </text>

            {/* Divider */}
            <line x1="70" y1="454" x2="670" y2="454" stroke="#000000" strokeWidth="1.8" strokeDasharray="6 5" />
            <rect x="84" y="460" width="154" height="22" fill="#FFFFFF" />
            <text x="161" y="477" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">
              [else: invalid]
            </text>
            <Callout n={5} x={685} y={376} />
          </g>

          <g
            style={{
              opacity: showStep(5) && sequenceMessageLimit >= 7 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            {/* 7. 401 Invalid */}
            <line x1="612" y1="504" x2="385" y2="504" stroke="#000000" strokeWidth={sw('msg-7', 2)} strokeDasharray="7 5" markerEnd="url(#seq-open)" />
            <rect x="426" y="474" width="144" height="22" fill="#FFFFFF" />
            <text x="498" y="491" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              7. 401 Invalid
            </text>
          </g>

          <g
            style={{
              opacity: showStep(5) && sequenceMessageLimit >= 8 ? 1 : 0,
              transition: 'opacity 300ms ease',
            }}
          >
            {/* 8. showResult() */}
            <line x1="367" y1="532" x2="132" y2="532" stroke="#000000" strokeWidth={sw('msg-8', 2)} strokeDasharray="7 5" markerEnd="url(#seq-open)" />
            <rect x="176" y="502" width="146" height="22" fill="#FFFFFF" />
            <text x="249" y="519" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">
              8. showResult()
            </text>
          </g>
        </g>
      )}

      {/* ==================== 5. ER DIAGRAM (SCHOOL) ==================== */}
      {diagramId === 'er' && (
        <g fontFamily="Inter, sans-serif">
          {/* Step 2: Attribute lines & Primary Keys */}
          <g style={{ opacity: showStep(2) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <line x1="145" y1="145" x2="145" y2="260" stroke="#000000" strokeWidth="2" />
            <line x1="500" y1="145" x2="500" y2="260" stroke="#000000" strokeWidth="2" />
            <line x1="855" y1="145" x2="855" y2="260" stroke="#000000" strokeWidth="2" />

            <ellipse cx="145" cy="115" rx="74" ry="30" fill={isHi('attr-sid') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="145" y="121" textAnchor="middle" fontSize="16" fontWeight="700" textDecoration="underline" fontFamily="JetBrains Mono, monospace" fill={isHi('attr-sid') ? '#FFFFFF' : '#000000'}>
              student_id
            </text>

            <ellipse cx="500" cy="115" rx="74" ry="30" fill={isHi('attr-cid') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="500" y="121" textAnchor="middle" fontSize="16" fontWeight="700" textDecoration="underline" fontFamily="JetBrains Mono, monospace" fill={isHi('attr-cid') ? '#FFFFFF' : '#000000'}>
              course_id
            </text>

            <ellipse cx="855" cy="115" rx="74" ry="30" fill={isHi('attr-tid') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="855" y="121" textAnchor="middle" fontSize="16" fontWeight="700" textDecoration="underline" fontFamily="JetBrains Mono, monospace" fill={isHi('attr-tid') ? '#FFFFFF' : '#000000'}>
              teacher_id
            </text>

            <Callout n={2} x={228} y={96} />
          </g>

          {/* Step 3: Non-key Attributes */}
          <g style={{ opacity: showStep(3) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <line x1="85" y1="450" x2="122" y2="330" stroke="#000000" strokeWidth="2" />
            <line x1="225" y1="450" x2="175" y2="330" stroke="#000000" strokeWidth="2" />
            <line x1="500" y1="450" x2="500" y2="330" stroke="#000000" strokeWidth="2" />
            <line x1="855" y1="450" x2="855" y2="330" stroke="#000000" strokeWidth="2" />

            <ellipse cx="80" cy="480" rx="60" ry="30" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <text x="80" y="486" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">name</text>

            <ellipse cx="230" cy="480" rx="60" ry="30" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <text x="230" y="486" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">email</text>

            <ellipse cx="500" cy="480" rx="68" ry="30" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <text x="500" y="486" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">title</text>

            <ellipse cx="855" cy="480" rx="68" ry="30" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
            <text x="855" y="486" textAnchor="middle" fontSize="16" fontFamily="JetBrains Mono, monospace" fill="#000000">name</text>

            <Callout n={3} x={582} y={480} />
          </g>

          {/* Step 4: Relationship Diamonds & Cardinality */}
          <g style={{ opacity: showStep(4) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            {/* Enrolls (M:N) */}
            <line x1="220" y1="295" x2="425" y2="295" stroke="#000000" strokeWidth={sw('rel-enrolls', 2)} />
            <polygon points="322,255 382,295 322,335 262,295" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('rel-enrolls', 2)} />
            <text x="322" y="301" textAnchor="middle" fontSize="16" fontWeight="700" fill="#000000">Enrolls</text>
            <text x="236" y="282" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">M</text>
            <text x="396" y="282" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">N</text>

            {/* Teaches (N:1) */}
            <line x1="575" y1="295" x2="780" y2="295" stroke="#000000" strokeWidth={sw('rel-teaches', 2)} />
            <polygon points="678,255 738,295 678,335 618,295" fill="#FFFFFF" stroke="#000000" strokeWidth={sw('rel-teaches', 2)} />
            <text x="678" y="301" textAnchor="middle" fontSize="16" fontWeight="700" fill="#000000">Teaches</text>
            <text x="590" y="282" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">N</text>
            <text x="756" y="282" fontSize="17" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#000000">1</text>

            <Callout n={4} x={322} y={235} />
          </g>

          {/* Step 1: Entities (drawn on top of line ends cleanly) */}
          <g style={{ opacity: showStep(1) ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <rect x="70" y="260" width="150" height="70" fill={isHi('ent-student') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="145" y="301" textAnchor="middle" fontSize="18" fontWeight="700" fill={isHi('ent-student') ? '#FFFFFF' : '#000000'}>
              Student
            </text>

            <rect x="425" y="260" width="150" height="70" fill={isHi('ent-course') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="500" y="301" textAnchor="middle" fontSize="18" fontWeight="700" fill={isHi('ent-course') ? '#FFFFFF' : '#000000'}>
              Course
            </text>

            <rect x="780" y="260" width="150" height="70" fill={isHi('ent-teacher') ? '#000000' : '#FFFFFF'} stroke="#000000" strokeWidth="2" />
            <text x="855" y="301" textAnchor="middle" fontSize="18" fontWeight="700" fill={isHi('ent-teacher') ? '#FFFFFF' : '#000000'}>
              Teacher
            </text>
            <Callout n={1} x={70} y={260} />
          </g>
        </g>
      )}
    </svg>
  );
};
