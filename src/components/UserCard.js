import RepoList from "./RepoList";
import { useEffect, useState } from "react";

function UserCard({ user }) {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch(`https://api.github.com/users/${user.login}/repos?sort=stars&per_page=6`)
      .then((res) => res.json())
      .then((data) => setRepos(data));
  }, [user.login]);

  return (
    <div className="user-card">
      <img src={user.avatar_url} alt="avatar" className="avatar" />
      <h2>{user.name || user.login}</h2>
      <p className="bio">{user.bio}</p>
      <div className="stats">
        <span>Repos: {user.public_repos}</span>
        <span>Followers: {user.followers}</span>
        <span>Following: {user.following}</span>
      </div>
      <a href={user.html_url} target="_blank" rel="noreferrer" className="profile-link">
        View on GitHub ↗
      </a>
      <RepoList repos={repos} />
    </div>
  );
}

export default UserCard;