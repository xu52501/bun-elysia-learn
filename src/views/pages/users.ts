import { renderPage } from '../layout.js';

export const usersPage = () =>
  renderPage({
    title: '鐢ㄦ埛鍒楄〃',
    heading: '娴忚鍜岃繘鍏ョ敤鎴疯鎯?,
    description:
      '杩欎釜椤甸潰浼氬湪娴忚鍣ㄩ噷璇锋眰鍚庣鎺ュ彛锛屽啀鎶婄敤鎴峰垪琛ㄦ覆鏌撳嚭鏉ャ€傜偣鍑诲崟涓敤鎴峰嵆鍙繘鍏ヨ鎯?缂栬緫椤点€?,
    body: `
      <section class="grid">
        <article class="card span-12">
          <div class="actions">
            <a class="button" href="/users/new">鍒涘缓鏂扮敤鎴?/a>
            <a class="button secondary" href="/">杩斿洖棣栭〉</a>
          </div>
          <div id="users-list" class="list" style="margin-top: 18px;"></div>
        </article>
      </section>
      <script>
        const listRoot = document.getElementById('users-list');
        const escapeHtml = (value) =>
          String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');

        const renderUsers = (users) => {
          if (!users.length) {
            listRoot.innerHTML = '<div class="empty">杩樻病鏈夌敤鎴凤紝鍏堝幓鏂板缓涓€涓惂銆?/div>';
            return;
          }

          listRoot.innerHTML = users
            .map(
              (user) => \`
                <a class="user-item" href="/users/\${user.id}">
                  <div>
                    <h3>\${escapeHtml(user.name)}</h3>
                    <p>\${escapeHtml(user.email)}</p>
                  </div>
                  <strong>#\${user.id}</strong>
                </a>
              \`,
            )
            .join('');
        };

        const renderError = (message) => {
          listRoot.innerHTML = '<div class="empty">' + escapeHtml(message) + '</div>';
        };

        fetch('/api/users')
          .then((response) => response.json())
          .then((payload) => renderUsers(payload.data ?? []))
          .catch(() => renderError('鍔犺浇鐢ㄦ埛鍒楄〃澶辫触锛岃纭鏁版嵁搴撹繛鎺ユ甯搞€?));
      </script>
    `,
  });
