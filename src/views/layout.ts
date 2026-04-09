const appName = 'Testi Admin';

export const renderPage = ({
  title,
  heading,
  description,
  body,
}: {
  title: string;
  heading: string;
  description: string;
  body: string;
}) => `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title} | ${appName}</title>
    <style>
      :root {
        --panel: rgba(255, 251, 245, 0.84);
        --panel-strong: #fff9f1;
        --text: #1b1a16;
        --muted: #6f6a5f;
        --line: rgba(27, 26, 22, 0.12);
        --brand: #0f766e;
        --brand-strong: #115e59;
        --danger: #b91c1c;
        --shadow: 0 24px 80px rgba(68, 47, 24, 0.12);
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
        color: var(--text);
        background:
          radial-gradient(circle at top left, rgba(217, 119, 6, 0.22), transparent 30%),
          radial-gradient(circle at top right, rgba(15, 118, 110, 0.18), transparent 28%),
          linear-gradient(180deg, #f7f3ec 0%, #efe7da 100%);
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      .shell {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
        padding: 32px 0 48px;
      }

      .nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 28px;
      }

      .brand {
        font-size: 1.2rem;
        font-weight: 700;
        letter-spacing: 0.04em;
      }

      .nav-links {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }

      .nav-links a {
        padding: 10px 14px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.56);
      }

      .hero,
      .card {
        backdrop-filter: blur(16px);
        background: var(--panel);
        border: 1px solid rgba(255, 255, 255, 0.6);
        border-radius: 24px;
        box-shadow: var(--shadow);
      }

      .hero {
        padding: 32px;
        margin-bottom: 24px;
      }

      .eyebrow {
        display: inline-flex;
        padding: 6px 10px;
        border-radius: 999px;
        background: rgba(15, 118, 110, 0.1);
        color: var(--brand-strong);
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      h1 {
        margin: 16px 0 8px;
        font-size: clamp(2rem, 4vw, 3.4rem);
        line-height: 1.05;
      }

      .hero p,
      .muted {
        color: var(--muted);
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(12, 1fr);
        gap: 20px;
      }

      .card {
        padding: 24px;
      }

      .span-7 {
        grid-column: span 7;
      }

      .span-5 {
        grid-column: span 5;
      }

      .span-12 {
        grid-column: span 12;
      }

      .actions,
      .inline {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
      }

      .button,
      button {
        border: 0;
        border-radius: 14px;
        padding: 12px 16px;
        font: inherit;
        cursor: pointer;
        background: var(--brand);
        color: white;
      }

      .button.secondary,
      button.secondary {
        background: white;
        color: var(--text);
        border: 1px solid var(--line);
      }

      .button.danger,
      button.danger {
        background: var(--danger);
      }

      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 16px;
      }

      .stat {
        padding: 18px;
        border-radius: 18px;
        background: var(--panel-strong);
        border: 1px solid var(--line);
      }

      .stat strong {
        display: block;
        margin-top: 8px;
        font-size: 1.8rem;
      }

      .list {
        display: grid;
        gap: 14px;
      }

      .user-item {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: center;
        padding: 18px;
        border-radius: 18px;
        background: rgba(255, 255, 255, 0.68);
        border: 1px solid var(--line);
      }

      .user-item h3 {
        margin: 0 0 6px;
      }

      .user-item p {
        margin: 0;
        color: var(--muted);
      }

      form {
        display: grid;
        gap: 16px;
      }

      label {
        display: grid;
        gap: 8px;
        font-weight: 600;
      }

      input {
        width: 100%;
        border-radius: 14px;
        border: 1px solid var(--line);
        padding: 13px 14px;
        font: inherit;
        background: rgba(255, 255, 255, 0.86);
      }

      .notice {
        margin-top: 12px;
        min-height: 24px;
        color: var(--muted);
      }

      .empty {
        padding: 20px;
        border-radius: 18px;
        border: 1px dashed var(--line);
        color: var(--muted);
        text-align: center;
      }

      code {
        padding: 2px 6px;
        border-radius: 8px;
        background: rgba(15, 118, 110, 0.08);
      }

      @media (max-width: 820px) {
        .span-7,
        .span-5,
        .span-12 {
          grid-column: span 12;
        }

        .hero,
        .card {
          padding: 20px;
          border-radius: 20px;
        }

        .shell {
          width: min(100% - 20px, 1120px);
          padding-top: 20px;
        }
      }
    </style>
  </head>
  <body>
    <main class="shell">
      <nav class="nav">
        <a class="brand" href="/">${appName}</a>
        <div class="nav-links">
          <a href="/">首页</a>
          <a href="/users">用户列表</a>
          <a href="/users/new">新建用户</a>
        </div>
      </nav>
      <section class="hero">
        <span class="eyebrow">Elysia + Prisma</span>
        <h1>${heading}</h1>
        <p>${description}</p>
      </section>
      ${body}
    </main>
  </body>
</html>`;

export const html = (markup: string) =>
  new Response(markup, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
    },
  });
