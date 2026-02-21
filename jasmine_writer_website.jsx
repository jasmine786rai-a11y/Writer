<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Jasmine Kaur | Writer</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', sans-serif;
      background: linear-gradient(180deg, #0f172a, #0b1d3a);
      color: #e2e8f0;
      line-height: 1.6;
    }

    header {
      text-align: center;
      padding: 80px 20px 60px;
    }

    header h1 {
      font-family: 'Playfair Display', serif;
      font-size: 48px;
      margin-bottom: 20px;
      letter-spacing: 1px;
    }

    header p {
      max-width: 700px;
      margin: auto;
      font-size: 18px;
      opacity: 0.9;
    }

    section {
      padding: 70px 20px;
      max-width: 1100px;
      margin: auto;
    }

    h2 {
      font-family: 'Playfair Display', serif;
      font-size: 32px;
      margin-bottom: 30px;
      text-align: center;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 25px;
    }

    .card {
      background: rgba(255, 255, 255, 0.05);
      padding: 30px;
      border-radius: 20px;
      backdrop-filter: blur(10px);
      transition: 0.4s ease;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.08);
    }

    .card:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.08);
    }

    .card a {
      display: inline-block;
      margin-top: 15px;
      text-decoration: none;
      color: #93c5fd;
      font-weight: 500;
    }

    .about-text {
      text-align: center;
      max-width: 800px;
      margin: auto;
      font-size: 17px;
      opacity: 0.95;
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 15px;
      max-width: 600px;
      margin: auto;
    }

    input, textarea {
      padding: 14px;
      border-radius: 12px;
      border: none;
      background: rgba(255,255,255,0.08);
      color: #fff;
      font-size: 14px;
    }

    input:focus, textarea:focus {
      outline: 1px solid #60a5fa;
    }

    button {
      padding: 14px;
      border-radius: 12px;
      border: none;
      background: #1d4ed8;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: 0.3s ease;
    }

    button:hover {
      background: #2563eb;
    }

    footer {
      text-align: center;
      padding: 40px 20px;
      font-size: 14px;
      opacity: 0.7;
    }

    .highlight {
      color: #93c5fd;
    }
  </style>
</head>
<body>

  <header>
    <h1>Jasmine Kaur</h1>
    <p>
      I write <span class="highlight">poetry</span>, stories, and reflective articles about love, longing, healing, feminine strength, and emotional depth.
      This space is my sanctuary of words — where vulnerability becomes art.
    </p>
  </header>

  <section>
    <h2>About My Writing</h2>
    <p class="about-text">
      My work explores emotional intimacy, toxic love patterns, psychological depth, and the quiet strength of women who survive and transform.
      From romantic poetry to character-driven stories and thoughtful Medium articles, I write what lingers in the heart long after the last line.
    </p>
  </section>

  <section>
    <h2>Where You Can Read Me</h2>
    <div class="grid">
      <div class="card">
        <h3>Medium</h3>
        <p>Articles & reflective writing</p>
        <a href="https://medium.com/@talessbyjasmine" target="_blank">Visit</a>
      </div>
      <div class="card">
        <h3>Wattpad</h3>
        <p>Stories & emotional fiction</p>
        <a href="https://www.wattpad.com/user/Moonshyrewrites" target="_blank">Visit</a>
      </div>
      <div class="card">
        <h3>Pinterest</h3>
        <p>Poetry snippets & aesthetics</p>
        <a href="https://pin.it/5n2f6gnB2" target="_blank">Visit</a>
      </div>
      <div class="card">
        <h3>Instagram</h3>
        <p>Daily lines & updates</p>
        <a href="https://www.instagram.com/that_desiwriter" target="_blank">Visit</a>
      </div>
      <div class="card">
        <h3>Substack</h3>
        <p>Newsletter & exclusive writing</p>
        <a href="#" target="_blank">Coming Soon</a>
      </div>
    </div>
  </section>

  <section>
    <h2>Contact Me</h2>
    <form action="https://formsubmit.co/your-email@example.com" method="POST">
      <input type="text" name="name" placeholder="Your Name" required>
      <input type="email" name="email" placeholder="Your Email" required>
      <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
    <p style="text-align:center; margin-top:15px; font-size:13px; opacity:0.7;">
      (Replace "your-email@example.com" with your real email to activate the form.)
    </p>
  </section>

  <footer>
    © 2026 Jasmine Kaur. All rights reserved.
  </footer>

</body>
</html>