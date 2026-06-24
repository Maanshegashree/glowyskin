import { useEffect, useState } from 'react';

function RoutinePage() {
  const [routines, setRoutines] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/routines')
      .then((res) => res.json())
      .then(setRoutines)
      .catch(() => setError('Unable to load routines.'));
  }, []);

  return (
    <section>
      <div className="page-card">
        <p className="section-eyebrow">Daily care</p>
        <h2 className="section-title">Smart skincare routines</h2>
        <p style={{ color: '#475569', marginBottom: '1.75rem', maxWidth: '42rem' }}>
          Structured routines help your skin recover, strengthen, and stay protected throughout the day.
        </p>
        {error && <p>{error}</p>}
        <div className="grid-cards">
          {routines.map((routine) => (
            <article key={routine.id} className="routine-card">
              <div className="routine-tag">Routine</div>
              <h3>{routine.name}</h3>
              <ol>
                {routine.steps.map((step) => (
                  <li key={step.step}>
                    <span className="step-badge">{step.step}</span>
                    {step.action}: {step.product}
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RoutinePage;
