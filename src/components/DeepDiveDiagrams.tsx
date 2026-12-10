import { useId } from 'react';
import type { DeepDiveDiagramId } from '../types/portfolio';

interface DeepDiveDiagramsProps {
  diagramId: DeepDiveDiagramId;
}

export function DeepDiveDiagrams({ diagramId }: DeepDiveDiagramsProps) {
  const uid = useId().replace(/:/g, '');
  const arrow1Id = `${uid}-dd-arrow-1`;
  const arrow1eId = `${uid}-dd-arrow-1e`;
  const arrow3Id = `${uid}-dd-arrow-3`;
  const arrow4Id = `${uid}-dd-arrow-4`;

  switch (diagramId) {
    case 'distributed-lobby-redis':
      return (
        <svg viewBox="4 10 512 190" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="분산 로비-게임 서버 및 Redis TTL 2차 인증 흐름도">
          <defs>
            <marker id={arrow1Id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-primary)" />
            </marker>
            <marker id={arrow1eId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-emerald)" />
            </marker>
          </defs>

          <rect x="12" y="24" width="102" height="62" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="63" y="50" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Client</text>
          <text x="63" y="70" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">DNS Lookup</text>

          <line x1="114" y1="55" x2="162" y2="55" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrow1Id})`} />
          <text x="138" y="45" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">1. Auth</text>

          <rect x="166" y="20" width="144" height="70" rx="7" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="238" y="49" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Central Lobby</text>
          <text x="238" y="71" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Dynamic Spawn</text>

          <line x1="310" y1="55" x2="358" y2="55" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrow1Id})`} />
          <text x="334" y="45" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">3. Route</text>

          <rect x="362" y="20" width="146" height="70" rx="7" fill="var(--svg-card)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="435" y="49" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Game Server</text>
          <text x="435" y="71" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">2nd Verify</text>

          <rect x="166" y="128" width="342" height="62" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="337" y="153" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Redis In-Memory Store</text>
          <text x="337" y="175" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">2. SETEX 60s  |  4. GET &amp; DEL</text>

          <line x1="238" y1="90" x2="238" y2="124" stroke="var(--svg-emerald)" strokeWidth="1.6" markerEnd={`url(#${arrow1eId})`} />
          <line x1="435" y1="90" x2="435" y2="124" stroke="var(--svg-emerald)" strokeWidth="1.6" markerEnd={`url(#${arrow1eId})`} />
        </svg>
      );

    case 'ring-buffer-rapidjson':
      return (
        <svg viewBox="4 10 512 190" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="TCP 원형 버퍼 및 RapidJSON 벤치마크 시각화">
          {/* Left: Ring Buffer */}
          <text x="130" y="28" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">TCP Circular Buffer</text>
          <rect x="14" y="46" width="232" height="44" rx="6" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <rect x="20" y="52" width="40" height="32" rx="4" fill="var(--svg-surface)" />
          <rect x="64" y="52" width="66" height="32" rx="4" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.1" />
          <rect x="134" y="52" width="66" height="32" rx="4" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.1" />
          <rect x="204" y="52" width="36" height="32" rx="4" fill="var(--svg-surface)" />
          <text x="97" y="73" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">PKT #1</text>
          <text x="167" y="73" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">PKT #2</text>

          <text x="72" y="112" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">▲ ReadIdx</text>
          <text x="194" y="112" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">▲ WriteIdx</text>

          <rect x="14" y="130" width="232" height="58" rx="6" fill="var(--svg-surface)" stroke="var(--svg-border)" strokeWidth="1.2" />
          <text x="130" y="154" textAnchor="middle" fill="var(--svg-text)" fontSize="11.5" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Zero-Alloc Reuse</text>
          <text x="130" y="174" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Split / Merge Batch</text>

          {/* Divider */}
          <line x1="262" y1="18" x2="262" y2="192" stroke="var(--svg-border)" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* Right: RapidJSON Benchmark */}
          <text x="392" y="28" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">10K JSON Parse</text>

          <text x="280" y="64" fill="var(--svg-muted)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">nlohmann/json</text>
          <rect x="280" y="74" width="224" height="26" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)" strokeWidth="1" />
          <rect x="280" y="74" width="204" height="26" rx="5" fill="var(--svg-amber-soft)" stroke="var(--svg-amber)" strokeWidth="1.2" />
          <text x="382" y="92" textAnchor="middle" fill="var(--svg-amber)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Higher Overhead</text>

          <text x="280" y="130" fill="var(--svg-emerald)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">RapidJSON (Selected)</text>
          <rect x="280" y="140" width="224" height="26" rx="5" fill="var(--svg-surface)" stroke="var(--svg-border)" strokeWidth="1" />
          <rect x="280" y="140" width="76" height="26" rx="5" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.3" />
          <text x="412" y="158" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Tick-Safe Fast</text>
        </svg>
      );

    case 'authoritative-trade-acid':
      return (
        <svg viewBox="4 10 512 190" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="권위형 거래 서버 Deque 사전 시뮬레이션 및 Redis MULTI/EXEC 흐름도">
          <defs>
            <marker id={arrow3Id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-primary)" />
            </marker>
          </defs>

          <rect x="12" y="64" width="110" height="82" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="67" y="99" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Confirm A+B</text>
          <text x="67" y="121" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">IOCP Server</text>

          <line x1="122" y1="105" x2="158" y2="105" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrow3Id})`} />

          <rect x="162" y="44" width="154" height="122" rx="8" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="239" y="76" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Deque Pre-Sim</text>
          <text x="239" y="106" textAnchor="middle" fill="var(--svg-primary)" fontSize="11.5" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Simulate Swap</text>
          <text x="239" y="132" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Verify Slot Cap</text>

          <path d="M 316 82 L 362 56" stroke="var(--svg-emerald)" strokeWidth="1.8" />
          <text x="336" y="56" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">PASS</text>

          <path d="M 316 128 L 362 154" stroke="var(--svg-rose)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="336" y="160" textAnchor="middle" fill="var(--svg-rose)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">FAIL</text>

          <rect x="364" y="22" width="144" height="68" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="436" y="51" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">MULTI / EXEC</text>
          <text x="436" y="72" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">ACID Commit</text>

          <rect x="364" y="120" width="144" height="66" rx="7" fill="var(--svg-rose-soft)" stroke="var(--svg-rose)" strokeWidth="1.3" />
          <text x="436" y="149" textAnchor="middle" fill="var(--svg-rose)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Cancel Trade</text>
          <text x="436" y="170" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Zero DB Touch</text>
        </svg>
      );

    case 'async-gpu-job-burst':
      return (
        <svg viewBox="4 10 512 190" width="100%" preserveAspectRatio="xMidYMid meet" className="block h-auto w-full max-w-full sm:max-h-full" style={{ fontFamily: "Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace" }} role="img" aria-label="AsyncGPUReadback 및 Job System Burst 병렬 파이프라인 흐름도">
          <defs>
            <marker id={arrow4Id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-primary)" />
            </marker>
          </defs>

          <rect x="12" y="24" width="114" height="68" rx="7" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1.3" />
          <text x="69" y="53" textAnchor="middle" fill="var(--svg-text)" fontSize="12" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">GPU RT</text>
          <text x="69" y="74" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">AsyncRead</text>

          <rect x="12" y="120" width="114" height="64" rx="7" fill="var(--svg-surface)" stroke="var(--svg-border)" strokeWidth="1.2" />
          <text x="69" y="148" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Main Thread</text>
          <text x="69" y="168" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">No Stall</text>

          <line x1="126" y1="58" x2="162" y2="58" stroke="var(--svg-primary)" strokeWidth="1.6" markerEnd={`url(#${arrow4Id})`} />

          <rect x="166" y="20" width="184" height="168" rx="8" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" strokeWidth="1.4" />
          <text x="258" y="48" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Job + Burst</text>

          <rect x="180" y="64" width="156" height="30" rx="5" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1" />
          <text x="258" y="84" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">NativeArray</text>

          <rect x="180" y="102" width="156" height="30" rx="5" fill="var(--svg-card)" stroke="var(--svg-border)" strokeWidth="1" />
          <text x="258" y="122" textAnchor="middle" fill="var(--svg-primary)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Worker SIMD</text>

          <rect x="180" y="140" width="156" height="32" rx="5" fill="var(--svg-card)" stroke="var(--svg-emerald)" strokeWidth="1" />
          <text x="258" y="161" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Parallel Compare</text>

          <line x1="350" y1="104" x2="384" y2="104" stroke="var(--svg-emerald)" strokeWidth="1.6" markerEnd={`url(#${arrow4Id})`} />

          <rect x="388" y="46" width="120" height="116" rx="7" fill="var(--svg-emerald-soft)" stroke="var(--svg-emerald)" strokeWidth="1.4" />
          <text x="448" y="86" textAnchor="middle" fill="var(--svg-text)" fontSize="12.5" fontWeight="700" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Jaccard</text>
          <text x="448" y="112" textAnchor="middle" fill="var(--svg-emerald)" fontSize="11" fontWeight="600" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">Score Match</text>
          <text x="448" y="136" textAnchor="middle" fill="var(--svg-muted)" fontSize="11" fontFamily="Consolas, 'Pretendard Variable', 'JetBrains Mono', monospace">EdgeCollider</text>
        </svg>
      );
  }
}
