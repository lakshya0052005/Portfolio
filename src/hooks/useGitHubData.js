import { useEffect, useState } from 'react';
import { githubSnapshot } from '../data/portfolioData';

const CACHE_KEY = 'lg-github-snapshot-cache';
const CACHE_TTL_MS = 10 * 60 * 1000;

/**
 * Loads live public GitHub profile & repository metadata for lakshya0052005.
 * Checks GitHub's exempt /rate_limit endpoint first and caches live responses
 * in sessionStorage so rate-limited IPs never emit 403 console errors.
 */
export function useGitHubData(username = 'lakshya0052005') {
  const [profile, setProfile] = useState(githubSnapshot.profile);
  const [repos, setRepos] = useState(githubSnapshot.repositories);
  const [status, setStatus] = useState('snapshot'); // 'live' | 'snapshot'

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const cachedRaw = window.sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setProfile(cached.profile);
              setRepos(cached.repos);
              setStatus('live');
            }
            return;
          }
        }
      } catch {
        // Ignore sessionStorage access errors.
      }

      try {
        const rateRes = await fetch('https://api.github.com/rate_limit', {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (!rateRes.ok) return;

        const rateData = await rateRes.json();
        const remaining = rateData?.resources?.core?.remaining ?? 0;
        if (remaining < 2) {
          return;
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' }
          }),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' }
          })
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        if (cancelled) return;

        const nextProfile = {
          login: userData.login || githubSnapshot.profile.login,
          name: userData.name || githubSnapshot.profile.name,
          bio: userData.bio || githubSnapshot.profile.bio,
          company: userData.company || githubSnapshot.profile.company,
          location: userData.location || githubSnapshot.profile.location,
          avatarUrl: userData.avatar_url || githubSnapshot.profile.avatarUrl,
          htmlUrl: userData.html_url || githubSnapshot.profile.htmlUrl,
          publicRepos:
            typeof userData.public_repos === 'number'
              ? userData.public_repos
              : githubSnapshot.profile.publicRepos,
          followers:
            typeof userData.followers === 'number'
              ? userData.followers
              : githubSnapshot.profile.followers,
          following:
            typeof userData.following === 'number'
              ? userData.following
              : githubSnapshot.profile.following
        };

        const nextRepos =
          Array.isArray(reposData) && reposData.length > 0
            ? reposData
                .filter((repo) => !repo.fork)
                .map((repo) => ({
                  name: repo.name,
                  description: repo.description || '',
                  language: repo.language || null,
                  stars: repo.stargazers_count || 0,
                  forks: repo.forks_count || 0,
                  topics: Array.isArray(repo.topics) ? repo.topics : [],
                  url: repo.html_url,
                  updatedAt: repo.updated_at
                }))
            : githubSnapshot.repositories;

        setProfile(nextProfile);
        setRepos(nextRepos);
        setStatus('live');

        try {
          window.sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), profile: nextProfile, repos: nextRepos })
          );
        } catch {
          // Ignore storage quota errors.
        }
      } catch {
        // Keep verified snapshot silently on network abort/offline.
      }
    }

    loadGitHub();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [username]);

  return { profile, repos, status };
}
