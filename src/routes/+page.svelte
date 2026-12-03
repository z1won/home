<script lang="ts">
  import type { PageData } from './$types';
  import { formatRelativeDate } from '$lib/github';

  let { data }: { data: PageData } = $props();

  const tools = [
    { name: 'JSON Formatter', description: 'Format and inspect JSON', icon: '{ }', href: 'https://jsonformatter.org/' },
    { name: 'Regex Tester', description: 'Test regular expressions', icon: '.*', href: 'https://regex101.com/' },
    { name: 'JWT Decoder', description: 'Decode JSON web tokens', icon: '⌘', href: 'https://jwt.io/' },
    { name: 'Cron Builder', description: 'Build cron expressions', icon: '◷', href: 'https://crontab.guru/' }
  ];

  const shortcuts = [
    { label: 'GitHub', detail: 'Source code & activity', href: 'https://github.com/z1won', icon: 'GH' },
    { label: 'Repositories', detail: 'Explore all projects', href: 'https://github.com/z1won?tab=repositories', icon: '⌘' },
    { label: 'Activity', detail: 'Recent contributions', href: 'https://github.com/z1won?tab=overview', icon: '↗' }
  ];

  let totalStars = $derived(data.repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0));
  let totalForks = $derived(data.repositories.reduce((sum, repo) => sum + repo.forks_count, 0));
</script>

<svelte:head>
  <title>Home — Developer Dashboard</title>
  <meta name="description" content="A personal dashboard for projects, GitHub activity, and developer tools." />
  <meta name="theme-color" content="#0b1020" />
</svelte:head>

<div class="app-shell">
  <aside class="sidebar">
    <a class="brand" href="#top" aria-label="Home dashboard">
      <span class="brand-mark">h.</span>
      <span>home<span class="brand-dot">/</span></span>
    </a>

    <div class="side-label">WORKSPACE</div>
    <nav class="nav-list" aria-label="Main navigation">
      <a class="nav-item active" href="#overview"><span class="nav-icon">▦</span> Overview</a>
      <a class="nav-item" href="#projects"><span class="nav-icon">◫</span> Projects</a>
      <a class="nav-item" href="#toolbox"><span class="nav-icon">⌘</span> Toolbox</a>
    </nav>

    <div class="side-label links-label">QUICK LINKS</div>
    <nav class="nav-list" aria-label="Quick links">
      {#each shortcuts as item}
        <a class="nav-item" href={item.href} target="_blank" rel="noreferrer">
          <span class="mini-icon">{item.icon}</span>{item.label}<span class="external">↗</span>
        </a>
      {/each}
    </nav>

    <div class="sidebar-bottom">
      <div class="status-dot"></div>
      <div><strong>All systems ready</strong><span>Static deployment</span></div>
    </div>
  </aside>

  <main id="top" class="main-content">
    <header class="topbar">
      <div class="breadcrumb">Workspace <span>/</span> Overview</div>
      <a class="profile-link" href="https://github.com/z1won" target="_blank" rel="noreferrer">
        <img src="https://github.com/z1won.png" alt="" />
        <span>z1won</span><span class="external">↗</span>
      </a>
    </header>

    <section id="overview" class="welcome">
      <div>
        <div class="eyebrow"><span class="eyebrow-line"></span> PERSONAL DEVELOPER SPACE</div>
        <h1>Build something<br /><span>remarkable.</span></h1>
        <p>Your projects, tools, and developer workspace — all in one place.</p>
      </div>
      <div class="welcome-orb" aria-hidden="true"><div class="orb-core">⌘</div><i></i><b></b></div>
    </section>

    <section class="stats-grid" aria-label="GitHub statistics">
      <article class="stat-card">
        <div class="stat-top"><span>PUBLIC PROJECTS</span><span class="stat-symbol">◫</span></div>
        <div class="stat-value">{data.repositories.length}<small> repositories</small></div>
        <div class="stat-foot"><span class="live-dot"></span> Synced from GitHub</div>
      </article>
      <article class="stat-card">
        <div class="stat-top"><span>TOTAL STARS</span><span class="stat-symbol">✳</span></div>
        <div class="stat-value">{totalStars}<small> stars</small></div>
        <div class="stat-foot">Across public projects</div>
      </article>
      <article class="stat-card">
        <div class="stat-top"><span>TOTAL FORKS</span><span class="stat-symbol">⑂</span></div>
        <div class="stat-value">{totalForks}<small> forks</small></div>
        <div class="stat-foot">Community activity</div>
      </article>
    </section>

    <section id="projects" class="section">
      <div class="section-heading">
        <div><div class="eyebrow">YOUR WORK</div><h2>Recent projects</h2></div>
        <a class="text-link" href="https://github.com/z1won?tab=repositories" target="_blank" rel="noreferrer">View all on GitHub <span>↗</span></a>
      </div>

      {#if data.error}
        <div class="notice"><span>!</span><div><strong>Could not load repositories</strong><p>{data.error}. Check your connection and refresh the page.</p></div></div>
      {:else if data.repositories.length === 0}
        <div class="notice"><span>⌁</span><div><strong>No repositories found</strong><p>Public repositories will appear here when available.</p></div></div>
      {:else}
        <div class="project-grid">
          {#each data.repositories.slice(0, 6) as repo}
            <article class="project-card">
              <div class="project-head"><span class="repo-icon">◈</span><span class="project-arrow">↗</span></div>
              <h3>{repo.name}</h3>
              <p>{repo.description || 'No description provided yet.'}</p>
              <div class="project-meta">
                {#if repo.language}<span class="language"><i></i>{repo.language}</span>{:else}<span class="language muted">No language</span>{/if}
                <span>✳ {repo.stargazers_count}</span>
                <span>↻ {repo.forks_count}</span>
              </div>
              <div class="updated">Updated {formatRelativeDate(repo.updated_at)}</div>
              {#if repo.has_pages}
                <div class="pages-link" onclick={(event) => event.stopPropagation()}>
                  <span class="pages-status"><i></i> GitHub Pages</span>
                  <a href={repo.homepage || (repo.name === 'z1won.github.io' ? 'https://z1won.github.io/' : `https://z1won.github.io/${repo.name}/`)} target="_blank" rel="noreferrer" onclick={(event) => event.stopPropagation()}>
                    Open live site <span>↗</span>
                  </a>
                </div>
              {:else}
                <div class="pages-link unavailable"><span>Pages not enabled</span></div>
              {/if}
            </article>
          {/each}
        </div>
      {/if}
    </section>

    <section id="toolbox" class="section toolbox-section">
      <div class="section-heading">
        <div><div class="eyebrow">DEVELOPER UTILITIES</div><h2>Toolbox</h2></div>
        <span class="section-caption">Useful tools, one click away</span>
      </div>
      <div class="tool-grid">
        {#each tools as tool}
          <a class="tool-card" href={tool.href} target="_blank" rel="noreferrer">
            <span class="tool-icon">{tool.icon}</span>
            <span class="tool-copy"><strong>{tool.name}</strong><small>{tool.description}</small></span>
            <span class="tool-arrow">↗</span>
          </a>
        {/each}
      </div>
    </section>

    <footer><span>Made for focused work.</span><span>Powered by <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a> · Static & serverless</span></footer>
  </main>
</div>
