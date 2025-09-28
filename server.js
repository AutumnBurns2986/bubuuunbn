import express from "express";
import Unblocker from "unblocker";

const app = express();

// Create unblocker middleware
const unblocker = Unblocker({
  prefix: "/go/", // all proxied URLs start with /proxy/
});

// Use unblocker middleware
app.use(unblocker);

// Homepage
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Nebula Proxy</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@400;700&display=swap');

    body {
      background: linear-gradient(135deg, #5a00ff, #00c0ff);
      font-family: 'Roboto Mono', monospace;
      margin: 0;
      color: white;
      text-align: center;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    nav {
      width: 100%;
      background: rgba(0,0,0,0.4);
      display: flex;
      justify-content: center;
      gap: 30px;
      padding: 15px 0;
      box-shadow: 0 4px 10px rgba(0,0,0,0.5);
      position: fixed;
      top: 0;
      z-index: 100;
    }

    nav a {
      color: #fff;
      font-weight: bold;
      font-size: 1.2em;
      text-decoration: none;
      padding: 5px 15px;
      border-radius: 10px;
      cursor: pointer;
      transition: background 0.3s;
    }

    nav a:hover {
      background: rgba(255,255,255,0.2);
    }

    .section {
      display: none;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-top: 100px;
    }

    .active {
      display: flex;
    }

    h1 {
      font-size: 3em;
      margin-bottom: 20px;
      text-shadow: 2px 2px 10px #000;
    }

    form {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    input[type="text"] {
      width: 400px;
      padding: 10px;
      font-size: 1.2em;
      border: 2px solid #fff;
      border-radius: 15px;
      background: rgba(255,255,255,0.1);
      color: #fff;
      outline: none;
      animation: typing 3s steps(40) 1 forwards;
    }

    button {
      padding: 10px 20px;
      font-size: 1.2em;
      border: none;
      border-radius: 15px;
      background: #ff00ff;
      color: white;
      cursor: pointer;
      transition: transform 0.2s;
    }

    button:hover {
      transform: scale(1.1);
    }

    .quick-buttons, .games-buttons {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 15px;
      margin-top: 20px;
    }

    .quick-buttons a, .games-buttons a {
      padding: 15px 25px;
      font-size: 1.2em;
      border-radius: 15px;
      background: #6600ff;
      color: white;
      text-decoration: none;
      transition: transform 0.2s, background 0.2s;
    }

    .quick-buttons a:hover, .games-buttons a:hover {
      transform: scale(1.1);
      background: #ff00ff;
    }

    @keyframes typing {
      from { width: 0; }
      to { width: 400px; }
    }
  </style>
</head>
<body>

  <nav>
    <a onclick="showSection('home')">Home</a>
    <a onclick="showSection('games')">Games</a>
    <a onclick="showSection('quick')">Quick Search</a>
  </nav>

 <!-- Home Section -->
<div id="home" class="section active">
  <h1>Welcome to Nebula Proxy</h1>
  <form method="GET" action="/go/">
    <input name="url" placeholder="Enter URL" type="text" />
    <button type="submit">Go</button>
  </form>
  <p>Example: <a href="/go/https://www.google.com/">Google</a></p>
  <p style="margin-top:10px; color: #ffeb3b; font-weight: bold;">
    ⚠️ If you want to visit anything other than Google, go to the <a href="#quick-search" style="color: #00fff0; text-decoration: underline;">Quick Search</a> section.
  </p>
</div>

  <!-- Games Section -->
  <div id="games" class="section">
    <h1>Games</h1>
    <div class="games-buttons">
      <a href="/go/https://www.poki.com/">Poki Games</a>
      <a href="/go/https://www.miniclip.com/">Miniclip</a>
      <a href="/go/https://www.kongregate.com/">Kongregate</a>
      <a href="/go/https://www.crazygames.com/">CrazyGames</a>
    </div>
  </div>

  <!-- Quick Search Section -->
  <div id="quick" class="section">
    <h1>Quick Search</h1>
    <div class="quick-buttons">
      <a href="/go/https://www.snapchat.com/">Snapchat</a>
      <a href="/go/https://www.youtube.com/">YouTube</a>
      <a href="/go/https://discord.com/">Discord</a>
      <a href="/go/https://www.netflix.com/">Netflix</a>
      <a href="/go/https://www.spotify.com/">Spotify</a>
      <a href="/go/https://www.espn.com/">ESPN</a>
    </div>
  </div>

  <script>
    function showSection(id) {
      document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
      document.getElementById(id).classList.add('active');
    }
  </script>

</body>
</html>


  `);
});

// Start server
const PORT = 8080;
app.listen(PORT, () => {
  console.log("✅ Nebula Proxy running at http://localhost:" + PORT);
  console.log("👉 Try: http://localhost:8080/proxy/https://www.google.com");
});
