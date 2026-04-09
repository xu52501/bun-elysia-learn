import { renderPage } from '../layout.js';

export const newUserPage = () =>
  renderPage({
    title: '鏂板缓鐢ㄦ埛',
    heading: '鍒涘缓涓€涓柊鐨勭敤鎴疯褰?,
    description:
      '琛ㄥ崟浼氱洿鎺ヨ皟鐢ㄥ悗绔帴鍙ｅ垱寤虹敤鎴凤紝鎴愬姛鍚庤嚜鍔ㄨ烦杞埌鐢ㄦ埛璇︽儏椤点€?,
    body: `
      <section class="grid">
        <article class="card span-7">
          <form id="create-user-form">
            <label>
              濮撳悕
              <input name="name" placeholder="渚嬪锛欰lice" required />
            </label>
            <label>
              閭
              <input name="email" type="email" placeholder="alice@example.com" required />
            </label>
            <div class="inline">
              <button type="submit">淇濆瓨鐢ㄦ埛</button>
              <a class="button secondary" href="/users">杩斿洖鍒楄〃</a>
            </div>
            <div id="create-notice" class="notice"></div>
          </form>
        </article>
        <aside class="card span-5">
          <h2>杩欓〉鍋氫簡浠€涔?/h2>
          <p class="muted">鎻愪氦鏃朵細鍙戦€?<code>POST /api/users</code>锛屾湇鍔＄鐢?Elysia 璺敱鍋氬弬鏁版牎楠岋紝鍐嶄氦缁?Prisma 鍐欏叆 MySQL銆?/p>
        </aside>
      </section>
      <script>
        const form = document.getElementById('create-user-form');
        const notice = document.getElementById('create-notice');

        form.addEventListener('submit', async (event) => {
          event.preventDefault();
          notice.textContent = '姝ｅ湪鍒涘缓鐢ㄦ埛...';

          const formData = new FormData(form);
          const payload = {
            name: String(formData.get('name') ?? '').trim(),
            email: String(formData.get('email') ?? '').trim(),
          };

          const response = await fetch('/api/users', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payload),
          });

          const result = await response.json();

          if (!response.ok) {
            notice.textContent = result.message ?? '鍒涘缓澶辫触锛岃妫€鏌ヨ緭鍏ュ唴瀹广€?;
            return;
          }

          notice.textContent = '鍒涘缓鎴愬姛锛屾鍦ㄨ烦杞?..';
          window.location.href = '/users/' + result.data.id;
        });
      </script>
    `,
  });
