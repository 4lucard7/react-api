import axios from "axios";
import { useEffect, useState } from "react";
import Search from "./Search";

export default function PostsApi() {
  const [posts, setPosts] = useState([]);
  const [visible, setVisible] = useState(false);

  // fetch once on mount
  useEffect(() => {
    fetchPosts();
  }, []);

  function fetchPosts() {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then(function (response) {
        setPosts(response.data);
        console.log(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }

  return (
    <div className="app">
      <div className="header">
        <h1 className="h-title">Liste des articles</h1>
        <div className="controls">
          <button
            className="btn secondary"
            onClick={() => {
              // reload posts from API
              fetchPosts();
            }}
            title="Recharger les articles"
          >
            Recharger
          </button>

          <button
            className="btn"
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? "Cacher les articles" : "Charger les articles"}
          </button>
        </div>
      </div>

      <Search data={posts} />

      <p className="meta">Affichés : {visible ? Math.min(posts.length, 10) : 0} articles</p>

      {visible && (
        <ul className="posts-list">
          {posts.slice(0, 10).map((e) => (
            <li key={e.id} className="post-card">
              <h2 className="post-title">{e.title}</h2>
              <p className="post-body">{e.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}