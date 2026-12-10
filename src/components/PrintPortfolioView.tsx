import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Github,
  GraduationCap,
  Layers,
  Mail,
  Server,
  Terminal,
  TerminalSquare,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  CORE_PROJECTS,
  DEEP_DIVES,
  ENGINEERING_NOTES,
  PROFILE,
  TECH_STACKS,
} from '../data/portfolioData';
import type {
  ArchitectureDetailEntry,
  ArchitectureGroup,
  ProjectItem,
  TroubleshootingItem,
} from '../types/portfolio';
import {
  normalizeArchitectureEntry,
  resolveInlineImages,
  resolvePublicAssetUrl,
  type ResolvedInlineImage,
} from '../utils/assetUrl';
import { DeepDiveDiagrams } from './DeepDiveDiagrams';
import { ProjectPreviewSvg } from './ProjectPreviewSvg';

interface PrintProjectDetailBlockProps {
  project: ProjectItem;
  indexLabel: string;
  tier: 'core' | 'additional';
  pageBreakBefore?: boolean;
  failedUrls: Record<string, boolean>;
  onImageError: (url: string) => void;
}

function PrintTechRationaleSection({
  items,
  tier,
  headingCls,
  headingTag: HeadingTag,
}: {
  items: { name: string; reason: string }[];
  tier: 'core' | 'additional';
  headingCls: string;
  headingTag: 'h4' | 'h5';
}) {
  if (items.length === 0) return null;

  const isAdditional = tier === 'additional';
  const useTwoColGrid = isAdditional && items.length >= 2;
  const headingTextClass = isAdditional
    ? `font-mono text-[10px] font-bold uppercase tracking-wide ${headingCls}`
    : `font-mono text-[11px] font-bold uppercase tracking-wide ${headingCls}`;

  const renderCard = (tech: { name: string; reason: string }, extraClass = '') => (
    <div
      key={tech.name}
      className={`min-w-0 rounded-md border border-slate-200 bg-slate-50 ${
        isAdditional ? 'px-2.5 py-1.5' : 'px-3 py-2'
      } ${extraClass}`.trim()}
    >
      <p
        className={`font-mono font-bold break-words ${headingCls} ${
          isAdditional ? 'text-[10px]' : 'text-[11px]'
        }`}
      >
        {tech.name}
      </p>
      <p
        className={`mt-0.5 break-words text-slate-800 ${
          isAdditional ? 'text-[10px] leading-[1.4]' : 'text-[11px] leading-relaxed'
        }`}
      >
        {tech.reason}
      </p>
    </div>
  );

  if (useTwoColGrid) {
    return (
      <div className="print-avoid-break">
        <HeadingTag className={headingTextClass}>2. 기술 선택 근거</HeadingTag>
        <div className="mt-1 grid grid-cols-2 gap-1.5">
          {items.map((tech) => renderCard(tech))}
        </div>
      </div>
    );
  }

  const [first, ...rest] = items;

  return (
    <div className={isAdditional ? 'space-y-1.5' : 'space-y-2'}>
      <div className="print-avoid-break">
        <HeadingTag className={headingTextClass}>2. 기술 선택 근거</HeadingTag>
        <div className={isAdditional ? 'mt-1' : 'mt-1.5'}>{renderCard(first)}</div>
      </div>
      {rest.map((tech) => renderCard(tech, 'print-avoid-break'))}
    </div>
  );
}

function PrintTroubleshootingSection({
  items,
  tier,
  iconCls,
  headingTag: HeadingTag,
}: {
  items: TroubleshootingItem[];
  tier: 'core' | 'additional';
  iconCls: string;
  headingTag: 'h4' | 'h5';
}) {
  if (items.length === 0) return null;

  const isAdditional = tier === 'additional';
  const headingTextClass = isAdditional
    ? 'font-mono text-[10px] font-bold uppercase tracking-wide text-emerald-700'
    : 'font-mono text-[11px] font-bold uppercase tracking-wide text-emerald-700';

  const renderCard = (ts: TroubleshootingItem, extraClass = '') => (
    <div
      key={ts.title}
      className={`min-w-0 rounded-md border border-slate-300 bg-slate-50 ${
        isAdditional ? 'p-2 text-[10px] leading-[1.4]' : 'p-2.5 text-[11px] leading-relaxed'
      } ${extraClass}`.trim()}
    >
      <p className="flex items-center gap-1.5 font-bold break-words text-slate-900">
        <Wrench className={`shrink-0 ${isAdditional ? 'h-3 w-3' : 'h-3.5 w-3.5'} ${iconCls}`} />
        <span>{ts.title}</span>
      </p>
      <dl className={isAdditional ? 'mt-1 space-y-0.5' : 'mt-1.5 space-y-1'}>
        <div
          className={`grid ${
            isAdditional ? 'grid-cols-[52px_1fr] gap-1.5' : 'grid-cols-[62px_1fr] gap-2'
          }`}
        >
          <dt
            className={`font-mono font-bold text-rose-700 ${
              isAdditional ? 'text-[9.5px]' : 'text-[10.5px]'
            }`}
          >
            문제
          </dt>
          <dd className="min-w-0 break-words text-slate-800">{ts.problem}</dd>
        </div>
        <div
          className={`grid ${
            isAdditional ? 'grid-cols-[52px_1fr] gap-1.5' : 'grid-cols-[62px_1fr] gap-2'
          }`}
        >
          <dt
            className={`font-mono font-bold text-amber-700 ${
              isAdditional ? 'text-[9.5px]' : 'text-[10.5px]'
            }`}
          >
            원인 분석
          </dt>
          <dd className="min-w-0 break-words text-slate-800">{ts.cause}</dd>
        </div>
        <div
          className={`grid ${
            isAdditional ? 'grid-cols-[52px_1fr] gap-1.5' : 'grid-cols-[62px_1fr] gap-2'
          }`}
        >
          <dt
            className={`font-mono font-bold text-blue-700 ${
              isAdditional ? 'text-[9.5px]' : 'text-[10.5px]'
            }`}
          >
            해결
          </dt>
          <dd className="min-w-0 break-words text-slate-800">{ts.solution}</dd>
        </div>
        <div
          className={`grid ${
            isAdditional ? 'grid-cols-[52px_1fr] gap-1.5' : 'grid-cols-[62px_1fr] gap-2'
          }`}
        >
          <dt
            className={`font-mono font-bold text-emerald-700 ${
              isAdditional ? 'text-[9.5px]' : 'text-[10.5px]'
            }`}
          >
            결과
          </dt>
          <dd className="min-w-0 font-semibold break-words text-slate-900">{ts.result}</dd>
        </div>
      </dl>
    </div>
  );

  const [first, ...rest] = items;

  return (
    <div className={isAdditional ? 'space-y-1.5' : 'space-y-2'}>
      <div className="print-avoid-break">
        <HeadingTag className={headingTextClass}>
          4. 트러블슈팅 (문제 → 원인 분석 → 해결 → 결과)
        </HeadingTag>
        <div className={isAdditional ? 'mt-1' : 'mt-1.5'}>{renderCard(first)}</div>
      </div>
      {rest.map((ts) => renderCard(ts, 'print-avoid-break'))}
    </div>
  );
}

function buildPrintImageRows(resolved: ResolvedInlineImage[]): {
  colsClass: string;
  imgHeightClass: (isAdditional: boolean) => string;
  singleWrapperClass: (isAdditional: boolean) => string;
  rows: ResolvedInlineImage[][];
} {
  if (resolved.length === 1) {
    return {
      colsClass: '',
      imgHeightClass: (isAdditional) => (isAdditional ? 'max-h-24' : 'max-h-28'),
      singleWrapperClass: (isAdditional) =>
        isAdditional ? 'mt-1.5 max-w-[300px]' : 'mt-1.5 max-w-[340px]',
      rows: [resolved],
    };
  }

  if (resolved.length === 2) {
    return {
      colsClass: 'grid grid-cols-2 gap-2',
      imgHeightClass: (isAdditional) => (isAdditional ? 'max-h-20' : 'max-h-24'),
      singleWrapperClass: () => '',
      rows: [resolved],
    };
  }

  const rows: ResolvedInlineImage[][] = [];
  for (let i = 0; i < resolved.length; i += 3) {
    rows.push(resolved.slice(i, i + 3));
  }

  return {
    colsClass: 'grid grid-cols-3 gap-1.5',
    imgHeightClass: (isAdditional) =>
      resolved.length >= 4 ? 'max-h-20' : isAdditional ? 'max-h-20' : 'max-h-24',
    singleWrapperClass: () => '',
    rows,
  };
}

function PrintInlineImageRow({
  row,
  rowIndex,
  totalCount,
  colsClass,
  imgHeightClass,
  singleWrapperClass,
  projectTitle,
  isAdditional,
  onImageError,
}: {
  row: ResolvedInlineImage[];
  rowIndex: number;
  totalCount: number;
  colsClass: string;
  imgHeightClass: (isAdditional: boolean) => string;
  singleWrapperClass: (isAdditional: boolean) => string;
  projectTitle: string;
  isAdditional: boolean;
  onImageError: (url: string) => void;
}) {
  const heightCls = imgHeightClass(isAdditional);

  const renderFigure = (shot: ResolvedInlineImage, idx: number) => (
    <figure
      key={shot.url}
      className="print-avoid-break break-inside-avoid min-w-0 rounded-md border border-slate-300 bg-slate-50 p-1.5"
    >
      <div className="flex items-center justify-center overflow-hidden rounded border border-slate-200 bg-white p-1">
        <img
          src={shot.url}
          alt={shot.caption || `${projectTitle} 구현 이미지 ${idx + 1}`}
          loading="eager"
          onError={() => onImageError(shot.url)}
          className={`w-auto max-w-full object-contain ${heightCls}`}
        />
      </div>
      {shot.caption && (
        <figcaption className="mt-1 text-[9px] font-medium leading-snug break-words text-slate-700">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );

  if (totalCount === 1) {
    return (
      <div className={`print-avoid-break ${singleWrapperClass(isAdditional)}`}>
        {renderFigure(row[0], 0)}
      </div>
    );
  }

  return (
    <div className={`print-avoid-break mt-1.5 ${colsClass}`}>
      {row.map((shot, idx) => renderFigure(shot, rowIndex * 3 + idx))}
    </div>
  );
}

function PrintArchitectureGroupsSection({
  groups,
  projectTitle,
  bannerCls,
  badgeCls,
  dotCls,
  isAdditional,
  failedUrls,
  onImageError,
}: {
  groups: ArchitectureGroup[];
  projectTitle: string;
  bannerCls: string;
  badgeCls: string;
  dotCls: string;
  isAdditional: boolean;
  failedUrls: Record<string, boolean>;
  onImageError: (url: string) => void;
}) {
  if (groups.length === 0) return null;

  const renderItem = (item: ArchitectureGroup['items'][number], avoidFirstBreak: boolean) => {
    const resolvedImages = resolveInlineImages(item.images).filter(
      (shot) => !failedUrls[shot.url]
    );
    const { colsClass, imgHeightClass, singleWrapperClass, rows } =
      buildPrintImageRows(resolvedImages);
    const [firstRow, ...restRows] = rows;

    return (
      <div
        key={item.title}
        className={`min-w-0 rounded border border-slate-200 bg-slate-50/70 ${
          isAdditional ? 'px-2 py-1' : 'px-3 py-2'
        }`}
      >
        <div className={avoidFirstBreak ? 'print-avoid-break' : undefined}>
          <div className="flex items-start gap-1.5">
            <span
              className={`shrink-0 rounded-full ${dotCls} ${
                isAdditional ? 'mt-1.5 h-1 w-1' : 'mt-1.5 h-1.5 w-1.5'
              }`}
            />
            <div className="min-w-0 flex-1">
              <p
                className={`font-bold break-words text-slate-900 ${
                  isAdditional ? 'text-[9.8px] leading-[1.36]' : 'text-[11px]'
                }`}
              >
                {item.title}
              </p>
              {item.description && (
                <p
                  className={`mt-0.5 break-words text-slate-800 ${
                    isAdditional ? 'text-[9.8px] leading-[1.36]' : 'text-[11px] leading-relaxed'
                  }`}
                >
                  {item.description}
                </p>
              )}
              {item.subItems && item.subItems.length > 0 && (
                <ul
                  className={`border-l-2 border-slate-300 ${
                    isAdditional ? 'mt-0.5 space-y-0.5 pl-2' : 'mt-1 space-y-1 pl-2.5'
                  }`}
                >
                  {item.subItems.map((sub) => (
                    <li
                      key={sub}
                      className={`break-words text-slate-800 ${
                        isAdditional ? 'text-[9.8px] leading-[1.36]' : 'text-[11px] leading-relaxed'
                      }`}
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
              )}
              {firstRow && (
                <PrintInlineImageRow
                  row={firstRow}
                  rowIndex={0}
                  totalCount={resolvedImages.length}
                  colsClass={colsClass}
                  imgHeightClass={imgHeightClass}
                  singleWrapperClass={singleWrapperClass}
                  projectTitle={projectTitle}
                  isAdditional={isAdditional}
                  onImageError={onImageError}
                />
              )}
            </div>
          </div>
        </div>

        {restRows.length > 0 && (
          <div className="pl-3">
            {restRows.map((row, rIdx) => (
              <PrintInlineImageRow
                key={`group-row-${item.title}-${rIdx}`}
                row={row}
                rowIndex={rIdx + 1}
                totalCount={resolvedImages.length}
                colsClass={colsClass}
                imgHeightClass={imgHeightClass}
                singleWrapperClass={singleWrapperClass}
                projectTitle={projectTitle}
                isAdditional={isAdditional}
                onImageError={onImageError}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={isAdditional ? 'space-y-1.5' : 'space-y-2'}>
      {groups.map((group, gIdx) => {
        const [firstItem, ...restItems] = group.items;
        const isFirstGroup = gIdx === 0;

        return (
          <div
            key={group.groupTitle ?? `print-group-${gIdx}`}
            className={isAdditional ? 'space-y-1' : 'space-y-1.5'}
          >
            <div className="print-avoid-break space-y-1">
              {isFirstGroup && (
                <h5
                  className={`font-mono font-bold uppercase tracking-wide text-slate-900 ${
                    isAdditional ? 'text-[10px]' : 'text-[11px]'
                  }`}
                >
                  3. 핵심 아키텍처 및 구현 디테일
                </h5>
              )}
              {group.groupTitle && (
                <p
                  className={`rounded border font-mono font-bold ${bannerCls} ${badgeCls} ${
                    isAdditional ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[10.5px]'
                  }`}
                >
                  {group.groupTitle}
                </p>
              )}
              {firstItem && renderItem(firstItem, false)}
            </div>
            {restItems.map((item) => renderItem(item, true))}
          </div>
        );
      })}
    </div>
  );
}

function PrintArchitectureSection({
  entries,
  projectTitle,
  isAdditional,
  failedUrls,
  onImageError,
}: {
  entries: ArchitectureDetailEntry[];
  projectTitle: string;
  isAdditional: boolean;
  failedUrls: Record<string, boolean>;
  onImageError: (url: string) => void;
}) {
  if (entries.length === 0) return null;

  const prepareEntry = (entry: ArchitectureDetailEntry) => {
    const { text, images } = normalizeArchitectureEntry(entry);
    const resolvedImages = resolveInlineImages(images).filter(
      (shot) => !failedUrls[shot.url]
    );
    const imageLayout = buildPrintImageRows(resolvedImages);
    return { text, resolvedImages, imageLayout };
  };

  const renderEntryRows = (
    text: string,
    resolvedImages: ResolvedInlineImage[],
    imageLayout: ReturnType<typeof buildPrintImageRows>,
    wrapTextAndFirstRow: boolean
  ) => {
    const [firstRow, ...restRows] = imageLayout.rows;

    const bulletAndFirstRow = (
      <div className="flex items-start gap-1.5">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
        <div className="min-w-0 flex-1">
          <p
            className={`break-words text-slate-800 ${
              isAdditional ? 'text-[10px] leading-[1.4]' : 'text-[11px] leading-relaxed'
            }`}
          >
            {text}
          </p>
          {firstRow && (
            <PrintInlineImageRow
              row={firstRow}
              rowIndex={0}
              totalCount={resolvedImages.length}
              colsClass={imageLayout.colsClass}
              imgHeightClass={imageLayout.imgHeightClass}
              singleWrapperClass={imageLayout.singleWrapperClass}
              projectTitle={projectTitle}
              isAdditional={isAdditional}
              onImageError={onImageError}
            />
          )}
        </div>
      </div>
    );

    return (
      <li key={text} className="min-w-0">
        {wrapTextAndFirstRow ? (
          <div className="print-avoid-break">{bulletAndFirstRow}</div>
        ) : (
          bulletAndFirstRow
        )}
        {restRows.length > 0 && (
          <div className="pl-3">
            {restRows.map((row, rIdx) => (
              <PrintInlineImageRow
                key={`arch-row-${text}-${rIdx}`}
                row={row}
                rowIndex={rIdx + 1}
                totalCount={resolvedImages.length}
                colsClass={imageLayout.colsClass}
                imgHeightClass={imageLayout.imgHeightClass}
                singleWrapperClass={imageLayout.singleWrapperClass}
                projectTitle={projectTitle}
                isAdditional={isAdditional}
                onImageError={onImageError}
              />
            ))}
          </div>
        )}
      </li>
    );
  };

  const [firstEntry, ...restEntries] = entries;
  const firstPrepared = prepareEntry(firstEntry);
  const [firstEntryRow, ...firstEntryRestRows] = firstPrepared.imageLayout.rows;

  return (
    <div className={isAdditional ? 'space-y-1' : 'space-y-1.5'}>
      <div className="print-avoid-break">
        <h4
          className={`font-mono font-bold uppercase tracking-wide text-slate-900 ${
            isAdditional ? 'text-[10px]' : 'text-[11px]'
          }`}
        >
          3. 핵심 아키텍처 및 구현 디테일
        </h4>
        <ul className="mt-1">
          <li className="min-w-0">
            <div className="flex items-start gap-1.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
              <div className="min-w-0 flex-1">
                <p
                  className={`break-words text-slate-800 ${
                    isAdditional ? 'text-[10px] leading-[1.4]' : 'text-[11px] leading-relaxed'
                  }`}
                >
                  {firstPrepared.text}
                </p>
                {firstEntryRow && (
                  <PrintInlineImageRow
                    row={firstEntryRow}
                    rowIndex={0}
                    totalCount={firstPrepared.resolvedImages.length}
                    colsClass={firstPrepared.imageLayout.colsClass}
                    imgHeightClass={firstPrepared.imageLayout.imgHeightClass}
                    singleWrapperClass={firstPrepared.imageLayout.singleWrapperClass}
                    projectTitle={projectTitle}
                    isAdditional={isAdditional}
                    onImageError={onImageError}
                  />
                )}
              </div>
            </div>
          </li>
        </ul>
      </div>

      {firstEntryRestRows.length > 0 && (
        <div className="pl-3">
          {firstEntryRestRows.map((row, rIdx) => (
            <PrintInlineImageRow
              key={`first-arch-row-${rIdx}`}
              row={row}
              rowIndex={rIdx + 1}
              totalCount={firstPrepared.resolvedImages.length}
              colsClass={firstPrepared.imageLayout.colsClass}
              imgHeightClass={firstPrepared.imageLayout.imgHeightClass}
              singleWrapperClass={firstPrepared.imageLayout.singleWrapperClass}
              projectTitle={projectTitle}
              isAdditional={isAdditional}
              onImageError={onImageError}
            />
          ))}
        </div>
      )}

      {restEntries.length > 0 && (
        <ul className={isAdditional ? 'space-y-1' : 'space-y-1.5'}>
          {restEntries.map((entry) => {
            const prepared = prepareEntry(entry);
            return renderEntryRows(
              prepared.text,
              prepared.resolvedImages,
              prepared.imageLayout,
              true
            );
          })}
        </ul>
      )}
    </div>
  );
}

function PrintProjectDetailBlock({
  project,
  indexLabel,
  tier,
  pageBreakBefore = false,
  failedUrls,
  onImageError,
}: PrintProjectDetailBlockProps) {
  const isAdditional = tier === 'additional';
  const resolvedThumbnail = resolvePublicAssetUrl(project.thumbnail);
  const thumbnailUrl = resolvedThumbnail && !failedUrls[resolvedThumbnail] ? resolvedThumbnail : '';

  const matchingLogs = DEEP_DIVES.filter(
    (dd) => dd.projectRef === project.title && dd.logSnippet && dd.logSnippet.length > 0
  ).flatMap((dd) => dd.logSnippet ?? []);

  const githubUrl = project.githubUrl.trim();
  const youtubeUrl = project.youtubeUrl.trim();
  const notionUrl = project.notionUrl.trim();
  const hasLinks = Boolean(
    githubUrl ||
      (project.extraGithubUrls && project.extraGithubUrls.length > 0) ||
      youtubeUrl ||
      notionUrl
  );

  const showVisualColumn = !isAdditional || Boolean(thumbnailUrl);
  const articleBorderCls = project.isRepresentative
    ? 'border-2 border-blue-300'
    : 'border border-slate-300';

  return (
    <article
      className={`rounded-xl bg-white ${articleBorderCls} ${
        isAdditional ? 'p-2.5' : 'p-4'
      } ${pageBreakBefore ? 'print-page-break' : ''}`.trim()}
    >
      {/* 상단 요약 및 시각 자료 (페이지 경계 잘림 방지) */}
      <div className="print-avoid-break">
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 ${
            isAdditional ? 'pb-1.5' : 'pb-2'
          }`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono font-bold text-slate-800 ${
                isAdditional ? 'text-[10px]' : 'text-[10.5px]'
              }`}
            >
              {indexLabel}
            </span>
            {project.isRepresentative && (
              <span className="inline-flex items-center gap-1 rounded border border-blue-300 bg-blue-50 px-2 py-0.5 font-mono text-[10.5px] font-bold text-blue-700">
                <Server className="h-3 w-3" />
                대표작
              </span>
            )}
            <span
              className={`rounded border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono font-medium text-slate-700 ${
                isAdditional ? 'text-[10px]' : 'text-[10.5px]'
              }`}
            >
              {project.categoryLabel}
            </span>
            {project.awardLabel && (
              <span
                className={`inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono font-bold text-emerald-700 ${
                  isAdditional ? 'text-[10px]' : 'text-[10.5px]'
                }`}
              >
                <Award className="h-3 w-3 shrink-0" />
                <span>{project.awardLabel}</span>
              </span>
            )}
          </div>
          <span
            className={`font-mono text-slate-700 ${
              isAdditional ? 'text-[10px]' : 'text-[10.5px]'
            }`}
          >
            {project.period} · {project.status}
          </span>
        </div>

        <div
          className={`${isAdditional ? 'mt-2' : 'mt-2.5'} ${
            showVisualColumn ? 'grid grid-cols-[1.25fr_1fr] items-start gap-4' : ''
          }`}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className={`font-bold tracking-tight text-slate-900 ${
                  isAdditional ? 'text-[13.5px]' : 'text-base'
                }`}
              >
                {project.title}
              </h3>
              {isAdditional && (
                <p className="font-mono text-[10px] font-semibold text-blue-700">
                  {project.role}
                </p>
              )}
            </div>
            <p
              className={`mt-0.5 font-medium text-slate-700 ${
                isAdditional ? 'text-[11px]' : 'text-xs'
              }`}
            >
              {project.subtitle}
            </p>
            {!isAdditional && (
              <p className="mt-1 font-mono text-[10.5px] font-semibold text-blue-700">
                {project.role}
              </p>
            )}

            <div className={`flex flex-wrap gap-1 ${isAdditional ? 'mt-1.5' : 'mt-2'}`}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono font-medium text-slate-800 ${
                    isAdditional ? 'text-[9.5px]' : 'text-[10px]'
                  }`}
                >
                  {tag}
                </span>
              ))}
              {isAdditional &&
                project.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-700"
                  >
                    <span className="h-1 w-1 rounded-full bg-emerald-600" />
                    {metric}
                  </span>
                ))}
            </div>

            <p
              className={`break-words text-slate-800 ${
                isAdditional
                  ? 'mt-1.5 text-[10.5px] leading-[1.42]'
                  : 'mt-2 text-[11.5px] leading-relaxed'
              }`}
            >
              {project.summary}
            </p>

            {project.keyBullets && project.keyBullets.length > 0 && (
              <ul className="mt-2 space-y-1">
                {project.keyBullets.map((bullet) => (
                  <li
                    key={bullet.keyword}
                    className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-700"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-700" />
                    <span>
                      <strong className="font-semibold text-slate-900">
                        {bullet.keyword}:
                      </strong>{' '}
                      {bullet.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {showVisualColumn && (
            <div className="min-w-0 space-y-2">
              {!thumbnailUrl ? (
                <div
                  className={`eng-grid-bg flex w-full items-center justify-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50 p-2 ${
                    project.isRepresentative ? 'h-36' : 'h-32'
                  }`}
                >
                  <ProjectPreviewSvg variant={project.previewVariant} />
                </div>
              ) : (
                <div className="aspect-video overflow-hidden rounded-lg border border-slate-300 bg-slate-50">
                  <img
                    src={thumbnailUrl}
                    alt={`${project.title} 대표 썸네일`}
                    loading="eager"
                    onError={() => onImageError(thumbnailUrl)}
                    className={`h-full w-full object-cover ${isAdditional ? 'max-h-24' : 'max-h-32'}`}
                  />
                </div>
              )}

              {!isAdditional && (
                <div className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-2">
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-emerald-700"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {matchingLogs.length > 0 && (
                <div className="rounded-md border border-slate-300 bg-slate-100 p-2 font-mono text-[10px] leading-snug text-slate-900">
                  <div className="mb-1 flex items-center gap-1 font-bold uppercase text-emerald-700">
                    <TerminalSquare className="h-3 w-3" />
                    Runtime Verification Log
                  </div>
                  {matchingLogs.map((line) => (
                    <div key={line} className="whitespace-pre-wrap break-words">
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {project.detailParts && project.detailParts.length > 0 ? (
        <div
          className={`border-t border-slate-200 ${
            isAdditional ? 'mt-2 space-y-2 pt-1.5' : 'mt-3.5 space-y-4 pt-3'
          }`}
        >
          {project.detailParts.map((part) => {
            const isEmerald = part.accent === 'emerald';
            const bannerCls = isEmerald
              ? 'border-emerald-200 border-l-emerald-700 bg-emerald-50'
              : 'border-blue-200 border-l-blue-700 bg-blue-50';
            const badgeCls = isEmerald ? 'text-emerald-700' : 'text-blue-700';
            const dotCls = isEmerald ? 'bg-emerald-700' : 'bg-blue-700';

            return (
              <div key={part.id} className={isAdditional ? 'space-y-2' : 'space-y-2.5'}>
                {/* Part Header Banner + 1. 개요 및 역할 묶음 (제목만 하단에 남는 현상 방지) */}
                <div className="print-avoid-break space-y-1.5">
                  <div
                    className={`rounded-lg border border-l-4 ${bannerCls} ${
                      isAdditional ? 'px-2.5 py-1.5' : 'px-3.5 py-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4
                        className={`font-bold text-slate-900 ${
                          isAdditional ? 'text-xs' : 'text-sm'
                        }`}
                      >
                        {part.title}
                      </h4>
                      <span
                        className={`font-mono font-bold tracking-wide ${badgeCls} ${
                          isAdditional ? 'text-[9.5px]' : 'text-[10px]'
                        }`}
                      >
                        {part.badge}
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 font-medium leading-snug text-slate-700 ${
                        isAdditional ? 'text-[10px]' : 'text-[11px]'
                      }`}
                    >
                      역할: {part.role}
                    </p>
                  </div>

                  <div>
                    <h5
                      className={`font-mono font-bold uppercase tracking-wide text-slate-900 ${
                        isAdditional ? 'text-[10px]' : 'text-[11px]'
                      }`}
                    >
                      1. 개요 및 역할
                    </h5>
                    <div
                      className={`mt-0.5 space-y-1 text-slate-800 ${
                        isAdditional ? 'text-[10.5px] leading-[1.4]' : 'text-[11.5px] leading-relaxed'
                      }`}
                    >
                      {part.overview.map((paragraph) => (
                        <p key={paragraph} className="break-words">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. 기술 선택 근거 */}
                <PrintTechRationaleSection
                  items={part.techRationale}
                  tier={tier}
                  headingCls={badgeCls}
                  headingTag="h5"
                />

                {/* 3. 핵심 아키텍처 및 구현 디테일 */}
                <PrintArchitectureGroupsSection
                  groups={part.architectureGroups}
                  projectTitle={project.title}
                  bannerCls={bannerCls}
                  badgeCls={badgeCls}
                  dotCls={dotCls}
                  isAdditional={isAdditional}
                  failedUrls={failedUrls}
                  onImageError={onImageError}
                />

                {/* 4. 트러블슈팅 */}
                <PrintTroubleshootingSection
                  items={part.troubleshooting}
                  tier={tier}
                  iconCls={badgeCls}
                  headingTag="h5"
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className={`border-t border-slate-200 ${
            isAdditional ? 'mt-1.5 space-y-1.5 pt-1.5' : 'mt-3 space-y-2.5 pt-2.5'
          }`}
        >
          {/* 1. 개요 및 역할 */}
          <div className="print-avoid-break">
            <h4
              className={`font-mono font-bold uppercase tracking-wide text-slate-900 ${
                isAdditional ? 'text-[10px]' : 'text-[11px]'
              }`}
            >
              1. 개요 및 역할
            </h4>
            <div
              className={`mt-1 space-y-1 text-slate-800 ${
                isAdditional ? 'text-[10.5px] leading-[1.4]' : 'text-[11.5px] leading-relaxed'
              }`}
            >
              {project.details.overview.map((paragraph) => (
                <p key={paragraph} className="break-words">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* 2. 기술 선택 근거 */}
          <PrintTechRationaleSection
            items={project.details.techRationale}
            tier={tier}
            headingCls="text-blue-700"
            headingTag="h4"
          />

          {/* 3. 핵심 아키텍처 및 구현 디테일 */}
          <PrintArchitectureSection
            entries={project.details.architecture}
            projectTitle={project.title}
            isAdditional={isAdditional}
            failedUrls={failedUrls}
            onImageError={onImageError}
          />

          {/* 4. 트러블슈팅 */}
          <PrintTroubleshootingSection
            items={project.details.troubleshooting}
            tier={tier}
            iconCls="text-blue-700"
            headingTag="h4"
          />
        </div>
      )}

      {/* 관련 저장소 및 시연 링크 */}
      {hasLinks && (
        <div
          className={`print-avoid-break flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-200 font-mono text-slate-700 ${
            isAdditional ? 'mt-2 pt-1.5 text-[9.5px]' : 'mt-2.5 pt-2 text-[10.5px]'
          }`}
        >
          {githubUrl && (
            <span>
              <strong>{project.extraGithubUrls?.length ? 'GitHub (Client):' : 'GitHub:'}</strong>{' '}
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap tracking-normal text-blue-700"
              >
                {githubUrl}
              </a>
            </span>
          )}
          {project.extraGithubUrls?.map((repo) => {
            const cleanUrl = repo.url.trim();
            return (
              <span key={cleanUrl}>
                <strong>GitHub ({repo.label}):</strong>{' '}
                <a
                  href={cleanUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap tracking-normal text-blue-700"
                >
                  {cleanUrl}
                </a>
              </span>
            );
          })}
          {youtubeUrl && (
            <span>
              <strong>YouTube:</strong>{' '}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap tracking-normal text-blue-700"
              >
                {youtubeUrl}
              </a>
            </span>
          )}
          {notionUrl && (
            <span>
              <strong>Notion:</strong>{' '}
              <a
                href={notionUrl}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap tracking-normal text-blue-700"
              >
                {notionUrl}
              </a>
            </span>
          )}
        </div>
      )}
    </article>
  );
}

/**
 * window.print() / PDF 저장 시 화면용 레이아웃 대신 렌더링되는 A4 전체 포트폴리오 문서 뷰입니다.
 * 모달 내부 상세 아키텍처, 트러블슈팅, 검증 로그, 이미지, Deep Dive 다이어그램을 빠짐없이 펼칩니다.
 */
export function PrintPortfolioView() {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const cleanGithubUrl = PROFILE.githubUrl.trim();
  const cleanNotionUrl = PROFILE.notionUrl.trim();

  const handleImageError = (url: string) => {
    setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  return (
    <div className="print-portfolio-root hidden print:block bg-white text-slate-900">
      {/* 1. 문서 헤더 & 프로필 요약 */}
      <header className="print-avoid-break rounded-xl border border-slate-300 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-3.5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                {PROFILE.statusBadge}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700">
                <Terminal className="h-3.5 w-3.5" />
                {PROFILE.role}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {PROFILE.name}
              </h1>
              <span className="font-mono text-sm font-semibold text-blue-700">
                @{PROFILE.handle}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-slate-800">{PROFILE.positioning}</p>
          </div>

          <div className="space-y-1 font-mono text-[11px] text-slate-800">
            <p className="flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-slate-600" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="whitespace-nowrap tracking-normal text-slate-900"
              >
                {PROFILE.email}
              </a>
            </p>
            <p className="flex items-center gap-1.5">
              <Github className="h-3.5 w-3.5 text-slate-600" />
              <a
                href={cleanGithubUrl}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap tracking-normal text-blue-700"
              >
                {cleanGithubUrl}
              </a>
            </p>
            {cleanNotionUrl && (
              <p>
                Notion:{' '}
                <a
                  href={cleanNotionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap tracking-normal text-blue-700"
                >
                  {cleanNotionUrl}
                </a>
              </p>
            )}
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-emerald-700">
              <Award className="h-3.5 w-3.5" />
              Awards
            </p>
            <ul className="mt-1.5 space-y-1.5 text-[11.5px] leading-snug text-slate-900">
              {PROFILE.awards.map((award) => (
                <li key={`${award.title}-${award.date}`}>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-bold text-emerald-700">
                    <span>{award.prize}</span>
                    <span>{award.date}</span>
                  </div>
                  <p className="font-semibold text-slate-900">{award.title}</p>
                  {award.project && (
                    <p className="font-mono text-[10.5px] text-slate-700">
                      프로젝트: {award.project}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-slate-700">
              <GraduationCap className="h-3.5 w-3.5" />
              Education &amp; Profile
            </p>
            <ul className="mt-1.5 space-y-1 text-[11.5px] leading-relaxed text-slate-800">
              {PROFILE.education.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* 2. Overview & Core Technology Stack */}
      <section className="mt-5">
        <div className="print-keep-with-next border-b-2 border-slate-300 pb-1.5">
          <h2 className="text-base font-bold text-slate-900">
            Overview · Engineering Philosophy &amp; Core Tech Stack
          </h2>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {ENGINEERING_NOTES.map((note, idx) => (
            <article
              key={note.id}
              className="print-avoid-break rounded-lg border border-slate-300 bg-white p-3.5"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-blue-700">
                {idx === 0 ? (
                  <Compass className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                )}
                <span className={idx === 1 ? 'text-emerald-700' : undefined}>{note.label}</span>
              </div>
              <h3 className="mt-1 text-sm font-bold text-slate-900">{note.title}</h3>
              <p className="mt-1 text-[11.5px] font-medium leading-relaxed text-slate-800">
                {note.lead}
              </p>
              <ul className="mt-2 space-y-1 border-t border-slate-200 pt-2">
                {note.bullets.map((bullet) => (
                  <li
                    key={bullet.keyword}
                    className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-700"
                  >
                    <span
                      className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                        idx === 0 ? 'bg-blue-700' : 'bg-emerald-700'
                      }`}
                    />
                    <span>
                      <strong className="font-semibold text-slate-900">
                        {bullet.keyword}:
                      </strong>{' '}
                      {bullet.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-3 overflow-hidden rounded-lg border border-slate-300 bg-white">
          <div className="print-keep-with-next flex items-center justify-between border-b border-slate-300 bg-slate-100 px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <Layers className="h-3.5 w-3.5 text-blue-700" />
              Core Technology Stack
            </span>
            <span className="font-mono text-[10px] text-slate-600">
              Domain · Stack · Production Evidence
            </span>
          </div>
          <div className="divide-y divide-slate-200">
            {TECH_STACKS.map((group) => (
              <div
                key={group.category}
                className="print-avoid-break grid grid-cols-[180px_1fr] gap-3 px-3.5 py-2.5"
              >
                <div>
                  <span className="inline-block rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
                    {group.badge}
                  </span>
                  <p className="mt-1 text-xs font-bold text-slate-900">{group.category}</p>
                </div>
                <div className="space-y-1.5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-[190px_1fr] items-baseline gap-2.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-blue-700">
                        {item.name}
                      </span>
                      <p className="text-[11px] leading-snug text-slate-800">{item.evidence}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Server & Network Projects (프로젝트별 독립 페이지 배치) */}
      <section className="print-page-break">
        <div className="print-keep-with-next border-b-2 border-slate-300 pb-1.5">
          <h2 className="text-lg font-bold text-slate-900">
            1. Core Server &amp; Network Projects (Detailed Dossier)
          </h2>
          <p className="text-xs text-slate-700">
            대표 C++ 분산 서버·권위형 거래·저지연 프로토콜·병렬 최적화 프로젝트 상세 아키텍처 및 트러블슈팅
          </p>
        </div>

        <div className="mt-3 space-y-4">
          {CORE_PROJECTS.map((project, idx) => (
            <PrintProjectDetailBlock
              key={project.id}
              project={project}
              indexLabel={`CORE 0${idx + 1}`}
              tier="core"
              pageBreakBefore={idx > 0}
              failedUrls={failedUrls}
              onImageError={handleImageError}
            />
          ))}
        </div>
      </section>

      {/* 4. Architecture Deep Dive (페이지당 2개 카드 + 풀폭 대형 다이어그램) */}
      <section className="print-page-break">
        <div className="print-keep-with-next border-b-2 border-slate-300 pb-1.5">
          <h2 className="text-lg font-bold text-slate-900">2. Architecture Deep Dive</h2>
          <p className="text-xs text-slate-700">
            분산 인증·원형 버퍼·권위형 거래·비동기 병렬 파이프라인 핵심 메커니즘 시각화
          </p>
        </div>

        <div className="mt-3 space-y-4">
          {DEEP_DIVES.map((item, idx) => (
            <article
              key={item.id}
              className={`print-avoid-break rounded-xl border border-slate-300 bg-white p-4 ${
                idx === 2 ? 'print-page-break' : ''
              }`.trim()}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-bold text-blue-700">
                    {item.tag}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                </div>
                <span className="rounded border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-700">
                  {item.projectRef}
                </span>
              </div>

              {/* 풀폭 대형 다이어그램 */}
              <div className="eng-grid-bg mt-2.5 flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-slate-300 bg-slate-50 p-3">
                <DeepDiveDiagrams diagramId={item.diagramId} />
              </div>

              {/* 하단 설명 · 체크리스트 · 검증 로그 */}
              <div className="mt-2.5 grid grid-cols-[1.2fr_1fr] items-start gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] leading-relaxed text-slate-800">{item.summary}</p>
                  {item.logSnippet && (
                    <ul className="mt-2 space-y-1 border-t border-slate-200 pt-1.5 text-[10.5px] text-slate-800">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="min-w-0">
                  {item.logSnippet ? (
                    <div className="rounded-md border border-slate-300 bg-slate-100 p-2.5 font-mono text-[10px] leading-relaxed text-slate-900">
                      <div className="mb-1 flex items-center gap-1.5 font-bold uppercase text-emerald-700">
                        <TerminalSquare className="h-3.5 w-3.5 shrink-0" />
                        Runtime Verification Log
                      </div>
                      <div className="space-y-0.5">
                        {item.logSnippet.map((line) => (
                          <div key={line} className="whitespace-pre-wrap break-words">
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <ul className="space-y-1 rounded-md border border-slate-200 bg-slate-50 p-2.5 text-[10.5px] text-slate-800">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Additional Projects & Automation (컴팩트 밀도로 전체 상세 펼침) */}
      <section className="print-page-break">
        <div className="print-keep-with-next border-b-2 border-slate-300 pb-1.5">
          <h2 className="text-base font-bold text-slate-900">
            3. Additional Projects &amp; Automation (Detailed Archive)
          </h2>
          <p className="text-[11px] text-slate-700">
            Technical Audio·2.5D URP TA, 산학 협업 수상작, 운영 자동화 및 데이터 파이프라인 전체 기록
          </p>
        </div>

        <div className="mt-2 space-y-2.5">
          {ADDITIONAL_PROJECTS.map((project, idx) => (
            <PrintProjectDetailBlock
              key={project.id}
              project={project}
              indexLabel={`ADD 0${idx + 1}`}
              tier="additional"
              failedUrls={failedUrls}
              onImageError={handleImageError}
            />
          ))}
        </div>
      </section>

      <footer className="print-avoid-break mt-4 border-t border-slate-300 pt-2.5 font-mono text-[10px] text-slate-600">
        <div className="flex items-center justify-between gap-4">
          <span>
            {PROFILE.name} (@{PROFILE.handle}) · {PROFILE.role}
          </span>
          <span>
            {PROFILE.email} ·{' '}
            <a
              href={cleanGithubUrl}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap tracking-normal text-blue-700"
            >
              {cleanGithubUrl}
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}
