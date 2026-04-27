<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Donut Royale - Demo Casino</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
  <style>
    *{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{min-height:100vh;background:#070c16;color:#fff;font-family:'Plus Jakarta Sans',Arial,sans-serif;overflow-x:hidden}button,input,a{font:inherit}button{border:0;cursor:pointer;color:inherit}.material-symbols-outlined{font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24;user-select:none}.mini-menu{position:fixed;left:0;top:0;width:64px;height:64px;background:#171722;border-right:1px solid rgba(255,255,255,.06);display:grid;place-items:center;z-index:60;color:#9fb0ba}.sidebar{position:fixed;left:0;top:64px;width:64px;height:calc(100vh - 64px);background:#171722;border-right:1px solid rgba(255,255,255,.06);z-index:55;display:flex;flex-direction:column;transition:.22s;overflow:hidden}.sidebar:hover{width:220px;box-shadow:10px 0 30px rgba(0,0,0,.25)}.side-nav{flex:1;overflow:auto;padding:8px;scrollbar-width:none}.side-link{position:relative;display:flex;align-items:center;height:40px;padding:0 10px;gap:14px;border-radius:8px;color:#9fb0ba;text-decoration:none;white-space:nowrap;overflow:hidden;transition:.12s;background:transparent;width:100%;text-align:left}.side-link:hover,.side-link.active{background:#202232;color:#fff}.side-link .material-symbols-outlined{font-size:22px;flex:0 0 28px;width:28px;display:grid;place-items:center}.side-text{font-weight:700;font-size:13px;color:#e6edf2;opacity:0;max-width:0;overflow:hidden;transition:.18s}.sidebar:hover .side-text{opacity:1;max-width:150px}.divider{margin:8px 0;border-top:1px solid rgba(255,255,255,.06)}.discord{height:50px;border-top:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:12px;padding:0 21px;color:#9fb0ba;text-decoration:none;font-size:13px;font-weight:700}.layout{margin-left:64px;margin-right:320px;min-height:100vh;display:flex;flex-direction:column;transition:.3s}.header{height:64px;background:#0b0e16;border-bottom:1px solid rgba(255,255,255,.06);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 18px;position:sticky;top:0;z-index:45}.logo{text-decoration:none;font-weight:900;font-size:21px;letter-spacing:.02em}.logo .donut{color:#fff}.logo .royale{color:#4b85ea}.balance-pill{height:42px;background:#101827;border:1px solid rgba(255,255,255,.08);border-radius:12px;display:flex;align-items:center;overflow:hidden}.coin{height:100%;width:42px;background:#132235;display:grid;place-items:center;color:#60a5fa}.amt{padding:0 12px;font-weight:900;color:#e6edf2}.unit{color:#7a8a94;margin-right:2px}.deposit{height:42px;width:42px;background:#128de4;color:#fff;display:grid;place-items:center;text-decoration:none}.header-right{display:flex;justify-content:flex-end;gap:10px}.notif,.login{height:38px;border-radius:10px;background:#111827;border:1px solid rgba(255,255,255,.07);display:flex;align-items:center;gap:7px;padding:0 12px;color:#dce7ef;text-decoration:none;font-size:13px;font-weight:800}.login{background:#128de4;border-color:#128de4}.main{flex:1;padding:20px;overflow:auto}.hero{display:grid;grid-template-columns:1.25fr .75fr;gap:16px;margin-bottom:18px}.card{background:#0d1522;border:1px solid rgba(255,255,255,.06);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.18);overflow:hidden}.hero-big{min-height:230px;padding:28px;position:relative;background:radial-gradient(circle at right,#128de455,transparent 38%),linear-gradient(135deg,#101927,#0d1522)}.badge{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(75,133,234,.22);background:rgba(18,141,228,.12);color:#60a5fa;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:800;margin-bottom:14px}.hero h1{font-size:48px;line-height:.98;margin-bottom:12px;letter-spacing:-.04em}.hero p,.muted{color:#7a8a94;line-height:1.55}.hero-actions{display:flex;gap:10px;margin-top:20px;flex-wrap:wrap}.btn{height:42px;border-radius:10px;padding:0 16px;font-weight:900;background:#1b2434;color:#fff;border:1px solid rgba(255,255,255,.06)}.btn-blue{background:#128de4;border-color:#128de4}.btn-green{background:#16a34a;border-color:#16a34a}.btn:disabled{opacity:.45;cursor:not-allowed}.hero-emoji{position:absolute;right:24px;bottom:10px;font-size:110px;opacity:.16}.promo-stack{display:grid;gap:16px}.promo{padding:18px;position:relative;min-height:107px}.promo h3{font-size:18px;margin-bottom:6px}.promo .material-symbols-outlined{position:absolute;right:16px;bottom:14px;color:#128de4;font-size:42px;opacity:.55}.section-head{display:flex;align-items:center;justify-content:space-between;margin:22px 0 12px}.section-head h2{font-size:20px}.games-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.game-tile{min-height:135px;text-align:left;padding:16px;background:#0d1522;border:1px solid rgba(255,255,255,.06);border-radius:14px;transition:.14s}.game-tile:hover,.game-tile.active{transform:translateY(-2px);border-color:rgba(18,141,228,.55);background:#101b2c}.tile-icon{width:46px;height:46px;border-radius:13px;background:#101827;display:grid;place-items:center;margin-bottom:12px;color:#60a5fa}.tile-icon .material-symbols-outlined{font-size:27px}.game-tile b{display:block;font-size:15px;margin-bottom:4px}.game-tile small{color:#7a8a94;font-weight:700}.game-shell{margin-top:16px;padding:18px}.game{display:none}.game.active{display:block;animation:fade .18s ease}@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.game-title{display:flex;align-items:center;gap:12px;margin-bottom:16px}.dice-layout{display:grid;grid-template-columns:330px 1fr;gap:14px}.dice-controls{background:#111c2b;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:14px;min-height:560px;display:flex;flex-direction:column}.dice-tabs{display:grid;grid-template-columns:1fr 1fr;background:#08111d;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:4px;margin-bottom:20px}.dice-tab{height:44px;border-radius:8px;background:transparent;font-weight:900;color:#7a8a94}.dice-tab.active{background:#22c55e;color:#fff}.dice-field{margin-bottom:16px}.dice-label{display:block;color:#5f8cc9;font-size:13px;font-weight:800;margin-bottom:8px}.dice-input-row{height:56px;background:#0b1422;border:1px solid #26384d;border-radius:11px;display:flex;align-items:center;padding:0 10px;gap:8px}.dice-input-row input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#fff;font-size:24px;font-weight:900}.coin-dot{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:#22c55e;color:#06220f;font-size:12px;font-weight:900}.dice-small-btn{height:31px;border-radius:8px;background:#162438;border:1px solid rgba(255,255,255,.05);padding:0 10px;color:#22c55e;font-size:12px;font-weight:900}.dice-roll-btn{height:56px;border-radius:13px;background:#22c55e;color:#fff;font-size:18px;font-weight:900;margin-top:4px}.fair-btn{margin-top:auto;height:48px;border-radius:11px;background:#17283d;border:1px solid rgba(255,255,255,.06);font-weight:900}.dice-stage{background:#07101d;border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:28px;min-height:490px;display:flex;flex-direction:column;align-items:center;justify-content:center}.dice-status{font-size:22px;font-weight:900;margin-bottom:18px}.dice-cube{width:125px;height:125px;border-radius:26px;background:linear-gradient(145deg,#fff,#bfc7d1);box-shadow:0 28px 80px rgba(0,0,0,.45),inset -12px -12px 22px rgba(0,0,0,.2);display:grid;place-items:center;color:#111827;font-size:64px;transition:.45s}.dice-cube.rolling{animation:diceShake .65s ease infinite}@keyframes diceShake{0%{transform:rotate(-8deg) translateY(0)}50%{transform:rotate(10deg) translateY(-12px)}100%{transform:rotate(-8deg) translateY(0)}}.dice-roll-number{font-size:54px;font-weight:900;color:#22c55e;margin-top:18px}.dice-roll-number.lost{color:#ef4444}.dice-under{color:#a9b6c8;font-weight:700;margin-bottom:12px}.dice-slider-wrap{width:min(540px,100%);margin-top:10px}.dice-scale{display:flex;justify-content:space-between;font-weight:900;margin-bottom:8px}.dice-bar{position:relative;height:21px;border-radius:999px;background:linear-gradient(90deg,#ef4444 0%,#ef4444 var(--cut),#22c55e var(--cut),#22c55e 100%)}.dice-thumb{position:absolute;top:50%;left:var(--cut);transform:translate(-50%,-50%);width:40px;height:40px;border-radius:9px;background:#2f80ed;box-shadow:0 0 25px rgba(47,128,237,.6);display:grid;place-items:center;font-weight:900}.dice-real-slider{width:100%;margin-top:16px;accent-color:#2f80ed}.dice-stats{width:min(540px,100%);display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#22334a;border:1px solid rgba(255,255,255,.06);border-radius:13px;overflow:hidden;margin-top:22px}.dice-stat{background:#111c2b;padding:16px;text-align:center}.dice-stat small{display:block;color:#7a8a94;text-transform:uppercase;letter-spacing:.12em;font-size:10px;font-weight:900;margin-bottom:6px}.dice-stat b{font-size:21px}.dice-stat .green{color:#22c55e}.recent-rolls{margin-top:12px;padding:15px;background:#0d1522;border:1px solid rgba(255,255,255,.06);border-radius:16px}.recent-rolls h3{margin-bottom:10px}.roll-table{width:100%;border-collapse:collapse;font-size:13px}.roll-table th,.roll-table td{padding:9px;border-bottom:1px solid rgba(255,255,255,.06);text-align:left}.roll-table th{color:#7a8a94;font-size:11px}.roll-win{color:#22c55e;font-weight:900}.roll-loss{color:#ef4444;font-weight:900}@media(max-width:900px){.dice-layout{grid-template-columns:1fr}.dice-controls{min-height:auto}.dice-stage{min-height:420px}.dice-stats{grid-template-columns:1fr}}.game-title .big-icon{width:48px;height:48px;border-radius:14px;background:rgba(18,141,228,.12);display:grid;place-items:center;color:#60a5fa}.game-title h2{font-size:24px}.betbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#09111d;border:1px solid rgba(255,255,255,.06);border-radius:14px;padding:10px;margin-bottom:16px}.betbar input{width:112px;height:38px;background:#070c16;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:0 10px;color:#fff;outline:none}.result{margin-top:14px;background:#09111d;border:1px solid rgba(255,255,255,.06);border-radius:12px;padding:12px;color:#c7e4ff;font-size:14px}.cards{display:flex;gap:8px;min-height:88px;flex-wrap:wrap;margin:8px 0 16px}.card-face{width:58px;height:82px;border-radius:12px;background:#fff;color:#111827;display:grid;place-items:center;font-weight:900;font-size:18px}.red{color:#dc2626}.mines-board{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;max-width:430px}.mine-cell{aspect-ratio:1;border-radius:12px;background:#101827;border:1px solid rgba(255,255,255,.07);font-size:23px}.mine-cell.good{background:#047857}.mine-cell.bad{background:#be123c}.roulette-wheel{width:175px;height:175px;margin:18px auto;border-radius:50%;border:8px solid #142238;background:conic-gradient(#070c16,#128de4,#070c16,#f8fafc,#070c16,#2563eb,#070c16);display:grid;place-items:center}.roulette-inner{width:90px;height:90px;background:#070c16;border-radius:50%;display:grid;place-items:center;font-size:35px;font-weight:900}.spin{animation:spin .85s ease}@keyframes spin{to{transform:rotate(1080deg)}}.crash-box{height:210px;position:relative;overflow:hidden;background:#08111e;border:1px solid rgba(255,255,255,.06);border-radius:14px}.rocket{position:absolute;left:28px;bottom:28px;font-size:50px;transition:1.8s linear}.rocket.fly{transform:translate(260px,-112px)}.mult{position:absolute;right:20px;top:18px;font-size:46px;font-weight:900;color:#60a5fa}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.feature{padding:16px}.feature h3{font-size:16px;margin-bottom:6px}.chat{position:fixed;right:0;top:0;width:320px;height:100vh;background:#0b0e16;border-left:1px solid rgba(255,255,255,.05);z-index:40;display:flex;flex-direction:column}.chat-head{padding:16px;border-bottom:1px solid rgba(255,255,255,.05);display:flex;align-items:center;justify-content:space-between}.chat-title{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:900}.online{display:flex;align-items:center;gap:7px;padding:4px 8px;background:rgba(34,197,94,.1);border-radius:999px;color:#22c55e;font-size:10px;font-weight:900}.dot{width:6px;height:6px;border-radius:50%;background:#22c55e;box-shadow:0 0 10px #22c55e}.chat-body{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:9px}.chat-msg{background:#10131c;border:1px solid rgba(255,255,255,.05);border-radius:12px;padding:10px;font-size:12px}.chat-foot{padding:14px;background:#10131c;border-top:1px solid rgba(255,255,255,.05)}.chat-input{width:100%;height:44px;background:#070c16;border:1px solid rgba(255,255,255,.08);border-radius:12px;color:#fff;padding:0 12px;outline:none}.mobile-nav{display:none}.livebets{margin-top:12px;display:grid;gap:8px}.livebets div{display:flex;justify-content:space-between;gap:10px;background:#09111d;border:1px solid rgba(255,255,255,.05);border-radius:12px;padding:10px;font-size:12px}.livebets b{font-size:12px}.win{color:#22c55e}.loss{color:#f87171}.leader-row{display:flex;justify-content:space-between;background:#09111d;border:1px solid rgba(255,255,255,.05);border-radius:12px;padding:10px;font-size:12px;margin-top:8px}.leader-row span{color:#60a5fa;font-weight:900}@media(max-width:1180px){.layout{margin-right:0}.chat{display:none}.hero{grid-template-columns:1fr}.games-grid,.features{grid-template-columns:repeat(2,1fr)}}@media(max-width:760px){.mini-menu,.sidebar{display:none}.layout{margin-left:0}.header{grid-template-columns:1fr auto;gap:10px}.header-center{display:none}.logo{font-size:18px}.main{padding:14px 14px 78px}.hero h1{font-size:36px}.games-grid,.features{grid-template-columns:1fr}.mobile-nav{position:fixed;bottom:0;left:0;right:0;height:64px;background:#171722;border-top:1px solid rgba(255,255,255,.06);z-index:70;display:flex;justify-content:space-around;align-items:center}.mobile-nav button{background:transparent;color:#9fb0ba;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;font-weight:800}.mobile-nav button.active{color:#4b85ea}.mobile-nav .material-symbols-outlined{font-size:22px}.promo-stack{grid-template-columns:1fr}.rocket.fly{transform:translate(170px,-105px)}}
  </style>
</head>
<body>
  <div class="mini-menu"><span class="material-symbols-outlined">menu</span></div>
  <aside class="sidebar">
    <nav class="side-nav">
      <button class="side-link active" data-game="dice" onclick="openGame('dice',this)"><span class="material-symbols-outlined">casino</span><span class="side-text">Dice</span></button>
      <button class="side-link" data-game="crash" onclick="openGame('crash',this)"><span class="material-symbols-outlined">rocket_launch</span><span class="side-text">Crash</span></button>
      <button class="side-link" data-game="mines" onclick="openGame('mines',this)"><span class="material-symbols-outlined">grid_view</span><span class="side-text">Mines</span></button>
      <button class="side-link" data-game="blackjack" onclick="openGame('blackjack',this)"><span class="material-symbols-outlined">playing_cards</span><span class="side-text">Blackjack</span></button>
      <button class="side-link" data-game="roulette" onclick="openGame('roulette',this)"><span class="material-symbols-outlined">motion_photos_on</span><span class="side-text">Roulette</span></button>
      <button class="side-link" data-game="coinflip" onclick="openGame('coinflip',this)"><span class="material-symbols-outlined">paid</span><span class="side-text">Coinflip</span></button>
      <button class="side-link" data-game="plinko" onclick="openGame('plinko',this)"><span class="material-symbols-outlined">stream</span><span class="side-text">Plinko</span></button>
      <div class="divider"></div>
      <button class="side-link" onclick="scrollToId('live-section')"><span class="material-symbols-outlined">bolt</span><span class="side-text">Live Bets</span></button>
      <button class="side-link" onclick="scrollToId('rewards')"><span class="material-symbols-outlined">redeem</span><span class="side-text">Daily Rewards</span></button>
      <button class="side-link" onclick="scrollToId('verify')"><span class="material-symbols-outlined">verified_user</span><span class="side-text">Verify</span></button>
    </nav>
    <a class="discord" href="#"><span style="font-size:22px">💬</span><span class="side-text">Join Discord</span></a>
  </aside>

  <div class="layout">
    <header class="header">
      <div class="header-left"><a class="logo" href="#"><span class="donut">DONUT</span><span class="royale">ROYALE</span></a></div>
      <div class="header-center"><div class="balance-pill"><div class="coin"><span class="material-symbols-outlined">credit_card</span></div><div class="amt"><span class="unit">🍩</span><span id="balance">2500.00</span></div><button class="deposit" onclick="resetBalance()"><span class="material-symbols-outlined">add</span></button></div></div>
      <div class="header-right"><button class="notif"><span class="material-symbols-outlined">notifications</span></button><button class="login"><span class="material-symbols-outlined" style="font-size:18px">person</span>Login</button></div>
    </header>

    <main class="main">
      <section class="hero">
        <div class="hero-big card">
          <div class="badge"><span class="material-symbols-outlined" style="font-size:16px">verified_user</span> Play-money demo only</div>
          <h1>Bet DonutSMP money. Spin. Win. Repeat.</h1>
          <p>A Donut-style casino website clone built with plain HTML, CSS, and JavaScript. No real deposits, withdrawals, gambling, or cash prizes.</p>
          <div class="hero-actions"><button class="btn btn-blue" onclick="openGame('crash')">Play Crash</button><button class="btn" onclick="openGame('mines')">Try Mines</button><button class="btn btn-green" onclick="resetBalance()">Claim DonutSMP money</button></div>
          <div class="hero-emoji">🍩</div>
        </div>
        <div class="promo-stack">
          <div class="promo card"><h3>Daily Rewards</h3><p>Reset your wallet any time for free DonutSMP money.</p><span class="material-symbols-outlined">redeem</span></div>
          <div class="promo card"><h3>Referral Bonus</h3><p>Mock referral panel for a realistic layout feel.</p><span class="material-symbols-outlined">group_add</span></div>
        </div>
      </section>

      <div class="section-head"><h2>Games</h2><span class="muted">Frontend demo collection</span></div>
      <section class="games-grid">
        <button class="game-tile active" data-game="dice" onclick="openGame('dice',this)"><div class="tile-icon"><span class="material-symbols-outlined">casino</span></div><b>Dice</b><small>Simple roll game</small></button>
        <button class="game-tile" data-game="crash" onclick="openGame('crash',this)"><div class="tile-icon"><span class="material-symbols-outlined">rocket_launch</span></div><b>Crash</b><small>Cash out multiplier</small></button>
        <button class="game-tile" data-game="mines" onclick="openGame('mines',this)"><div class="tile-icon"><span class="material-symbols-outlined">grid_view</span></div><b>Mines</b><small>Avoid bombs</small></button>
        <button class="game-tile" data-game="blackjack" onclick="openGame('blackjack',this)"><div class="tile-icon"><span class="material-symbols-outlined">playing_cards</span></div><b>Blackjack</b><small>Beat dealer</small></button>
        <button class="game-tile" data-game="roulette" onclick="openGame('roulette',this)"><div class="tile-icon"><span class="material-symbols-outlined">motion_photos_on</span></div><b>Roulette</b><small>Spin wheel</small></button>
        <button class="game-tile" data-game="coinflip" onclick="openGame('coinflip',this)"><div class="tile-icon"><span class="material-symbols-outlined">paid</span></div><b>Coinflip</b><small>Heads or tails</small></button>
        <button class="game-tile" data-game="plinko" onclick="openGame('plinko',this)"><div class="tile-icon"><span class="material-symbols-outlined">stream</span></div><b>Plinko</b><small>Drop the ball</small></button>
        <button class="game-tile" onclick="scrollToId('rewards')"><div class="tile-icon"><span class="material-symbols-outlined">redeem</span></div><b>Rewards</b><small>Claim DonutSMP money</small></button>
      </section>

      <section class="game-shell card" id="gameArea">
        <div id="dice" class="game active">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">casino</span></div><div><h2>Dice</h2><p class="muted">Roll the dice and beat the target.</p></div></div>
          <div class="dice-layout">
            <aside class="dice-controls">
              <div class="dice-tabs"><button class="dice-tab active">Manual</button><button class="dice-tab">Auto</button></div>
              <div class="dice-field"><label class="dice-label">Bet Amount</label><div class="dice-input-row"><span class="coin-dot">🍩</span><input id="diceBet" type="number" value="1000" min="1"><button class="dice-small-btn" onclick="halfDiceBet()">1/2</button><button class="dice-small-btn" onclick="doubleDiceBet()">x2</button></div></div>
              <div class="dice-field"><label class="dice-label">Win Chance</label><div class="dice-input-row"><input id="diceChance" type="number" value="50.00" min="1" max="95" step="0.01" oninput="updateDiceSettings()"><span style="font-weight:900">%</span><button class="dice-small-btn" onclick="setDiceChance(Number(diceChance.value)/2)">1/2</button><button class="dice-small-btn" onclick="setDiceChance(Number(diceChance.value)*2)">2x</button></div></div>
              <div class="dice-field"><label class="dice-label">Payout on Win</label><div style="font-size:24px;font-weight:900;color:#22c55e"><span id="dicePayoutSide">2.00</span>x</div></div>
              <div class="dice-field"><div class="dice-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><div class="dice-bar" id="diceBarMini" style="--cut:50%"><div class="dice-thumb">|||</div></div><input class="dice-real-slider" id="diceTargetSlider" type="range" min="1" max="95" step="0.01" value="50" oninput="sliderDiceChange()"></div>
              <button class="dice-roll-btn" onclick="rollDice()">Roll Dice</button>
              <button class="fair-btn"><span class="material-symbols-outlined" style="font-size:16px;vertical-align:middle">verified_user</span> Provably Fair</button>
            </aside>
            <section>
              <div class="dice-stage"><div class="dice-status" id="diceStatus">Ready</div><div class="dice-cube" id="diceCube">⚂</div><div class="dice-roll-number" id="diceRollNumber">50.00</div><div class="dice-under" id="diceRuleText">Roll over 50.00 to win</div><div class="dice-slider-wrap"><div class="dice-scale"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><div class="dice-bar" id="diceBar" style="--cut:50%"><div class="dice-thumb">|||</div></div></div><div class="dice-stats"><div class="dice-stat"><small>Roll Over</small><b id="diceTargetText">50.00</b></div><div class="dice-stat"><small>Win Chance</small><b class="green"><span id="diceChanceText">50.00</span>%</b></div><div class="dice-stat"><small>Payout</small><b class="green"><span id="dicePayoutText">2.00</span>x</b></div></div></div>
              <div class="recent-rolls"><h3>Recent Rolls</h3><table class="roll-table"><thead><tr><th>Player</th><th>Bet</th><th>Target</th><th>Roll</th><th>Result</th><th>Payout</th></tr></thead><tbody id="diceRecent"><tr><td>DonutKing</td><td>1.00K</td><td>&gt; 50.00</td><td class="roll-win">82.31</td><td class="roll-win">Won</td><td class="roll-win">+2.00K</td></tr></tbody></table></div>
            </section>
          </div>
        </div>

        <div id="crash" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">rocket_launch</span></div><div><h2>Crash</h2><p class="muted">Cash out before the multiplier crashes.</p></div></div>
          <div class="betbar">Bet <input id="crashBet" type="number" value="100" min="1"></div>
          <div class="crash-box"><div id="rocket" class="rocket">🚀</div><div id="crashMult" class="mult">1.00x</div></div><br>
          <button class="btn btn-blue" onclick="startCrash()">Launch</button> <button class="btn" onclick="cashCrash()">Cash Out</button>
          <div id="crashResult" class="result">Ready to launch.</div>
        </div>

        <div id="mines" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">grid_view</span></div><div><h2>Mines</h2><p class="muted">Reveal gems and cash out before hitting a mine.</p></div></div>
          <div class="betbar">Bet <input id="minesBet" type="number" value="100" min="1"> Mines <input id="mineCount" type="number" value="3" min="1" max="10"></div>
          <div id="minesBoard" class="mines-board"></div><br>
          <button class="btn btn-blue" onclick="startMines()">Start</button> <button class="btn" onclick="cashMines()">Cash Out</button>
          <div id="minesResult" class="result">Start, reveal gems, then cash out.</div>
        </div>

        <div id="blackjack" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">playing_cards</span></div><div><h2>Blackjack</h2><p class="muted">Beat the dealer without going over 21.</p></div></div>
          <div class="betbar">Bet <input id="bjBet" type="number" value="100" min="1"><button class="btn" onclick="quickBet('bjBet',25)">25</button><button class="btn" onclick="quickBet('bjBet',100)">100</button><button class="btn" onclick="quickBet('bjBet',250)">250</button></div>
          <p class="muted">Dealer: <span id="dealerScore">0</span></p><div id="dealerCards" class="cards"></div>
          <p class="muted">You: <span id="playerScore">0</span></p><div id="playerCards" class="cards"></div>
          <button class="btn btn-blue" onclick="dealBlackjack()">Deal</button> <button class="btn" id="hitBtn" onclick="hitBlackjack()" disabled>Hit</button> <button class="btn" id="standBtn" onclick="standBlackjack()" disabled>Stand</button>
          <div id="bjResult" class="result">Place a bet and deal.</div>
        </div>

        <div id="roulette" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">motion_photos_on</span></div><div><h2>Roulette</h2><p class="muted">Pick red, black, odd, even, or exact number.</p></div></div>
          <div class="betbar">Bet <input id="rouletteBet" type="number" value="100" min="1"><button class="btn" onclick="setRoulette('red')">Red</button><button class="btn" onclick="setRoulette('black')">Black</button><button class="btn" onclick="setRoulette('odd')">Odd</button><button class="btn" onclick="setRoulette('even')">Even</button><input type="number" min="0" max="36" placeholder="0-36" onchange="setRoulette(this.value)"></div>
          <div id="rouletteWheel" class="roulette-wheel"><div id="rouletteNumber" class="roulette-inner">🍩</div></div>
          <button class="btn btn-blue" onclick="spinRoulette()">Spin</button>
          <div id="rouletteResult" class="result">Selected: red</div>
        </div>

        <div id="coinflip" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">paid</span></div><div><h2>Coinflip</h2><p class="muted">Choose heads or tails for 2x.</p></div></div>
          <div class="betbar">Bet <input id="coinBet" type="number" value="100" min="1"></div>
          <button class="btn btn-blue" onclick="flipCoin('heads')">Heads</button> <button class="btn" onclick="flipCoin('tails')">Tails</button>
          <div id="coinResult" class="result">Pick a side.</div>
        </div>

        <div id="plinko" class="game">
          <div class="game-title"><div class="big-icon"><span class="material-symbols-outlined">stream</span></div><div><h2>Plinko</h2><p class="muted">Simple demo plinko payout.</p></div></div>
          <div class="betbar">Bet <input id="plinkoBet" type="number" value="100" min="1"></div>
          <button class="btn btn-blue" onclick="dropPlinko()">Drop Ball</button>
          <div id="plinkoResult" class="result">Drop to start.</div>
        </div>
      </section>

      <section id="verify" style="margin-top:20px">
        <div class="section-head"><h2>Site Features</h2><span class="muted">Static demo</span></div>
        <div class="features"><div class="feature card"><h3>Provably-Fair Style</h3><p class="muted">Mock verification area for design only.</p></div><div class="feature card"><h3>No Real Money</h3><p class="muted">No payments, deposits, withdrawals, or cash prizes.</p></div><div class="feature card"><h3>HTML CSS JS</h3><p class="muted">Runs as one index.html file in the browser.</p></div></div>
      </section>

      <section id="rewards" style="margin-top:20px">
        <div class="section-head"><h2>Daily Rewards</h2></div>
        <div class="features"><div class="feature card"><h3>Starter Bonus</h3><p class="muted">Click reset to refill DonutSMP money.</p></div><div class="feature card"><h3>Live Feed</h3><p class="muted">Bets and wins appear in the chat/sidebar panels.</p></div><div class="feature card"><h3>Clean Mobile</h3><p class="muted">Bottom nav appears on phone screens.</p></div></div>
      </section>

      <section id="live-section" style="margin-top:20px">
        <div class="section-head"><h2>Live Bets Preview</h2></div>
        <div class="card feature"><div id="livebets2" class="livebets"></div></div>
      </section>
    </main>
  </div>

  <aside class="chat">
    <div class="chat-head"><div class="chat-title">💬 Live Chat</div><div class="online"><span class="dot"></span><span>12 ONLINE</span></div></div>
    <div class="chat-body" id="chatBody"></div>
    <div class="chat-foot"><input class="chat-input" placeholder="Type a message..." onkeydown="sendChat(event)"></div>
  </aside>

  <nav class="mobile-nav">
    <button class="active" onclick="openGame('dice',this)"><span class="material-symbols-outlined">home</span>Home</button>
    <button onclick="openGame('mines',this)"><span class="material-symbols-outlined">grid_view</span>Mines</button>
    <button onclick="openGame('coinflip',this)"><span class="material-symbols-outlined">paid</span>Coinflip</button>
    <button onclick="scrollToId('verify')"><span class="material-symbols-outlined">person</span>Profile</button>
    <button onclick="resetBalance()"><span class="material-symbols-outlined">account_balance_wallet</span>Wallet</button>
  </nav>

  <script>
    let balance=2500,activity=[];const redNums=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
    function fmt(n){return Number(n).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}
    function updateBalance(){document.getElementById('balance').textContent=fmt(balance)}
    function addActivity(game,text,amount){activity.unshift({game,text,amount});activity=activity.slice(0,8);const html=activity.map(a=>`<div><span><b>🍩{a.game}</b><br>🍩{a.text}</span><span class="🍩{a.amount>0?'win':a.amount<0?'loss':''}">🍩{a.amount>0?'+':''}🍩{fmt(a.amount)}</span></div>`).join('');document.getElementById('activity').innerHTML=html;document.getElementById('livebets2').innerHTML=html}
    function spend(amount,game){amount=Math.max(1,Math.floor(Number(amount)||0));if(amount>balance){alert('Not enough DonutSMP money.');return false}balance-=amount;updateBalance();addActivity(game,'Bet placed',-amount);return true}
    function win(amount,game,text){amount=Math.floor(amount);balance+=amount;updateBalance();addActivity(game,text,amount)}
    function resetBalance(){balance=2500;activity=[];updateBalance();addActivity('System','Balance reset',2500)}
    function quickBet(id,amount){document.getElementById(id).value=amount}
    function scrollToId(id){document.getElementById(id).scrollIntoView({behavior:'smooth',block:'start'})}
    function openGame(id,btn){
      const game=document.getElementById(id);
      if(!game)return;
      document.querySelectorAll('.game').forEach(g=>g.classList.remove('active'));
      game.classList.add('active');
      document.querySelectorAll('.side-link,.game-tile,.mobile-nav button').forEach(b=>b.classList.remove('active'));
      document.querySelectorAll('[data-game="'+id+'"]').forEach(b=>b.classList.add('active'));
      if(btn)btn.classList.add('active');
      document.getElementById('gameArea').scrollIntoView({behavior:'smooth',block:'start'});
    }
    function sendChat(e){
      if(e.key !== 'Enter') return;
      const message = e.target.value.trim();
      if(!message) return;
      const safe = message.replace(/</g,'&lt;').replace(/>/g,'&gt;');
      document.getElementById('chatBody').insertAdjacentHTML('beforeend', `<div class="chat-msg"><b>You</b><br><span class="muted">${safe}</span></div>`);
      e.target.value = '';
      document.getElementById('chatBody').scrollTop = document.getElementById('chatBody').scrollHeight;
    }

    function rollDice(){
      const bet=Number(diceBet.value);
      if(!spend(bet,'Dice'))return;
      const chance=Number(diceChance.value)||50;
      const target=100-chance;
      const payout=99/chance;
      diceStatus.textContent='Rolling...';
      diceCube.classList.add('rolling');
      diceRollNumber.textContent='...';
      setTimeout(()=>{const roll=Number((Math.random()*100).toFixed(2));const won=roll>target;diceCube.classList.remove('rolling');diceCube.textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][Math.floor(Math.random()*6)];diceStatus.textContent=won?'You won!':'You lost!';diceRollNumber.textContent=roll.toFixed(2);diceRollNumber.classList.toggle('lost',!won);if(won)win(bet*payout,'Dice',`Dice ${payout.toFixed(2)}x`);addDiceRecent(bet,target,roll,won,won?bet*payout:-bet)},850)
    }
    setTimeout(updateDiceSettings,0);
    function flipCoin(choice){const bet=Number(coinBet.value);if(!spend(bet,'Coinflip'))return;const side=Math.random()<.5?'heads':'tails';const won=choice===side;coinResult.textContent=`It landed 🍩{side}. 🍩{won?'You win!':'You lost.'}`;if(won)win(bet*2,'Coinflip','Coinflip win')}
    function dropPlinko(){const bet=Number(plinkoBet.value);if(!spend(bet,'Plinko'))return;const mult=[0,0.5,1.2,2,5][Math.floor(Math.random()*5)];plinkoResult.textContent=`Ball landed on 🍩{mult}x.`;if(mult>0)win(bet*mult,'Plinko',`Plinko 🍩{mult}x`)}

    const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['♠','♥','♦','♣'];let player=[],dealer=[],bjActive=false;
    function drawCard(){const rank=ranks[Math.floor(Math.random()*ranks.length)],suit=suits[Math.floor(Math.random()*suits.length)],value=rank==='A'?11:['J','Q','K'].includes(rank)?10:Number(rank);return{rank,suit,value}}
    function handValue(hand){let total=hand.reduce((s,c)=>s+c.value,0),aces=hand.filter(c=>c.rank==='A').length;while(total>21&&aces){total-=10;aces--}return total}
    function cardHTML(c){return`<div class="card-face 🍩{c.suit==='♥'||c.suit==='♦'?'red':''}">🍩{c.rank}🍩{c.suit}</div>`}
    function renderBJ(hide=false){playerScore.textContent=handValue(player);dealerScore.textContent=hide?'?':handValue(dealer);playerCards.innerHTML=player.map(cardHTML).join('');dealerCards.innerHTML=dealer.map((c,i)=>hide&&i===1?'<div class="card-face">🍩</div>':cardHTML(c)).join('')}
    function dealBlackjack(){let bet=Number(bjBet.value);if(!spend(bet,'Blackjack'))return;player=[drawCard(),drawCard()];dealer=[drawCard(),drawCard()];bjActive=true;hitBtn.disabled=false;standBtn.disabled=false;bjResult.textContent='Hit or stand.';renderBJ(true)}
    function hitBlackjack(){if(!bjActive)return;player.push(drawCard());renderBJ(true);if(handValue(player)>21)finishBJ()}
    function standBlackjack(){finishBJ()}
    function finishBJ(){let bet=Number(bjBet.value);while(handValue(dealer)<17)dealer.push(drawCard());bjActive=false;hitBtn.disabled=true;standBtn.disabled=true;let pv=handValue(player),dv=handValue(dealer),msg='Dealer wins.';if(pv>21)msg='Bust! Dealer wins.';else if(dv>21||pv>dv){msg='You win!';win(bet*2,'Blackjack','Blackjack win')}else if(pv===dv){msg='Push. Bet returned.';win(bet,'Blackjack','Push')}renderBJ(false);bjResult.textContent=msg}

    let mines=new Set(),opened=new Set(),minesActive=false,mineBet=100,mineCount=3;
    function startMines(){mineBet=Number(minesBet.value);mineCount=Math.max(1,Math.min(10,Number(document.getElementById('mineCount').value)));if(!spend(mineBet,'Mines'))return;mines=new Set();opened=new Set();while(mines.size<mineCount)mines.add(Math.floor(Math.random()*25));minesActive=true;renderMines();minesResult.textContent='Pick a tile.'}
    function renderMines(reveal=false){minesBoard.innerHTML=Array.from({length:25},(_,i)=>{const open=opened.has(i)||reveal,bad=mines.has(i);return`<button class="mine-cell 🍩{open?bad?'bad':'good':''}" onclick="pickMine(🍩{i})">🍩{open?bad?'💣':'💎':''}</button>`}).join('')}
    function pickMine(i){if(!minesActive||opened.has(i))return;if(mines.has(i)){minesActive=false;renderMines(true);minesResult.textContent='Boom! Mine hit.';addActivity('Mines','Mine hit',0);return}opened.add(i);renderMines();const mult=1+opened.size*(.18+mineCount*.04);minesResult.textContent=`Gem found. Current 🍩{mult.toFixed(2)}x`}
    function cashMines(){if(!minesActive||opened.size===0)return;minesActive=false;const mult=1+opened.size*(.18+mineCount*.04);win(mineBet*mult,'Mines',`Cashout 🍩{mult.toFixed(2)}x`);minesResult.textContent=`Cashed out at 🍩{mult.toFixed(2)}x.`}
    renderMines();

    let rouletteChoice='red';function setRoulette(v){rouletteChoice=String(v);rouletteResult.textContent='Selected: '+rouletteChoice}
    function spinRoulette(){const bet=Number(rouletteBet.value);if(!spend(bet,'Roulette'))return;rouletteWheel.classList.remove('spin');void rouletteWheel.offsetWidth;rouletteWheel.classList.add('spin');setTimeout(()=>{const n=Math.floor(Math.random()*37),color=n===0?'green':redNums.has(n)?'red':'black';rouletteNumber.textContent=n;const won=rouletteChoice===color||(rouletteChoice==='even'&&n!==0&&n%2===0)||(rouletteChoice==='odd'&&n%2===1)||Number(rouletteChoice)===n,mult=Number(rouletteChoice)===n?36:2;rouletteResult.textContent=`Selected: 🍩{rouletteChoice}. Landed: 🍩{n} 🍩{color}. 🍩{won?'You win!':'You lost.'}`;if(won)win(bet*mult,'Roulette','Roulette win')},850)}

    let crashTimer=null,crashActive=false,crashMultNum=1,crashAt=0,crashBetVal=100;
    function startCrash(){if(crashActive)return;crashBetVal=Number(crashBet.value);if(!spend(crashBetVal,'Crash'))return;crashActive=true;crashMultNum=1;crashAt=Math.max(1.12,Number((1+Math.random()*7).toFixed(2)));rocket.classList.add('fly');crashTimer=setInterval(()=>{crashMultNum=Number((crashMultNum+.04+crashMultNum*.015).toFixed(2));crashMult.textContent=crashMultNum.toFixed(2)+'x';if(crashMultNum>=crashAt){clearInterval(crashTimer);crashActive=false;rocket.classList.remove('fly');crashResult.textContent=`Crashed at 🍩{crashAt.toFixed(2)}x.`;addActivity('Crash','Crashed',0)}},80)}
    function cashCrash(){if(!crashActive)return;clearInterval(crashTimer);crashActive=false;rocket.classList.remove('fly');win(crashBetVal*crashMultNum,'Crash',`Cashout 🍩{crashMultNum.toFixed(2)}x`);crashResult.textContent=`Cashed out at 🍩{crashMultNum.toFixed(2)}x.`}
    resetBalance();
  </script>
</body>
</html>
