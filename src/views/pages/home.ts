import { renderPage } from '../layout.js';

export const homePage = () =>
  renderPage({
    title: '棣栭〉',
    heading: '鏇存竻鏅扮殑 Elysia 椤圭洰楠ㄦ灦',
    description:
      '鏈嶅姟绔?API 鍜屽墠绔〉闈㈠凡缁忔媶鍒嗗畬鎴愩€備綘鐜板湪鍙互鐩存帴鍦ㄦ祻瑙堝櫒閲岀鐞嗙敤鎴凤紝涔熷彲浠ョ户缁部鐢?/api 璺敱瀵规帴鍓嶇鎴栧叾瀹冩湇鍔°€?,
    body: `
      <section class="grid">
        <article class="card span-7">
          <h2>褰撳墠鍙闂〉闈?/h2>
          <div class="list">
            <a class="user-item" href="/users">
              <div>
                <h3>鐢ㄦ埛鍒楄〃</h3>
                <p>鏌ョ湅鎵€鏈夌敤鎴凤紝骞惰繘鍏ヨ鎯呯紪杈戦〉銆?/p>
              </div>
              <strong>鎵撳紑</strong>
            </a>
            <a class="user-item" href="/users/new">
              <div>
                <h3>鏂板缓鐢ㄦ埛</h3>
                <p>鎻愪氦琛ㄥ崟鍚庝細鐩存帴璋冪敤 <code>/api/users</code>銆?/p>
              </div>
              <strong>鎵撳紑</strong>
            </a>
          </div>
        </article>
        <aside class="card span-5">
          <h2>API 鍏ュ彛</h2>
          <div class="stats">
            <div class="stat">
              <span class="muted">鍒楄〃</span>
              <strong>GET</strong>
              <div><code>/api/users</code></div>
            </div>
            <div class="stat">
              <span class="muted">璇︽儏</span>
              <strong>GET</strong>
              <div><code>/api/users/:id</code></div>
            </div>
            <div class="stat">
              <span class="muted">鍒涘缓 / 鏇存柊 / 鍒犻櫎</span>
              <strong>POST / PUT / DELETE</strong>
              <div><code>/api/users</code></div>
            </div>
          </div>
        </aside>
      </section>
    `,
  });
