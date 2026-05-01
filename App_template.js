import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';

// ================================================================
// 考试流程：
// 1. 读题目，确定用哪种导航栏 → 删掉另外两种
// 2. 读题目，确定有无 footer → 没有就删掉 Footer 组件和 <Footer />
// 3. 改各处【改】标注的数值
// 4. 填写游戏代码
// ================================================================



// ================================================================
// NAVBAR - 三选一，用哪个留哪个，另外两个整块删掉
// ================================================================

// ----------------------------------------------------------------
// [方案A] 顶部导航栏（20年sample, 23T1, 23T3）
// 不用时删掉这整个 function Navbar 到下一个 // -------- 之间的内容
// ----------------------------------------------------------------
function Navbar({ windowWidth }) {
  const isSmall = windowWidth <= 800;   // 【改】断点数值

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: isSmall ? '60px' : '80px',       // 【改】两个断点的高度
      backgroundColor: '#eeeeee',              // 【改】背景色
      borderBottom: 'none',                    // 【改】有边框就写如 '1px solid #654'，没有就删这行
      padding: '0 20px',                       // 【改】水平内边距
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 1000,
      boxSizing: 'border-box',
    }}>
      <img
        src="https://placehold.co/50x50"       // 【改】logo 路径
        alt="logo"
        style={{ width: '50px', height: '50px', margin: '15px' }}  // 【改】尺寸和margin
      />
      <div style={{ display: 'flex', gap: '20px', marginRight: '20px', fontSize: '16px' }}>
        {/* 【改】链接文字和路径，小屏显示缩写 */}
        <Link to="/"      style={{ color: '#333', textDecoration: 'none' }}>{isSmall ? 'H'  : 'Home'  }</Link>
        <Link to="/game1" style={{ color: '#333', textDecoration: 'none' }}>{isSmall ? 'G1' : 'Game1' }</Link>
        <Link to="/game2" style={{ color: '#333', textDecoration: 'none' }}>{isSmall ? 'G2' : 'Game2' }</Link>
        <Link to="/game3" style={{ color: '#333', textDecoration: 'none' }}>{isSmall ? 'G3' : 'Game3' }</Link>
      </div>
    </nav>
  );
}
// ----------------------------------------------------------------


// ----------------------------------------------------------------
// [方案B] 底部导航栏（21T3）
// 不用时删掉这整个 function Navbar 到下一个 // -------- 之间的内容
// ----------------------------------------------------------------
// function Navbar({ windowWidth }) {
//   const isSmall = windowWidth <= 800;     // 【改】断点数值
//
//   return (
//     <nav style={{
//       position: 'fixed',
//       bottom: 0,
//       left: 0,
//       width: '100%',
//       height: isSmall ? '80px' : '100px',  // 【改】两个断点的高度
//       backgroundColor: '#333',             // 【改】背景色
//       border: '1px solid #fff',            // 【改】边框，没有就删这行
//       padding: '0 10%',                    // 【改】水平内边距
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-around',
//       zIndex: 1000,
//       boxSizing: 'border-box',
//     }}>
//       <img src="https://placehold.co/20x20" alt="logo"
//         style={{ width: '20px', height: '20px' }} />   {/* 【改】尺寸 */}
//       <Link to="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>
//         {isSmall ? 'Da' : 'Dashboard'}    {/* 【改】文字和缩写 */}
//       </Link>
//       <Link to="/game/math"    style={{ color: '#fff', textDecoration: 'none' }}>
//         {isSmall ? 'Ma' : 'Math'}
//       </Link>
//       <Link to="/game/connect" style={{ color: '#fff', textDecoration: 'none' }}>
//         {isSmall ? 'Co' : 'Connect 4'}
//       </Link>
//       <Link to="/game/memory"  style={{ color: '#fff', textDecoration: 'none' }}>
//         {isSmall ? 'Me' : 'Memorisation'}
//       </Link>
//     </nav>
//   );
// }
// ----------------------------------------------------------------


// ----------------------------------------------------------------
// [方案C] 右侧边栏（22T1, 24T1）
// 不用时删掉这整个 function Navbar 到下一个 // -------- 之间的内容
// ----------------------------------------------------------------
// function Navbar({ windowWidth }) {
//   const isSmall = windowWidth <= 800;   // 【改】断点数值
//   const isMid   = windowWidth <= 1400 && windowWidth > 800;  // 【改】第二断点
//
//   const width = isSmall ? 30 : isMid ? 60 : 100;  // 【改】三个断点的宽度
//
//   return (
//     <nav style={{
//       position: 'fixed',
//       top: 0,
//       right: 0,
//       width: `${width}px`,
//       height: '100vh',
//       backgroundColor: '#eee',           // 【改】背景色
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       zIndex: 1000,
//     }}>
//       <img
//         src="https://placehold.co/50x50"  // 【改】logo 路径
//         alt="logo"
//         style={{
//           width: '50px', height: '50px',
//           margin: '15px 0',              // 【改】margin（只有上下）
//           display: isSmall ? 'none' : 'block',  // 小屏隐藏logo，不需要就删这行
//         }}
//       />
//       <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '16px' }}>
//         {/* 【改】链接文字、缩写和路径 */}
//         <Link to="/home"       style={{ color: '#333', textDecoration: 'none' }}>{isSmall || isMid ? 'H'  : 'Home'      }</Link>
//         <Link to="/operations" style={{ color: '#333', textDecoration: 'none' }}>{isSmall || isMid ? 'Op' : 'Operations'}</Link>
//         <Link to="/memory"     style={{ color: '#333', textDecoration: 'none' }}>{isSmall || isMid ? 'Me' : 'Memory'    }</Link>
//         <Link to="/space"      style={{ color: '#333', textDecoration: 'none' }}>{isSmall || isMid ? 'S'  : 'Space'     }</Link>
//       </div>
//     </nav>
//   );
// }
// ----------------------------------------------------------------



// ================================================================
// FOOTER - 三选一
// ================================================================

// ----------------------------------------------------------------
// [方案A] 普通 footer，不固定，跟着页面走（20年sample, 23T1, 22T1, 24T1 等多数）
// ----------------------------------------------------------------
function Footer() {
  return (
    <div style={{
      height: '50px',              // 【改】高度
      backgroundColor: '#999999', // 【改】背景色
      width: '100%',
    }} />
  );
}
// ----------------------------------------------------------------


// ----------------------------------------------------------------
// [方案B] 固定在底部的 footer，且宽度要减去右侧边栏（24T1 的 footer）
// 不用时删掉
// ----------------------------------------------------------------
// function Footer({ sidebarWidth }) {
//   return (
//     <div style={{
//       position: 'fixed',
//       bottom: 0,
//       left: 0,
//       height: '50px',                                  // 【改】高度
//       width: `calc(100vw - ${sidebarWidth}px)`,        // 减去侧边栏宽度
//       backgroundColor: '#999',                         // 【改】背景色
//     }} />
//   );
// }
// ----------------------------------------------------------------


// ----------------------------------------------------------------
// [方案C] 没有 footer（25T1）
// 不用时删掉，同时删掉 App 里的 <Footer /> 那行
// ----------------------------------------------------------------
// function Footer() { return null; }
// ----------------------------------------------------------------



// ================================================================
// DASHBOARD
// ================================================================

function Dashboard({ score, setScore, initialScore }) {
  const location = useLocation();

  // 第一次打开，localStorage 为空时用 fetch 的值初始化
  useEffect(() => {
    if (initialScore !== null && localStorage.getItem('examScore') === null) {
      setScore(initialScore);
      localStorage.setItem('examScore', String(initialScore));
    }
  }, [initialScore]);

  // -------------------------------------------------------
  // 分数到0时弹窗 - 只在 Dashboard 页触发（24T1的逻辑）
  // 不需要就删掉这整个 useEffect
  // -------------------------------------------------------
  // useEffect(() => {
  //   if (score <= 0 && initialScore !== null) {
  //     alert("Congratulations!");           // 【改】弹窗文字
  //     setScore(initialScore);
  //     localStorage.setItem('examScore', String(initialScore));
  //   }
  // }, [location]);
  // -------------------------------------------------------

  function handleReset() {
    setScore(initialScore);
    localStorage.setItem('examScore', String(initialScore));
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: 'calc(100vh - 130px)',  // 【改】减去 navbar + footer 的总高度
      gap: '10px',
    }}>

      {/* 【改】第1行提示文字，没有就删这个 <p> */}
      <p style={{ color: 'red', fontSize: '2em' }}>   {/* 【改】颜色和字体大小 */}
        Please choose an option from the navbar.       {/* 【改】文字内容 */}
      </p>

      {/* 第2行：分数 */}
      <p style={{ color: 'black', fontSize: '1.5em' }}>  {/* 【改】颜色和字体大小 */}
        Games won: {score}          {/* 【改】"Games won" 或 "Games left to win" */}
        {/* reset 按钮放在分数同一行时用这个，否则删掉 */}
        <button onClick={handleReset} style={{ marginLeft: '10px' }}>(reset)</button>
      </p>

      {/* 【可选】第3行：独立的 reset 按钮（25T1），不需要就删掉这个 <button> */}
      {/* <button onClick={handleReset} style={{ color: 'brown', fontSize: '3em', background: 'none', border: 'none', cursor: 'pointer' }}>
        (reset)
      </button> */}

    </div>
  );
}



// ================================================================
// 游戏组件 - 考试时在这里填写游戏代码
// ================================================================

// 每个游戏赢了之后调用 handleWin()
// 根据题目选择分数方向：
//   赢了 +1（多数年）→ newScore = score + 1
//   赢了 -1（24T1/25T1）→ newScore = score - 1

function Game1({ score, setScore, initialScore }) {

  function handleWin() {
    const newScore = score + 1;                          // 【改】+1 或 -1
    setScore(newScore);
    localStorage.setItem('examScore', String(newScore));

    // 分数到0时在游戏页弹窗（25T1的逻辑），不需要就删掉下面4行
    // if (newScore <= 0) {
    //   alert("Congratulations! You've won!");           // 【改】弹窗文字
    //   setScore(initialScore);
    //   localStorage.setItem('examScore', String(initialScore));
    // }
  }

  return (
    <div>
      {/* 在这里写游戏代码 */}
    </div>
  );
}

function Game2({ score, setScore, initialScore }) {
  function handleWin() {
    const newScore = score + 1;                          // 【改】+1 或 -1
    setScore(newScore);
    localStorage.setItem('examScore', String(newScore));
  }
  return <div>{/* 在这里写游戏代码 */}</div>;
}

function Game3({ score, setScore, initialScore }) {
  function handleWin() {
    const newScore = score + 1;                          // 【改】+1 或 -1
    setScore(newScore);
    localStorage.setItem('examScore', String(newScore));
  }
  return <div>{/* 在这里写游戏代码 */}</div>;
}



// ================================================================
// App 根组件
// ================================================================

function App() {
  const [score, setScore] = useState(
    localStorage.getItem('examScore') !== null
      ? parseInt(localStorage.getItem('examScore'))
      : 0
  );
  const [initialScore, setInitialScore] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // 监听屏幕宽度变化
  useEffect(() => {
    function handleResize() { setWindowWidth(window.innerWidth); }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // fetch 初始分数
  useEffect(() => {
    fetch('https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json')  // 【改】URL
      .then(res => res.json())
      .then(data => setInitialScore(data.score))   // 【改】字段名，看题目给的 JSON 格式
      .catch(() => setInitialScore(5));
  }, []);

  const isSmall = windowWidth <= 800;
  const isMid   = windowWidth <= 1400 && windowWidth > 800;

  // ----------------------------------------------------------------
  // 【三选一】根据导航栏类型选对应的 mainStyle，删掉另外两个
  // ----------------------------------------------------------------

  // [方案A] 顶部导航（Navbar A）
  // paddingTop = navbar 高度（和 Navbar 组件里的高度保持一致）
  // paddingBottom = footer 高度，没有 footer 改成 0
  const mainStyle = {
    paddingTop:    isSmall ? '60px' : '80px',  // 【改】小屏/大屏 navbar 高度
    paddingBottom: '50px',                     // 【改】footer 高度，无 footer 改成 0
    minHeight: '100vh',
    boxSizing: 'border-box',
  };

  // [方案B] 底部导航（Navbar B）
  // paddingBottom = navbar 高度（和 Navbar 组件里的高度保持一致）
  // const mainStyle = {
  //   paddingTop:    0,
  //   paddingBottom: isSmall ? '80px' : '100px',  // 【改】小屏/大屏 navbar 高度
  //   minHeight: '100vh',
  //   boxSizing: 'border-box',
  // };

  // [方案C] 右侧边栏（Navbar C）
  // paddingRight = 侧边栏宽度（和 Navbar 组件里的 width 保持一致）
  // paddingBottom = footer 高度，没有 footer 改成 0
  // const sidebarWidth = isSmall ? 30 : isMid ? 60 : 100; // 【改】三个断点的宽度
  // const mainStyle = {
  //   paddingTop:    0,
  //   paddingRight:  `${sidebarWidth}px`,            // 侧边栏宽度
  //   paddingBottom: '50px',                         // 【改】footer 高度，无 footer 改成 0
  //   minHeight: '100vh',
  //   boxSizing: 'border-box',
  // };

  // ----------------------------------------------------------------

  const sharedProps = { score, setScore, initialScore };

  return (
    <BrowserRouter>
      <Navbar windowWidth={windowWidth} />

      <main style={mainStyle}>
        <Routes>
          {/* 【改】路由路径对应题目要求 */}
          <Route path="/"      element={<Dashboard {...sharedProps} />} />
          <Route path="/game1" element={<Game1     {...sharedProps} />} />
          <Route path="/game2" element={<Game2     {...sharedProps} />} />
          <Route path="/game3" element={<Game3     {...sharedProps} />} />
        </Routes>
      </main>

      {/* 方案A footer 直接用 <Footer /> */}
      <Footer />
      {/* 方案B footer 传入侧边栏宽度：<Footer sidebarWidth={sidebarWidth} /> */}
      {/* 方案C（无footer）：删掉这整行 */}

    </BrowserRouter>
  );
}

export default App;
