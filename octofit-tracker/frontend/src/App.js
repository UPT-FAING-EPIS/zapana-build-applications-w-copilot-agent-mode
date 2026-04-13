import octofitLogo from './octofitapp-small.svg';
import './App.css';

function App() {
  return (
    <div className="App bg-octofit text-octofit">
      <nav className="navbar navbar-expand-lg navbar-dark bg-octofit-nav mb-4">
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src={octofitLogo} alt="Octofit Logo" width="40" height="40" className="me-2" />
            <span className="fw-bold">Octofit Tracker</span>
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Inicio</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Perfil</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Equipos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Ranking</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container">
        <div className="card shadow-lg mb-4">
          <div className="card-body">
            <h1 className="card-title display-5 mb-3 text-octofit-heading">Bienvenido a Octofit Tracker</h1>
            <p className="card-text fs-5">Edita <code>src/App.js</code> y guarda para recargar.</p>
            <a className="btn btn-octofit" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
              Aprende React
            </a>
          </div>
        </div>
        <table className="table table-striped table-bordered table-octofit">
          <thead className="table-octofit-head">
            <tr>
              <th>#</th>
              <th>Actividad</th>
              <th>Duración</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Correr</td>
              <td>30 min</td>
              <td>2026-04-12</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Bicicleta</td>
              <td>45 min</td>
              <td>2026-04-11</td>
            </tr>
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default App;
