import React, { useState, useEffect } from 'react';

function App() {
  const [page, setPage] = useState(window.location.pathname);
  const [gamesWon, setGamesWon] = useState(0);

  useEffect(() => {
    const handlePopState = () => setPage(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('gamesWon');
    if (stored === null) {
      fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
        .then(res => res.json())
        .then(data => {
          setGamesWon(data.score);
          localStorage.setItem('gamesWon', data.score);
        });
    } else {
      setGamesWon(parseInt(stored));
    }
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setPage(path);
  };

  const resetGames = () => {
    fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json')
      .then(res => res.json())
      .then(data => {
        setGamesWon(data.score);
        localStorage.setItem('gamesWon', data.score);
      });
  };

  const incrementGames = () => {
    const newCount = gamesWon + 1;
    setGamesWon(newCount);
    localStorage.setItem('gamesWon', newCount);
  };

  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ margin: 0 }}>
      <header style={{ position: 'fixed', top: 0, width: '100%', height: '80px', backgroundColor: '#eeeeee', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 1000 }}>
        <img src="/logo.png" alt="Logo" style={{ width: '50px', height: '50px', margin: '15px' }} />
        <nav style={{ marginRight: '20px', cursor: 'pointer' }}>
          {width > 800 ? (
            <span>
              <span onClick={() => navigate('/')}>Home</span> | <span onClick={() => navigate('/blanko')}>Blanko</span> | <span onClick={() => navigate('/slido')}>Slido</span> | <span onClick={() => navigate('/tetro')}>Tetro</span>
            </span>
          ) : (
            <span>
              <span onClick={() => navigate('/')}>H</span> | <span onClick={() => navigate('/blanko')}>B</span> | <span onClick={() => navigate('/slido')}>S</span> | <span onClick={() => navigate('/tetro')}>T</span>
            </span>
          )}
        </nav>
      </header>
      <main style={{ marginTop: '80px', minHeight: 'calc(100vh - 130px)' }}>
        {page === '/' && <Dashboard gamesWon={gamesWon} resetGames={resetGames} />}
        {page === '/blanko' && <Blanko incrementGames={incrementGames} />}
        {page === '/slido' && <Slido incrementGames={incrementGames} />}
        {page === '/tetro' && <Tetro incrementGames={incrementGames} />}
      </main>
      <footer style={{ height: '50px', width: '100%', backgroundColor: '#999999' }}></footer>
    </div>
  );
}

function Dashboard({ gamesWon, resetGames }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
      <div style={{ color: 'red', fontSize: '2em' }}>Please choose an option from the navbar.</div>
      <div>Games won: {gamesWon} <button onClick={resetGames}>(reset)</button></div>
    </div>
  );
}

function Blanko({ incrementGames }) {
  const strs = [
    'the fat cats',
    'larger frogs',
    'banana cakes',
    'unsw vs usyd',
    'french toast',
    'hawaii pizza',
    'barack obama',
  ];

  const [currentStr, setCurrentStr] = useState('');
  const [hiddenIndices, setHiddenIndices] = useState([]);
  const [inputs, setInputs] = useState({});

  const initGame = () => {
    const randomStr = strs[Math.floor(Math.random() * strs.length)];
    const nonSpaceIndices = [];
    for (let i = 0; i < randomStr.length; i++) {
      if (randomStr[i] !== ' ') {
        nonSpaceIndices.push(i);
      }
    }
    const shuffled = [...nonSpaceIndices].sort(() => Math.random() - 0.5);
    const hidden = shuffled.slice(0, 3);
    setCurrentStr(randomStr);
    setHiddenIndices(hidden);
    setInputs({});
  };

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    if (hiddenIndices.length === 3 && Object.keys(inputs).length === 3) {
      let allCorrect = true;
      for (let idx of hiddenIndices) {
        if (inputs[idx] !== currentStr[idx]) {
          allCorrect = false;
          break;
        }
      }
      if (allCorrect) {
        alert('Correct!');
        incrementGames();
        initGame();
      }
    }
  }, [inputs, hiddenIndices, currentStr, incrementGames]);

  const handleInputChange = (idx, value) => {
    if (value.length <= 1) {
      setInputs(prev => ({ ...prev, [idx]: value }));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', gap: '5px', marginBottom: '20px' }}>
        {currentStr.split('').map((char, idx) => (
          <div key={idx} style={{ width: '40px', height: '40px', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {hiddenIndices.includes(idx) ? (
              <input
                type="text"
                maxLength="1"
                value={inputs[idx] || ''}
                onChange={(e) => handleInputChange(idx, e.target.value)}
                style={{ width: '100%', height: '100%', textAlign: 'center', border: 'none', outline: 'none' }}
              />
            ) : (
              char
            )}
          </div>
        ))}
      </div>
      <button onClick={initGame}>Reset</button>
    </div>
  );
}

function Slido({ incrementGames }) {
  const [grid, setGrid] = useState([]);
  const [blankPos, setBlankPos] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const [isWon, setIsWon] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const isSolved = (g) => {
    for (let i = 0; i < 8; i++) {
      if (g[i] !== i + 1) return false;
    }
    return g[8] === null;
  };

  const initGame = () => {
    let newGrid;
    do {
      newGrid = [1, 2, 3, 4, 5, 6, 7, 8, null].sort(() => Math.random() - 0.5);
    } while (isSolved(newGrid));
    setGrid(newGrid);
    setBlankPos(newGrid.indexOf(null));
    setHasMoved(false);
    setIsWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const moveCell = (idx) => {
    if (isWon) return;
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    const blankRow = Math.floor(blankPos / 3);
    const blankCol = blankPos % 3;
    const isAdjacent = (Math.abs(row - blankRow) === 1 && col === blankCol) || (Math.abs(col - blankCol) === 1 && row === blankRow);
    if (isAdjacent) {
      const newGrid = [...grid];
      [newGrid[idx], newGrid[blankPos]] = [newGrid[blankPos], newGrid[idx]];
      setGrid(newGrid);
      setBlankPos(idx);
      setHasMoved(true);
      if (isSolved(newGrid)) {
        setIsWon(true);
        alert('Correct!');
        incrementGames();
      }
    }
  };

  const handleKeyDown = (e) => {
    if (!isActive || isWon) return;
    const row = Math.floor(blankPos / 3);
    const col = blankPos % 3;
    let targetIdx = -1;
    if (e.key === 'ArrowUp' && row < 2) targetIdx = blankPos + 3;
    if (e.key === 'ArrowDown' && row > 0) targetIdx = blankPos - 3;
    if (e.key === 'ArrowLeft' && col < 2) targetIdx = blankPos + 1;
    if (e.key === 'ArrowRight' && col > 0) targetIdx = blankPos - 1;
    if (targetIdx >= 0) {
      e.preventDefault();
      moveCell(targetIdx);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [blankPos, isActive, isWon, grid]);

  const solve = () => {
    setGrid([1, 2, 3, 4, 5, 6, 7, 8, null]);
    setBlankPos(8);
    setIsWon(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div
        onClick={() => setIsActive(true)}
        tabIndex={0}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 150px)', gridTemplateRows: 'repeat(3, 150px)', gap: '0', marginBottom: '20px', outline: 'none' }}
      >
        {grid.map((cell, idx) => (
          <div
            key={idx}
            onClick={() => moveCell(idx)}
            style={{ width: '150px', height: '150px', border: '1px solid #333', margin: '0', cursor: cell === null ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {cell !== null && <img src={`/assets/${cell}.png`} alt={`Piece ${cell}`} style={{ width: '100%', height: '100%' }} />}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '20px', width: '450px', justifyContent: 'space-between' }}>
        <button onClick={solve} disabled={isWon} style={{ flex: 1 }}>Solve</button>
        <button onClick={initGame} disabled={!hasMoved} style={{ flex: 1 }}>Reset</button>
      </div>
    </div>
  );
}

function Tetro({ incrementGames }) {
  const [board, setBoard] = useState([]);
  const [block, setBlock] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [greenRows, setGreenRows] = useState(new Set());

  const initGame = () => {
    setBoard(Array(12).fill(null).map(() => Array(10).fill(false)));
    setBlock(null);
    setIsActive(false);
    setGreenRows(new Set());
  };

  useEffect(() => {
    initGame();
  }, []);

  const generateBlock = () => {
    const types = [
      { w: 2, h: 2 },
      { w: 1, h: 2 },
      { w: 1, h: 1 }
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    return { x: 0, y: 0, w: type.w, h: type.h };
  };

  const canMove = (b, dx, dy, boardState) => {
    const newX = b.x + dx;
    const newY = b.y + dy;
    for (let i = 0; i < b.h; i++) {
      for (let j = 0; j < b.w; j++) {
        const x = newX + j;
        const y = newY + i;
        if (x < 0 || x >= 10 || y >= 12) return false;
        if (y >= 0 && boardState[y][x]) return false;
      }
    }
    return true;
  };

  const lockBlock = (b, boardState) => {
    const newBoard = boardState.map(row => [...row]);
    for (let i = 0; i < b.h; i++) {
      for (let j = 0; j < b.w; j++) {
        const x = b.x + j;
        const y = b.y + i;
        if (y >= 0 && y < 12 && x >= 0 && x < 10) {
          newBoard[y][x] = true;
        }
      }
    }
    return newBoard;
  };

  useEffect(() => {
    if (!isActive || !block) return;
    const timer = setInterval(() => {
      setBlock(prevBlock => {
        if (!prevBlock) return null;
        if (canMove(prevBlock, 0, 1, board)) {
          return { ...prevBlock, y: prevBlock.y + 1 };
        } else {
          const newBoard = lockBlock(prevBlock, board);
          setBoard(newBoard);
          const filledRows = new Set();
          for (let y = 0; y < 12; y++) {
            if (newBoard[y].every(cell => cell)) {
              filledRows.add(y);
            }
          }
          const newGreenRows = new Set([...greenRows, ...filledRows]);
          setGreenRows(newGreenRows);
          if (newGreenRows.size >= 5) {
            setTimeout(() => {
              alert('Congrats!');
              incrementGames();
              initGame();
            }, 100);
            return null;
          }
          let maxY = -1;
          for (let i = 0; i < prevBlock.h; i++) {
            maxY = Math.max(maxY, prevBlock.y + i);
          }
          if (maxY < 8) {
            setTimeout(() => {
              alert('Failed');
              initGame();
            }, 100);
            return null;
          }
          return generateBlock();
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, board, block, greenRows, incrementGames]);

  const handleKeyDown = (e) => {
    if (!isActive || !block) return;
    if (e.key === 'ArrowLeft' && canMove(block, -1, 0, board)) {
      e.preventDefault();
      setBlock(prev => ({ ...prev, x: prev.x - 1 }));
    }
    if (e.key === 'ArrowRight' && canMove(block, 1, 0, board)) {
      e.preventDefault();
      setBlock(prev => ({ ...prev, x: prev.x + 1 }));
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, block, board]);

  const handleBoardClick = () => {
    if (!isActive) {
      setIsActive(true);
      setBlock(generateBlock());
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 20px 0 20px', height: 'calc(100vh - 130px)', boxSizing: 'border-box' }}>
      <div
        onClick={handleBoardClick}
        tabIndex={0}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gridTemplateRows: 'repeat(12, 1fr)', flex: 1, width: '100%', marginBottom: '100px', outline: 'none' }}
      >
        {board.map((row, y) => row.map((cell, x) => {
          const isBlockCell = block && x >= block.x && x < block.x + block.w && y >= block.y && y < block.y + block.h;
          const isFilled = cell || isBlockCell;
          const isGreen = greenRows.has(y) && cell;
          return (
            <div
              key={`${y}-${x}`}
              style={{ border: '1px solid #333333', backgroundColor: isGreen ? 'rgb(0,255,0)' : (isFilled ? '#666' : 'transparent') }}
            ></div>
          );
        }))}
      </div>
      <button onClick={initGame}>Reset</button>
    </div>
  );
}

export default App;
