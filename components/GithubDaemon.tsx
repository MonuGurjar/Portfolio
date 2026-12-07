"use client";

import { useEffect, useState } from "react";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export default function GithubDaemon() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("https://api.github.com/users/MonuGurjar/repos?sort=updated&per_page=4")
      .then((res) => {
        if (!res.ok) throw new Error("Rate limit or error");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <section className="window-container flex flex-col min-h-[260px]">
      <div className="flex justify-between items-center border-b border-[#3b4b37] px-2 py-1 bg-[#1c1b1b]/50">
        <span className="font-mono text-xs text-[#b9ccb2]">GITHUB_DAEMON --USER=MonuGurjar</span>
        <div className="flex gap-1">
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
          <span className="w-2 h-2 bg-[#3b4b37]"></span>
        </div>
      </div>
      <div className="p-6 flex flex-col h-full">
        {loading && (
          <div className="text-[#00e639] font-mono text-xs animate-pulse">
            Loading GitHub repositories...
          </div>
        )}

        {error && (
          <div className="text-xs font-mono text-[#ffb4ab]">
            [NOTICE] GitHub API rate limit reached or offline. Repositories accessible at{" "}
            <a
              href="https://github.com/MonuGurjar"
              target="_blank"
              rel="noreferrer"
              className="text-[#00e639] underline"
            >
              github.com/MonuGurjar
            </a>
            .
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="border border-[#3b4b37] p-3 hover:border-[#7df4ff] transition-colors flex flex-col group bg-[#131313]/50"
              >
                <div className="font-mono text-sm text-[#7df4ff] mb-1 truncate group-hover:glitch font-bold">
                  {repo.name}
                </div>
                <div className="flex justify-between items-center text-xs mt-2 border-t border-[#3b4b37]/40 pt-2">
                  <span className="text-[#00e639] font-mono">{repo.language || "Native / Code"}</span>
                  <span className="text-[#84967e] text-[10px] font-mono">
                    ★ {repo.stargazers_count} | ⑂ {repo.forks_count}
                  </span>
                </div>
                <div className="text-[10px] text-[#b9ccb2] mt-1 text-right font-mono">
                  Updated: {new Date(repo.updated_at).toLocaleDateString()}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
