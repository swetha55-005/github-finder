function RepoList({ repos }) {
  if (!repos.length) return null;

  return (
    <div className="repo-list">
      <h3>Top Repositories</h3>

      <div className="repos-grid">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="repo-card"
          >
            <strong>{repo.name}</strong>
            <p>{repo.description || "No description"}</p>
            <span>⭐ {repo.stargazers_count}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default RepoList;