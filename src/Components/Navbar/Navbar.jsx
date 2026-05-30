import { Link } from 'react-router-dom'



export default function Navbar() {
  return (
    <>
<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link to="home" className='navbar-brand'>Navbar</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link to="home" className="nav-link ">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="Products" className="nav-link">Products</Link>
        </li>
        <li className="nav-item">
          <Link to="Books" className="nav-link">Books</Link>
        </li>
        <li className="nav-item">
          <Link to="Authors" className="nav-link">Authors</Link>
        </li>
        <li className="nav-item">
          <Link to="Activity" className="nav-link">Activity</Link>
        </li>
        <li className="nav-item">
          <Link to="Register" className="nav-link">Register Now</Link>
        </li>
        <li className="nav-item">
          <Link to="Login" className="nav-link">Login</Link>
        </li>

      </ul>
    </div>
  </div>
</nav>
</>  )
}
