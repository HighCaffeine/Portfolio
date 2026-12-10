import { useId } from 'react';
import type { PreviewVariant } from '../types/portfolio';

interface ProjectPreviewSvgProps {
  variant: PreviewVariant;
}

export function ProjectPreviewSvg({ variant }: ProjectPreviewSvgProps) {
  const uid = useId().replace(/:/g, '');
  const arrowPrId = `${uid}-arrow-pr`;

  switch (variant) {
    case 'project-run':
      return (
        <svg viewBox="0 0 460 178" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="Project Run 분산 서버 아키텍처 프리뷰">
          <defs>
            <marker id={arrowPrId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-primary)" />
            </marker>
          </defs>

          <rect x="10" y="20" width="112" height="58" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="66" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Unity Client</text>
          <text x="66" y="64" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">DeadReckon</text>

          <line x1="122" y1="49" x2="162" y2="49" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrowPrId})`} />

          <rect x="166" y="16" width="128" height="64" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="230" y="43" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Lobby Server</text>
          <text x="230" y="63" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Dynamic Spawn</text>

          <line x1="294" y1="49" x2="332" y2="49" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrowPrId})`} />

          <rect x="336" y="16" width="114" height="64" rx="7" fill="var(--svg-card)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="393" y="43" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Game IOCP</text>
          <text x="393" y="63" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">RingBuffer</text>

          <rect x="10" y="108" width="134" height="50" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" strokeWidth="1.2" />
          <text x="77" y="130" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">RTT: 14ms</text>
          <text x="77" y="147" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Offset: -6ms</text>

          <rect x="166" y="106" width="284" height="54" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="308" y="129" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Redis 60s TTL Token</text>
          <text x="308" y="148" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">SETEX → Verify &amp; DEL</text>

          <line x1="230" y1="80" x2="230" y2="105" stroke="var(--svg-emerald)" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="393" y1="80" x2="393" y2="105" stroke="var(--svg-emerald)" strokeWidth="1.4" strokeDasharray="4 3" />
        </svg>
      );

    case 'item-trade':
      return (
        <svg viewBox="0 0 460 178" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="권위형 거래 서버 아키텍처 프리뷰">
          <rect x="10" y="24" width="90" height="46" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="55" y="52" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">User A</text>

          <rect x="10" y="106" width="90" height="46" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="55" y="134" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">User B</text>

          <path d="M 100 47 L 138 75 M 100 129 L 138 101" stroke="var(--svg-primary)" strokeWidth="1.6" />

          <rect x="140" y="34" width="142" height="108" rx="8" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="211" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">IOCP Server</text>
          <rect x="152" y="80" width="118" height="46" rx="5" fill="var(--svg-card)" stroke="var(--svg-primary)" strokeWidth="1.1" />
          <text x="211" y="100" textAnchor="middle" fill="var(--svg-primary)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Deque Sim</text>
          <text x="211" y="117" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Slot Check</text>

          <line x1="282" y1="68" x2="318" y2="50" stroke="var(--svg-emerald)" strokeWidth="1.6" />
          <line x1="282" y1="108" x2="318" y2="128" stroke="var(--svg-rose)" strokeWidth="1.5" strokeDasharray="4 3" />

          <rect x="320" y="20" width="130" height="58" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="385" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">MULTI / EXEC</text>
          <text x="385" y="64" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">ACID Commit</text>

          <rect x="320" y="100" width="130" height="56" rx="7" fill="var(--svg-rose-soft)" stroke="var(--svg-rose)" strokeWidth="1.3" />
          <text x="385" y="124" textAnchor="middle" fill="var(--svg-rose)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Zero DB Hit</text>
          <text x="385" y="143" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Reject Early</text>
        </svg>
      );

    case 'mocap-rd':
      return (
        <svg viewBox="0 0 460 178" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="모션캡쳐 3-Tier 네트워크 프리뷰">
          <rect x="10" y="48" width="112" height="82" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="66" y="81" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Xsens MVN</text>
          <text x="66" y="102" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Protobuf IDL</text>

          <line x1="122" y1="89" x2="164" y2="89" stroke="var(--svg-primary)" strokeWidth="1.6" />
          <text x="143" y="79" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">UDP</text>

          <rect x="166" y="34" width="134" height="110" rx="8" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="233" y="66" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">3-Tier Hub</text>
          <text x="233" y="91" textAnchor="middle" fill="var(--svg-primary)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Async Task</text>
          <text x="233" y="114" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Quat.Inverse</text>

          <path d="M 300 64 L 336 42 M 300 89 L 336 89 M 300 114 L 336 136" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="338" y="20" width="112" height="38" rx="6" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.2" />
          <text x="394" y="44" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Cam Client 1</text>

          <rect x="338" y="70" width="112" height="38" rx="6" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.2" />
          <text x="394" y="94" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Cam Client 2</text>

          <rect x="338" y="120" width="112" height="38" rx="6" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.2" />
          <text x="394" y="144" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">BoneRebinder</text>
        </svg>
      );

    case 'coloring-nightmare':
      return (
        <svg viewBox="0 0 460 178" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="Coloring Nightmare 병렬 최적화 프리뷰">
          <rect x="10" y="48" width="100" height="82" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="60" y="81" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">GPU Tex</text>
          <text x="60" y="102" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">AsyncRead</text>

          <line x1="110" y1="89" x2="142" y2="89" stroke="var(--svg-primary)" strokeWidth="1.6" />

          <rect x="144" y="20" width="166" height="138" rx="8" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="227" y="45" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Job + Burst</text>

          <rect x="156" y="58" width="142" height="26" rx="4" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1" />
          <text x="227" y="76" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">NativeArray</text>

          <rect x="156" y="90" width="142" height="26" rx="4" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1" />
          <text x="227" y="108" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">SIMD Workers</text>

          <rect x="156" y="122" width="142" height="26" rx="4" fill="var(--svg-card)" stroke="var(--svg-emerald)" strokeWidth="1" />
          <text x="227" y="140" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Zero-GC Batch</text>

          <line x1="310" y1="89" x2="340" y2="89" stroke="var(--svg-emerald)" strokeWidth="1.6" />

          <rect x="342" y="34" width="108" height="110" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="396" y="72" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Jaccard</text>
          <text x="396" y="95" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">EdgeCollider</text>
          <text x="396" y="116" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">RGB → HSV</text>
        </svg>
      );

    case 'smilegate-sandbox':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="스마일게이트 산학 협업 창의상 프리뷰">
          <rect x="18" y="24" width="194" height="96" rx="8" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="115" y="64" textAnchor="middle" fill="var(--svg-emerald)" fontSize="13.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">창의상 수상</text>
          <text x="115" y="90" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">CKU × Smilegate</text>

          <rect x="236" y="24" width="206" height="96" rx="8" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="339" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Sandbox Core</text>
          <text x="339" y="90" textAnchor="middle" fill="var(--svg-primary)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">2-Person Team</text>
        </svg>
      );

    case 'studio-automation':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="스튜디오 운영 자동화 프리뷰">
          <rect x="14" y="28" width="128" height="88" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.3" />
          <text x="78" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Ubuntu 24h</text>
          <text x="78" y="88" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Python Bot</text>

          <line x1="142" y1="72" x2="170" y2="72" stroke="var(--svg-primary)" strokeWidth="1.5" />

          <rect x="172" y="28" width="124" height="88" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="234" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">GAS Trigger</text>
          <text x="234" y="88" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Server Time</text>

          <line x1="296" y1="72" x2="324" y2="72" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="326" y="28" width="120" height="88" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="386" y="64" textAnchor="middle" fill="var(--svg-emerald)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Integrity</text>
          <text x="386" y="88" textAnchor="middle" fill="var(--svg-text)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Auto Cron</text>
        </svg>
      );

    case 'pc-provisioning':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="대량 PC 자동 프로비저닝 프리뷰">
          <rect x="14" y="28" width="114" height="88" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="71" y="64" textAnchor="middle" fill="var(--svg-primary)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">config.txt</text>
          <text x="71" y="88" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Modular</text>

          <line x1="128" y1="72" x2="160" y2="72" stroke="var(--svg-primary)" strokeWidth="1.5" />

          <rect x="162" y="28" width="138" height="88" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.3" />
          <text x="231" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Batch / PS1</text>
          <text x="231" y="88" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Auto Serial</text>

          <line x1="300" y1="72" x2="330" y2="72" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="332" y="28" width="114" height="88" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="389" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">PC Fleet</text>
          <text x="389" y="88" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Missing: 0</text>
        </svg>
      );

    case 'wak-ent-story':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="Wak Ent. Story 이원화 파이프라인 프리뷰">
          <rect x="14" y="28" width="122" height="88" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="75" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Design Sheet</text>
          <text x="75" y="88" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Raw Input</text>

          <line x1="136" y1="72" x2="166" y2="72" stroke="var(--svg-primary)" strokeWidth="1.5" />

          <rect x="168" y="28" width="126" height="88" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.3" />
          <text x="231" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Game Sheet</text>
          <text x="231" y="88" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Auto JSON</text>

          <line x1="294" y1="72" x2="324" y2="72" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="326" y="28" width="120" height="88" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="386" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Unity Loader</text>
          <text x="386" y="88" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Safe Sync</text>
        </svg>
      );

    case 'monster-hair-salon':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="Monster Hair Salon 오디오 및 TA 프리뷰">
          <rect x="14" y="28" width="128" height="88" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="78" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">FMOD · 4ch VCA</text>
          <text x="78" y="88" textAnchor="middle" fill="var(--svg-muted)" fontSize="10.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">5 SoundDataSO</text>

          <line x1="142" y1="72" x2="164" y2="72" stroke="var(--svg-primary)" strokeWidth="1.5" />

          <rect x="166" y="28" width="132" height="88" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.3" />
          <text x="232" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Korean VoiceGen</text>
          <text x="232" y="88" textAnchor="middle" fill="var(--svg-primary)" fontSize="10.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Liaison · Prosody</text>

          <line x1="298" y1="72" x2="320" y2="72" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="322" y="28" width="124" height="88" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="384" y="64" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">2.5D URP TA</text>
          <text x="384" y="88" textAnchor="middle" fill="var(--svg-text)" fontSize="10.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">TimeOfDay · Shader</text>
        </svg>
      );

    case 'exosister-audio':
      return (
        <svg viewBox="0 0 460 144" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="Exosister 오디오 파이프라인 프리뷰">
          <rect x="14" y="28" width="124" height="88" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="76" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">FMOD Bank</text>
          <text x="76" y="88" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">3D Atten</text>

          <line x1="138" y1="72" x2="166" y2="72" stroke="var(--svg-primary)" strokeWidth="1.5" />

          <rect x="168" y="28" width="132" height="88" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.3" />
          <text x="234" y="64" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Voice Limit</text>
          <text x="234" y="88" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">EQ · Compress</text>

          <line x1="300" y1="72" x2="328" y2="72" stroke="var(--svg-emerald)" strokeWidth="1.5" />

          <rect x="330" y="28" width="116" height="88" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="388" y="64" textAnchor="middle" fill="var(--svg-emerald)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">4-Day Setup</text>
          <text x="388" y="88" textAnchor="middle" fill="var(--svg-text)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Team Guide</text>
        </svg>
      );
  }
}
