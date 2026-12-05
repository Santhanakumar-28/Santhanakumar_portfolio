import React, { useEffect, useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { PERSONAL_INFO } from '../../lib/constants';
import { Github, GitCommit, FolderGit2, Flame, ExternalLink } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubMetrics {
  publicRepos: number;
  totalContributions: number;
  longestStreak: number;
  currentStreak: number;
  contributions: ContributionDay[];
  loading: boolean;
}

function getGitHubUsername(url: string): string {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean);
    return parts[0] || 'Santhanakumar-28';
  } catch {
    return 'Santhanakumar-28';
  }
}

function computeStreaks(days: ContributionDay[]): { longestStreak: number; currentStreak: number } {
  let longestStreak = 0;
  let running = 0;

  for (const day of days) {
    if (day.count > 0) {
      running += 1;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 0;
    }
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i < days.length - 1) {
      break;
    }
  }

  return { longestStreak, currentStreak };
}

const DEFAULT_DAYS: ContributionDay[] = Array.from({ length: 182 }, () => ({
  date: '',
  count: 0,
  level: 0,
}));

export const GitHubStats: React.FC = () => {
  const username = getGitHubUsername(PERSONAL_INFO.github);

  const [metrics, setMetrics] = useState<GitHubMetrics>({
    publicRepos: 13,
    totalContributions: 75,
    longestStreak: 4,
    currentStreak: 2,
    contributions: DEFAULT_DAYS,
    loading: true,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHubData() {
      try {
        const [userRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
            signal: controller.signal,
          }),
        ]);

        let publicRepos = 13;
        if (userRes.ok) {
          const userData = await userRes.json();
          if (typeof userData.public_repos === 'number') {
            publicRepos = userData.public_repos;
          }
        }

        let totalContributions = 75;
        let contributions: ContributionDay[] = DEFAULT_DAYS;
        let longestStreak = 4;
        let currentStreak = 2;

        if (contribRes.ok) {
          const contribData = await contribRes.json();
          if (typeof contribData?.total?.lastYear === 'number') {
            totalContributions = contribData.total.lastYear;
          }
          if (Array.isArray(contribData?.contributions) && contribData.contributions.length > 0) {
            contributions = contribData.contributions;
            const streaks = computeStreaks(contributions);
            longestStreak = streaks.longestStreak;
            currentStreak = streaks.currentStreak;
          }
        }

        setMetrics({
          publicRepos,
          totalContributions,
          longestStreak,
          currentStreak,
          contributions,
          loading: false,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setMetrics((prev) => ({ ...prev, loading: false }));
        }
      }
    }

    fetchGitHubData();
    return () => controller.abort();
  }, [username]);

  const getIntensityColor = (level: number) => {
    switch (level) {
      case 0:
        return 'bg-white/5';
      case 1:
        return 'bg-indigo-900/50';
      case 2:
        return 'bg-indigo-700/70';
      case 3:
        return 'bg-indigo-500';
      case 4:
        return 'bg-purple-400';
      default:
        return 'bg-white/5';
    }
  };

  // Show the last 35 weeks (245 days) so the heatmap fits cleanly without excessive horizontal scroll
  const visibleDays = metrics.contributions.slice(-245);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="09 // GITHUB ACTIVITY"
        title="Live GitHub Activity & Repositories"
        subtitle={`Real-time profile metrics and contribution history fetched from github.com/${username}.`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side Stats Cards */}
        <div className="lg:col-span-4 space-y-4">
          <RevealOnScroll delay={0.1}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-100 mb-1">
                    {metrics.totalContributions}
                  </div>
                  <div className="text-sm text-slate-400 font-mono">Contributions (Last Year)</div>
                </div>
              </div>
              <Github className="w-5 h-5 text-slate-500" />
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-100 mb-1">
                    {metrics.publicRepos}
                  </div>
                  <div className="text-sm text-slate-400 font-mono">Public Repositories</div>
                </div>
              </div>
              <Github className="w-5 h-5 text-slate-500" />
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">
                    {metrics.longestStreak} {metrics.longestStreak === 1 ? 'Day' : 'Days'}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">
                    Longest Streak (Current: {metrics.currentStreak}d)
                  </p>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-indigo-400 transition-colors"
                aria-label="Open GitHub Profile"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </GlassCard>
          </RevealOnScroll>
        </div>

        {/* Right Side Contribution Grid */}
        <div className="lg:col-span-8 flex">
          <RevealOnScroll className="w-full flex">
            <GlassCard className="w-full p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Github className="w-5 h-5 text-indigo-400" />
                    {metrics.totalContributions} contributions in the last year
                  </h4>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    {metrics.loading
                      ? 'Syncing GitHub...'
                      : metrics.currentStreak > 0
                        ? `${metrics.currentStreak}-Day Active Streak`
                        : `@${username}`}
                  </span>
                </div>

                {/* Real Contribution Grid */}
                <div className="overflow-x-auto pb-2">
                  <div className="grid grid-rows-7 grid-flow-col gap-1.5 w-max">
                    {visibleDays.map((day, idx) => (
                      <div
                        key={day.date || idx}
                        className={`w-3.5 h-3.5 rounded-sm transition-transform hover:scale-125 ${getIntensityColor(
                          day.level
                        )}`}
                        title={
                          day.date
                            ? `${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`
                            : 'Loading...'
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid Legend */}
              <div className="mt-6 flex items-center justify-between text-xs font-mono text-slate-400 pt-4 border-t border-white/10">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-indigo-400 transition-colors"
                >
                  github.com/{username}
                </a>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="w-3 h-3 rounded-sm bg-white/5" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-900/50" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-700/70" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-500" />
                  <div className="w-3 h-3 rounded-sm bg-purple-400" />
                  <span>More</span>
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
