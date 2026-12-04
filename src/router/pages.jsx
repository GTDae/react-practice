import { useState } from "react";
import { Link, Navigate, NavLink, Outlet, useNavigate, useOutletContext, useParams } from "react-router";

// The layout every page shares. <Outlet /> is the hole the matching child
// route is drawn into, so the nav stays put while the content changes.
// Link and NavLink change the address without the browser reloading the page.
export function Layout() {
  // State that lives in the parent route and is handed to whichever child is
  // showing, through the outlet's context.
  const [user, setUser] = useState(null);

  return (
    <div>
      <nav aria-label="Main">
        <NavLink to="/">Home</NavLink> <NavLink to="/profile">Profiles</NavLink>{" "}
        <NavLink to="/braai">Braai plans</NavLink>
      </nav>
      <p>{user ? `Signed in as ${user}` : "Not signed in"}</p>
      <Outlet context={{ user, setUser }} />
    </div>
  );
}

export function Home() {
  const { user, setUser } = useOutletContext();
  return (
    <>
      <h1>Hello from the main page of the app!</h1>
      {user ? (
        <button type="button" onClick={() => setUser(null)}>
          Sign out
        </button>
      ) : (
        <button type="button" onClick={() => setUser("GT")}>
          Sign in as GT
        </button>
      )}
    </>
  );
}

// A parent route with its own outlet: /profile shows the list, and
// /profile/:name shows one profile underneath it.
export function Profiles() {
  return (
    <>
      <h1>Hello from profile page!</h1>
      <ul>
        <li>
          <Link to="popeye">Popeye</Link>
        </li>
        <li>
          <Link to="spinach">Spinach</Link>
        </li>
      </ul>
      <h2>The profile visited is here:</h2>
      <Outlet />
    </>
  );
}

// The index route: what the outlet shows when nothing follows /profile.
export function DefaultProfile() {
  return <p>Oh, nothing to see here!</p>;
}

const profiles = {
  popeye: "Hi, I am Popeye! I love to eat Spinach!",
  spinach: "Hi, I am Spinach! Popeye loves to eat me!",
};

// :name in the route path is a dynamic segment. useParams reads it.
export function Profile() {
  const { name } = useParams();
  const text = profiles[name];
  if (!text) return <p>There is no profile called {name}.</p>;
  return <p>{text}</p>;
}

// A protected route. Without a user it sends you home. <Navigate> redirects
// while rendering. `replace` keeps the blocked page out of the history.
export function Braai() {
  const { user } = useOutletContext();
  // useNavigate gives a function for moving on from code, here after a click.
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  return (
    <>
      <h1>Braai plans for {user}</h1>
      <button type="button" onClick={() => navigate("/profile/popeye")}>
        Invite Popeye
      </button>
    </>
  );
}

export function ErrorPage() {
  return (
    <div>
      <h1>Oh no, this route doesn't exist!</h1>
      <Link to="/">You can go back to the home page by clicking here, though!</Link>
    </div>
  );
}
