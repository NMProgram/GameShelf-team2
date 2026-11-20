import './LentGames.css';

  function GameCardLendee() {
    return (
      <div className="game-card">
        <p>Game Title: </p>
        <p>Lent by: </p>
        <p>Date: </p>
        <p>Return Date: </p>
        <p>Extended:</p>
      </div>
    );
  }

  function GameCardBorrowed() {
    return (
      <div className="game-card">
        <p>Game Title: </p>
        <p>Borrowed from: </p>
        <p>Date: </p>
        <p>Return Date: </p>
        <p>Extended:</p>
      </div>
    );
  }

function LentGames() {
  return (
    <div className="lent-games">
      
      <header className="lent-games-header">
        <h1>Games Lending</h1>
      </header>

      <main className="lent-games-info">
        <h2>Lent Games</h2>
        <GameCardLendee />
      </main>
    </div>
  );
}

function BorrowedGames() {
  return (
    <div className="borrowed-games">

      <main className="borrowed-games-info">
        <h2>Borrowed Games</h2>
        <GameCardBorrowed />
      </main>
    </div>
  );
}

export {LentGames, BorrowedGames};