import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import AppLink from '../AppLink';
import ResponsiveImage from '../ResponsiveImage';
import { certifications, education, experiences, featuredSongs, galleryGroups, getCertificationPreview, skillGroups } from '../../data/siteData';

const portfolioGalleryMarqueeItems = galleryGroups.flatMap(group => group.items.map((photo, index) => ({ group, index, photo })));

function mostRecentContributionDate(data, range, currentYear, todayKey) {
  if (range === 'recent' || Number(range) === currentYear) return todayKey;

  const year = Number(range);

  let latestActiveDate = '';
  for (const week of data?.[range]?.weeks || []) {
    for (const day of week) {
      if (day?.date?.startsWith(`${year}-`) && (day.count ?? day.level ?? 0) > 0 && day.date > latestActiveDate) {
        latestActiveDate = day.date;
      }
    }
  }
  return latestActiveDate || `${year}-12-31`;
}

export function Experience({ onOpenResume }) {

  return (
    <section id="experience" className="editorial-section">
      <div className="section-header reveal"><h2>03 — experience</h2><div className="section-header-actions"><AppLink to="/experiences">full experience →</AppLink><button className="text-button" type="button" onClick={onOpenResume}>view résumé ↗</button></div></div>
      <div className="timeline experience-preview">
        {experiences.map(entry => (
          <article className="timeline-entry reveal" key={entry.title}>
            <time>{entry.year}</time>
            <div><h3>{entry.title}</h3><p className="timeline-org">{entry.role} · {entry.organization}</p><p>{entry.description}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="editorial-section">
      <div className="section-header reveal"><h2>04 — education</h2><span>academic foundation</span></div>
      <div className="education-list">
        {education.map(item => (
          <article className="education-entry reveal" key={item.degree}>
            <time>{item.period}</time>
            <div><h3>{item.degree}</h3><p className="education-school">{item.school}</p><p>{item.detail}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="stack" className="editorial-section">
      <div className="section-header reveal"><h2>05 — stack</h2><AppLink to="/stack">expanded stack →</AppLink></div>
      <div className="stack-list reveal">
        {skillGroups.map(([group, skills]) => (
          <div className="stack-row" key={group}><h3>{group}</h3><p>{skills.join(' · ')}</p></div>
        ))}
      </div>
    </section>
  );
}

export function Certifications({ onPreview }) {
  const featuredCertifications = certifications.filter(certificate => certificate.featuredOnHome);
  const primaryCertifications = featuredCertifications.filter(certificate => certificate.homeTier === 'primary');
  const supportingCertifications = featuredCertifications.filter(certificate => certificate.homeTier === 'supporting');

  const renderCertificateCard = (certificate, tier) => {
    return (
      <div
        className={`certification-card certification-card--preview certification-card--${tier}`}
        key={`${certificate.title}-${certificate.version}`}
        role="button"
        tabIndex={0}
        aria-label={`View ${certificate.title} certificate`}
        onClick={() => onPreview(getCertificationPreview(certificate))}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onPreview(getCertificationPreview(certificate));
          }
        }}
      >
        <div className="certification-icon" aria-hidden="true">{certificate.homeMark || (certificate.issuer === 'freeCodeCamp' ? 'fcc' : certificate.issuer.slice(0, 2).toUpperCase())}</div>
        <div className="certification-card-copy">
          <span className="certification-card-label">{certificate.homeLabel || certificate.issuer}</span>
          <h3>{certificate.title}</h3>
          <p>{certificate.issuer}</p>
          <span className="certification-version">{certificate.version}</span>
          <span className="certification-card-open">preview certificate <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    );
  };

  return (
    <section id="certifications" className="editorial-section">
      <div className="section-header reveal"><h2>07 — certifications</h2><AppLink to="/certifications">all {certifications.length} certificates →</AppLink></div>
      <p className="section-intro reveal">A few credentials across internship work, technical training, and team achievement.</p>
      <div className="certification-preview-groups reveal">
        <div className="certification-preview-group" role="group" aria-labelledby="certification-featured-heading">
          <div className="certification-group-heading">
            <h3 id="certification-featured-heading">Featured credentials</h3>
            <span>recognition · technical training · hackathon</span>
          </div>
          <div className="certification-grid certification-grid--featured">
            {primaryCertifications.map(certificate => renderCertificateCard(certificate, 'featured'))}
          </div>
        </div>
        <div className="certification-preview-group" role="group" aria-labelledby="certification-more-heading">
          <div className="certification-group-heading">
            <h3 id="certification-more-heading">Also featured</h3>
            <span>internship proof · courses</span>
          </div>
          <div className="certification-grid certification-grid--supporting">
            {supportingCertifications.map(certificate => renderCertificateCard(certificate, 'supporting'))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery({ onPreview }) {
  const openAlbumPhoto = (album, index) => onPreview({
    items: album.items.map(item => ({ src: item.image, alt: item.alt, caption: item.title })),
    index,
    onNavigate: nextIndex => onPreview(current => current ? { ...current, index: nextIndex } : current),
  });

  return (
    <section id="gallery" className="editorial-section">
      <div className="section-header reveal"><h2>08 — gallery</h2><AppLink to="/gallery">full gallery →</AppLink></div>
      <p className="section-intro reveal">Selected moments, artifacts, and milestones from the work behind the projects.</p>
      <div className="portfolio-gallery-marquee reveal" role="region" aria-label="Gallery preview images">
        <div className="portfolio-gallery-marquee-track">
          {[false, true].map(isDuplicate => (
            <div className="portfolio-gallery-marquee-set" key={String(isDuplicate)} aria-hidden={isDuplicate || undefined}>
              {portfolioGalleryMarqueeItems.map(({ group, index, photo }) => (
                <button
                  className="portfolio-gallery-marquee-image"
                  key={`${photo.image}-${isDuplicate ? 'duplicate' : 'original'}`}
                  type="button"
                  tabIndex={isDuplicate ? -1 : 0}
                  aria-label={`Preview ${photo.title}`}
                  onClick={() => openAlbumPhoto(group, index)}
                >
                  <ResponsiveImage item={photo} sizes="(max-width: 767px) 72vw, (max-width: 1023px) 32vw, 22rem" />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GitHubSection() {
  const currentYear = new Date().getUTCFullYear();
  const todayKey = new Date().toISOString().slice(0, 10);
  const contributionScrollRef = useRef(null);
  const [contributionData, setContributionData] = useState(null);
  const [contributionStatus, setContributionStatus] = useState('loading');
  const [contributionAttempt, setContributionAttempt] = useState(0);
  const [selectedRange, setSelectedRange] = useState('recent');
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [tooltipDate, setTooltipDate] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/github-contributions.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Contribution data unavailable');
        return response.json();
      })
      .then(data => {
        const hasYearData = data && typeof data === 'object' && !Array.isArray(data)
          && Object.entries(data).some(([year, entry]) => /^\d{4}$/.test(year) && entry && typeof entry === 'object' && Array.isArray(entry.weeks));
        if (!hasYearData) throw new Error('Contribution data has an unexpected format');
        setContributionData(data);
        setContributionStatus('ready');
      })
      .catch(error => {
        if (error?.name !== 'AbortError') setContributionStatus('error');
      });
    return () => controller.abort();
  }, [contributionAttempt]);

  useEffect(() => {
    if (contributionStatus !== 'ready') return;
    const years = Object.keys(contributionData || {}).filter(year => /^\d{4}$/.test(year)).map(Number).sort((a, b) => b - a);
    if (!years.length && !Array.isArray(contributionData?.recent?.weeks)) return;
    const initialRange = Array.isArray(contributionData?.recent?.weeks)
      ? 'recent'
      : String(years.includes(currentYear) ? currentYear : years[0]);
    setSelectedRange(initialRange);
    setSelectedDate(mostRecentContributionDate(contributionData, initialRange, currentYear, todayKey));
  }, [contributionData, contributionStatus, currentYear, todayKey]);

  const availableYears = Object.keys(contributionData || {}).filter(year => /^\d{4}$/.test(year)).map(Number).sort((a, b) => b - a);
  const hasRecentRange = Array.isArray(contributionData?.recent?.weeks);
  const fallbackYear = availableYears.includes(currentYear) ? currentYear : availableYears[0] || currentYear;
  const selectedPeriod = selectedRange === 'recent' && hasRecentRange
    ? 'recent'
    : availableYears.includes(Number(selectedRange)) ? String(Number(selectedRange)) : String(fallbackYear);
  const isRecentRange = selectedPeriod === 'recent';
  const contributionYear = isRecentRange ? currentYear : Number(selectedPeriod);
  const mostRecentDate = mostRecentContributionDate(contributionData, selectedPeriod, currentYear, todayKey);
  useLayoutEffect(() => {
    if (contributionStatus !== 'ready') return undefined;
    const scroll = contributionScrollRef.current;
    const target = scroll?.querySelector(`[data-contribution-date="${mostRecentDate}"]`);
    if (!target) return undefined;

    const alignMostRecent = () => {
      scroll.scrollLeft += target.getBoundingClientRect().right - scroll.getBoundingClientRect().right + 12;
    };
    alignMostRecent();

    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(alignMostRecent);
    observer.observe(scroll);
    return () => observer.disconnect();
  }, [contributionStatus, selectedPeriod, mostRecentDate]);
  const selectedContributions = contributionData?.[selectedPeriod];
  const rangeStartKey = isRecentRange ? selectedContributions?.from : `${contributionYear}-01-01`;
  const rangeEndKey = isRecentRange
    ? selectedContributions?.to
    : `${contributionYear}-12-31`;
  const firstDay = new Date(`${rangeStartKey}T00:00:00Z`);
  const yearDays = {};
  let dayOffset = 0;
  (selectedContributions?.weeks || []).forEach(week => {
    week.forEach(day => {
      if (day && typeof day === 'object' && day.date) {
        yearDays[day.date] = { level: day.level || 0, count: day.count ?? null };
        return;
      }
      const date = new Date(firstDay);
      date.setUTCDate(firstDay.getUTCDate() + dayOffset);
      yearDays[date.toISOString().slice(0, 10)] = { level: day || 0, count: null };
      dayOffset += 1;
    });
  });
  const lastDay = new Date(`${rangeEndKey}T00:00:00Z`);
  const calendarStart = new Date(firstDay);
  calendarStart.setUTCDate(calendarStart.getUTCDate() - calendarStart.getUTCDay());
  const calendarEnd = new Date(lastDay);
  calendarEnd.setUTCDate(calendarEnd.getUTCDate() + (6 - calendarEnd.getUTCDay()));
  const weekCount = Math.round((calendarEnd - calendarStart) / 604800000) + 1;
  const contributionWeeks = Array.from({ length: weekCount }, (_, weekIndex) => Array.from({ length: 7 }, (_, dayIndex) => {
    const date = new Date(calendarStart);
    date.setUTCDate(calendarStart.getUTCDate() + (weekIndex * 7) + dayIndex);
    const dateKey = date.toISOString().slice(0, 10);
    return { dateKey, level: yearDays[dateKey]?.level || 0 };
  }));
  const monthLabels = [];
  for (let monthStart = new Date(Date.UTC(firstDay.getUTCFullYear(), firstDay.getUTCMonth(), 1)); monthStart <= lastDay; monthStart.setUTCMonth(monthStart.getUTCMonth() + 1)) {
    const weekIndex = Math.floor((monthStart - calendarStart) / 604800000) + 1;
    monthLabels.push({ label: monthStart.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), weekIndex });
  }
  const contributionTotal = selectedContributions?.total ?? 0;
  const statsEnd = !isRecentRange && contributionYear === currentYear
    ? new Date(`${todayKey}T00:00:00Z`)
    : lastDay;
  let longestStreak = 0;
  let activeDays = 0;
  let runningStreak = 0;
  for (let date = new Date(firstDay); date <= statsEnd; date.setUTCDate(date.getUTCDate() + 1)) {
    const entry = yearDays[date.toISOString().slice(0, 10)];
    if ((entry?.count ?? entry?.level ?? 0) > 0) {
      activeDays += 1;
      runningStreak += 1;
      longestStreak = Math.max(longestStreak, runningStreak);
    } else {
      runningStreak = 0;
    }
  }
  let currentStreak = null;
  if (isRecentRange || contributionYear === currentYear) {
    const cursor = new Date(`${todayKey}T00:00:00Z`);
    if ((yearDays[todayKey]?.count ?? yearDays[todayKey]?.level ?? 0) === 0) cursor.setUTCDate(cursor.getUTCDate() - 1);
    currentStreak = 0;
    while (cursor >= firstDay && (yearDays[cursor.toISOString().slice(0, 10)]?.count ?? yearDays[cursor.toISOString().slice(0, 10)]?.level ?? 0) > 0) {
      currentStreak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
  }
  const displayedDate = tooltipDate || selectedDate;
  const isPreviewingDay = Boolean(tooltipDate && tooltipDate !== selectedDate);
  const displayedDay = yearDays[displayedDate];
  const activeDates = Object.keys(yearDays).filter(dateKey =>
    dateKey >= rangeStartKey
    && dateKey <= rangeEndKey
    && dateKey <= statsEnd.toISOString().slice(0, 10)
    && (yearDays[dateKey].count ?? yearDays[dateKey].level) > 0,
  ).sort();
  const previousActiveDate = activeDates.filter(dateKey => dateKey < selectedDate).pop();
  const nextActiveDate = activeDates.find(dateKey => dateKey > selectedDate);
  const tooltipDay = tooltipDate ? yearDays[tooltipDate] : null;
  const displayedDateLabel = new Date(`${displayedDate}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'long', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  });
  const tooltipDateObject = tooltipDate ? new Date(`${tooltipDate}T00:00:00Z`) : null;
  const tooltipDayNumber = tooltipDateObject?.getUTCDate();
  const ordinalSuffix = tooltipDayNumber == null ? '' : tooltipDayNumber % 100 >= 11 && tooltipDayNumber % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[tooltipDayNumber % 10] || 'th');
  const tooltipDateLabel = tooltipDateObject && `${tooltipDateObject.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })} ${tooltipDayNumber}${ordinalSuffix}`;
  const tooltipMessage = tooltipDay?.count == null
    ? `${tooltipDay?.level ? 'Activity recorded' : 'No contributions'} on ${tooltipDateLabel}.`
    : `${tooltipDay.count} contribution${tooltipDay.count === 1 ? '' : 's'} on ${tooltipDateLabel}.`;
  const showContributionTooltip = (dateKey, target) => {
    const panel = target.closest('.contribution-panel');
    if (!panel) return;
    const panelRect = panel.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    const halfTooltipWidth = Math.min(132, Math.max(0, panelRect.width / 2 - 8));
    const centerX = cellRect.left + (cellRect.width / 2) - panelRect.left;
    const left = Math.min(Math.max(centerX, halfTooltipWidth + 8), panelRect.width - halfTooltipWidth - 8);
    const below = cellRect.top - panelRect.top < 56;
    setTooltipDate(dateKey);
    setTooltipPosition({ left, top: below ? cellRect.bottom - panelRect.top + 8 : cellRect.top - panelRect.top - 8, below });
  };
  const closeContributionTooltip = () => {
    setTooltipDate(null);
    setTooltipPosition(null);
  };
  const hideContributionTooltip = target => {
    if (target.matches(':hover') || target === document.activeElement) return;
    closeContributionTooltip();
  };
  const selectContributionRange = range => {
    setSelectedRange(String(range));
    setSelectedDate(mostRecentContributionDate(contributionData, String(range), currentYear, todayKey));
    closeContributionTooltip();
  };
  const selectActiveDate = dateKey => {
    if (!dateKey) return;
    setSelectedDate(dateKey);
    closeContributionTooltip();
    const scroll = contributionScrollRef.current;
    const target = scroll?.querySelector(`[data-contribution-date="${dateKey}"]`);
    if (!target) return;
    const scrollRect = scroll.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const centeredLeft = scroll.scrollLeft + targetRect.left - scrollRect.left - (scroll.clientWidth - targetRect.width) / 2;
    scroll.scrollTo({
      left: centeredLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };
  return (
    <section id="github" className="editorial-section">
      <div className="section-header reveal"><h2>09 — github</h2><a href="https://github.com/olayresjames" target="_blank" rel="noreferrer">@olayresjames ↗</a></div>
      <a className="github-panel reveal" href="https://github.com/olayresjames" target="_blank" rel="noreferrer">
        <span className="github-mark" aria-hidden="true">&lt;/&gt;</span>
        <div><h3>Code, experiments, and works in progress</h3><p>Explore project repositories and the implementation behind my work.</p></div>
        <span aria-hidden="true">↗</span>
      </a>
      <div className="contribution-panel reveal">
        <div className="contribution-toolbar">
          <div className="contribution-heading">
            <div className="contribution-header"><strong>{contributionStatus === 'ready' ? `${contributionTotal.toLocaleString()} contributions in ${isRecentRange ? 'the last 12 months' : contributionYear}` : contributionStatus === 'loading' ? `Loading activity for ${isRecentRange ? 'the last 12 months' : contributionYear}` : 'Activity data unavailable'}</strong><span>activity map</span></div>
            <p>{contributionStatus === 'ready' ? 'Hover or select a day to inspect activity' : contributionStatus === 'loading' ? 'Loading contribution history…' : 'GitHub activity could not be loaded. Try again later.'}</p>
          </div>
          {(hasRecentRange || availableYears.length > 1) && <div className="contribution-years" role="group" aria-label="Contribution time range">
            {hasRecentRange && <button type="button" className={isRecentRange ? 'active' : ''} aria-pressed={isRecentRange} onClick={() => selectContributionRange('recent')}>12 mo</button>}
            {availableYears.map(year => <button key={year} type="button" className={!isRecentRange && year === contributionYear ? 'active' : ''} aria-pressed={!isRecentRange && year === contributionYear} onClick={() => selectContributionRange(year)}>{year}</button>)}
          </div>}
        </div>
        {contributionStatus === 'ready' ? (
          <>
        <div className="contribution-scroll" ref={contributionScrollRef} onScroll={closeContributionTooltip}>
          <div className="contribution-months" aria-hidden="true">{monthLabels.map(({ label, weekIndex }) => <span key={`${selectedPeriod}-${weekIndex}`} style={{ gridColumn: weekIndex }}>{label}</span>)}</div>
          <div className="contribution-grid" role="group" aria-label={`Contribution activity ${isRecentRange ? 'in the last 12 months' : `in ${contributionYear}`}`}>
            {contributionWeeks.map(week => week.map(({ dateKey, level }) => {
              if (dateKey < rangeStartKey || dateKey > rangeEndKey) return <span key={dateKey} className="contribution-cell level-0" aria-hidden="true" />;
              const entry = yearDays[dateKey];
              const dayCount = entry?.count;
              const dayDescription = dayCount == null ? (level ? 'Activity recorded' : 'No contributions') : `${dayCount} contribution${dayCount === 1 ? '' : 's'}`;
              return <button key={dateKey} type="button" className={`contribution-cell level-${level}${selectedDate === dateKey ? ' is-selected' : ''}`} data-contribution-date={dateKey} aria-label={`${dateKey}: ${dayDescription}`} aria-pressed={selectedDate === dateKey} onMouseEnter={event => showContributionTooltip(dateKey, event.currentTarget)} onMouseLeave={event => { if (!event.relatedTarget?.closest?.('.contribution-grid button.contribution-cell')) hideContributionTooltip(event.currentTarget); }} onFocus={event => showContributionTooltip(dateKey, event.currentTarget)} onBlur={event => hideContributionTooltip(event.currentTarget)} onClick={event => { setSelectedDate(dateKey); showContributionTooltip(dateKey, event.currentTarget); }} />;
            }))}
          </div>
        </div>
        {tooltipDate && tooltipPosition && <div className={`contribution-tooltip${tooltipPosition.below ? ' is-below' : ''}`} style={{ left: tooltipPosition.left, top: tooltipPosition.top }} aria-hidden="true">{tooltipMessage}</div>}
        <div className="contribution-footer"><span>less</span><div className="contribution-legend" aria-hidden="true">{[0, 1, 2, 3, 4].map(level => <span key={level} className={`contribution-cell level-${level}`} />)}</div><span>more</span></div>
        <div className="contribution-stats" role="group" aria-label="Contribution streak statistics">
          <div className="contribution-stat"><strong>{currentStreak === null ? '—' : currentStreak}<span>{currentStreak === null ? '' : 'd'}</span></strong><small>current streak</small></div>
          <div className="contribution-stat"><strong>{longestStreak}<span>d</span></strong><small>longest streak</small></div>
          <div className="contribution-stat"><strong>{activeDays}</strong><small>active days</small></div>
        </div>
        <div className="contribution-detail" aria-live="polite">
          <div><span>{isPreviewingDay ? 'previewing day' : 'selected day'}</span><strong>{displayedDateLabel}</strong></div>
          <div className="contribution-detail-actions">
            <strong>{displayedDay?.count == null ? (displayedDay?.level ? 'Activity recorded' : 'No contributions') : `${displayedDay.count} contribution${displayedDay.count === 1 ? '' : 's'}`}</strong>
            <div className="contribution-day-nav" role="group" aria-label="Browse active days">
              <button type="button" aria-label="Previous active day" title="Previous active day" disabled={!previousActiveDate} onClick={() => selectActiveDate(previousActiveDate)}>‹</button>
              <button type="button" aria-label="Next active day" title="Next active day" disabled={!nextActiveDate} onClick={() => selectActiveDate(nextActiveDate)}>›</button>
            </div>
          </div>
        </div>
          </>
        ) : (
          <p className="contribution-state" role={contributionStatus === 'error' ? 'alert' : 'status'}>
            {contributionStatus === 'loading' ? 'Loading contribution history...' : <>GitHub activity is temporarily unavailable. <button type="button" className="text-button" onClick={() => { setContributionStatus('loading'); setContributionAttempt(attempt => attempt + 1); }}>Try again</button></>}
          </p>
        )}

      </div>
    </section>
  );
}

export function Hobbies() {


  return (
    <section id="hobbies" className="editorial-section hobbies-section">
      <div className="section-header reveal"><h2>10 — music</h2><span>esskid / original music</span></div>
      <div className="hobby-intro reveal">
        <div>
          <p className="hobby-kicker">outside the build</p>
          <h3>I make music as <em>esskid</em>.</h3>
          <p>I collaborate with friends and release tracks on SoundCloud and YouTube.</p>
        </div>
        <div className="text-links hobby-platforms" aria-label="esskid music profiles">
          <a href="https://soundcloud.com/esskid" target="_blank" rel="noreferrer">soundcloud ↗</a>
          <a href="https://www.youtube.com/@esskidwsg" target="_blank" rel="noreferrer">youtube ↗</a>
        </div>
      </div>
      <div className="featured-songs reveal">
        <div className="featured-songs-header"><span>selected tracks</span><span>esskid / youtube</span></div>
        <ol>
          {featuredSongs.map(([title, href], index) => (
            <li key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <a href={href} target="_blank" rel="noreferrer">{title} <span aria-hidden="true">↗</span></a>
              {index === featuredSongs.length - 1 && <small>first officially recorded track</small>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="editorial-section contact-section">
      <div className="halftone halftone-footer" aria-hidden="true" />
      <p className="section-heading reveal">11 — contact</p>
      <h2 className="reveal">Let’s build something useful.</h2>
      <p className="reveal">I’m open to internships, freelance work, and thoughtful collaborations.</p>
      <div className="text-links reveal">
        <a href="mailto:olayres.rafhaeljames@gmail.com">email ↗</a>
        <a href="https://github.com/olayresjames" target="_blank" rel="noreferrer">github ↗</a>
        <a href="https://linkedin.com/in/james-olayres-888721410" target="_blank" rel="noreferrer">linkedin ↗</a>
      </div>
    </section>
  );
}
