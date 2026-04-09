import { renderPage } from '../layout.js';

export const userDetailPage = (id: string) =>
  renderPage({
    title: `鐢ㄦ埛 #${id}`,
    heading: `缂栬緫鐢ㄦ埛 #${id}`,
    description:
      '椤甸潰鍔犺浇鍚庝細璇锋眰鍗曚釜鐢ㄦ埛璇︽儏锛涗綘鍙互鍦ㄨ繖閲屾洿鏂颁俊鎭紝涔熷彲浠ョ洿鎺ュ垹闄よ鐢ㄦ埛銆?,
    body: `
      <section class="grid">
        <article class="card span-7">
          <form id="edit-user-form">
            <label>
              濮撳悕
              <input id="name" name="name" placeholder="渚嬪锛欰lice" required />
            </label>
            <label>
              閭
              <input id="email" name="email" type="email" placeholder="alice@example.com" required />
            </label>
            <div class="inline">
              <button type="submit">淇濆瓨淇敼</button>
              <button type="button" class="danger" id="delete-user-button">鍒犻櫎鐢ㄦ埛</button>
              <a class="button secondary" href="/users">杩斿洖鍒楄〃</a>
            </div>
            <div id="edit-notice" class="notice"></div>
          </form>
        </article>
        <aside class="card span-5">
          <h2>椤甸潰璺敱</h2>
          <p class="muted">褰撳墠椤甸潰鍦板潃鏄?<code>/users/${id}</code>锛屾暟鎹姹傚湴鍧€鏄?<code>/api/users/${id}</code>銆?/p>
        </aside>
      </section>
      <script>
        const userId = ${JSON.stringify(id)};
        const form = document.getElementById('edit-user-form');
        const notice = document.getElementById('edit-notice');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const deleteButton = document.getElementById('delete-user-button');

        const setNotice = (message) => {
          notice.textContent = message;
        };

        const loadUser = async () => {
          setNotice('姝ｅ湪鍔犺浇鐢ㄦ埛淇℃伅...');
          const response = await fetch('/api/users/' + userId);
          const result = await response.json();

          if (!response.ok) {
            setNotice(result.message ?? '鐢ㄦ埛涓嶅瓨鍦ㄦ垨鍔犺浇澶辫触銆?);
            form.style.display = 'none';
            return;
          }

          nameInput.value = result.data.name;
          emailInput.value = result.data.email;
          setNotice('鐢ㄦ埛淇℃伅宸插姞杞姐€?);
        };

        form.addEventListener('submit', async (event) => {
          event.preventDefault();
          setNotice('姝ｅ湪淇濆瓨淇敼...');

          const payload = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
          };

          const response = await fetch('/api/users/' + userId, {
            method: 'PUT',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(payload),
          });

          const result = await response.json();
          setNotice(result.message ?? (response.ok ? '淇濆瓨鎴愬姛銆? : '淇濆瓨澶辫触銆?));
        });

        deleteButton.addEventListener('click', async () => {
          const confirmed = window.confirm('纭鍒犻櫎杩欎釜鐢ㄦ埛鍚楋紵');
          if (!confirmed) return;

          setNotice('姝ｅ湪鍒犻櫎鐢ㄦ埛...');
          const response = await fetch('/api/users/' + userId, {
            method: 'DELETE',
          });
          const result = await response.json();

          if (!response.ok) {
            setNotice(result.message ?? '鍒犻櫎澶辫触銆?);
            return;
          }

          window.location.href = '/users';
        });

        loadUser().catch(() => {
          setNotice('鍔犺浇澶辫触锛岃纭鏈嶅姟鍜屾暟鎹簱杩炴帴姝ｅ父銆?);
        });
      </script>
    `,
  });
