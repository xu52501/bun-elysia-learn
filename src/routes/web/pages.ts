import { Elysia } from 'elysia';
import { html, renderPage } from '../../views/layout.js';

const homePage = () =>
  renderPage({
    title: '首页',
    heading: '更清晰的 Elysia 项目骨架',
    description:
      '服务端 API 和前端页面已经拆分完成。你现在可以直接在浏览器里管理用户，也可以继续沿用 /api 路由对接前端或其它服务。',
    body: `
      <section class="grid">
        <article class="card span-7">
          <h2>当前可访问页面</h2>
          <div class="list">
            <a class="user-item" href="/users">
              <div>
                <h3>用户列表</h3>
                <p>查看所有用户，并进入详情编辑页。</p>
              </div>
              <strong>打开</strong>
            </a>
            <a class="user-item" href="/users/new">
              <div>
                <h3>新建用户</h3>
                <p>提交表单后会直接调用 <code>/api/users</code>。</p>
              </div>
              <strong>打开</strong>
            </a>
          </div>
        </article>
        <aside class="card span-5">
          <h2>API 入口</h2>
          <div class="stats">
            <div class="stat">
              <span class="muted">列表</span>
              <strong>GET</strong>
              <div><code>/api/users</code></div>
            </div>
            <div class="stat">
              <span class="muted">详情</span>
              <strong>GET</strong>
              <div><code>/api/users/:id</code></div>
            </div>
            <div class="stat">
              <span class="muted">创建 / 更新 / 删除</span>
              <strong>POST / PUT / DELETE</strong>
              <div><code>/api/users</code></div>
            </div>
          </div>
        </aside>
      </section>
    `,
  });

const usersPage = () =>
  renderPage({
    title: '用户列表',
    heading: '浏览和进入用户详情',
    description:
      '这个页面会在浏览器里请求后端接口，再把用户列表渲染出来。点击单个用户即可进入详情/编辑页。',
    body: `
      <section class="grid">
        <article class="card span-12">
          <div class="actions">
            <a class="button" href="/users/new">创建新用户</a>
            <a class="button secondary" href="/">返回首页</a>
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
            listRoot.innerHTML = '<div class="empty">还没有用户，先去新建一个吧。</div>';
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
          .catch(() => renderError('加载用户列表失败，请确认数据库连接正常。'));
      </script>
    `,
  });

const newUserPage = () =>
  renderPage({
    title: '新建用户',
    heading: '创建一个新的用户记录',
    description:
      '表单会直接调用后端接口创建用户，成功后自动跳转到用户详情页。',
    body: `
      <section class="grid">
        <article class="card span-7">
          <form id="create-user-form">
            <label>
              姓名
              <input name="name" placeholder="例如：Alice" required />
            </label>
            <label>
              邮箱
              <input name="email" type="email" placeholder="alice@example.com" required />
            </label>
            <div class="inline">
              <button type="submit">保存用户</button>
              <a class="button secondary" href="/users">返回列表</a>
            </div>
            <div id="create-notice" class="notice"></div>
          </form>
        </article>
        <aside class="card span-5">
          <h2>这页做了什么</h2>
          <p class="muted">提交时会发送 <code>POST /api/users</code>，服务端由 Elysia 路由做参数校验，再交给 Prisma 写入 MySQL。</p>
        </aside>
      </section>
      <script>
        const form = document.getElementById('create-user-form');
        const notice = document.getElementById('create-notice');

        form.addEventListener('submit', async (event) => {
          event.preventDefault();
          notice.textContent = '正在创建用户...';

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
            notice.textContent = result.message ?? '创建失败，请检查输入内容。';
            return;
          }

          notice.textContent = '创建成功，正在跳转...';
          window.location.href = '/users/' + result.data.id;
        });
      </script>
    `,
  });

const userDetailPage = (id: string) =>
  renderPage({
    title: `用户 #${id}`,
    heading: `编辑用户 #${id}`,
    description:
      '页面加载后会请求单个用户详情；你可以在这里更新信息，也可以直接删除该用户。',
    body: `
      <section class="grid">
        <article class="card span-7">
          <form id="edit-user-form">
            <label>
              姓名
              <input id="name" name="name" placeholder="例如：Alice" required />
            </label>
            <label>
              邮箱
              <input id="email" name="email" type="email" placeholder="alice@example.com" required />
            </label>
            <div class="inline">
              <button type="submit">保存修改</button>
              <button type="button" class="danger" id="delete-user-button">删除用户</button>
              <a class="button secondary" href="/users">返回列表</a>
            </div>
            <div id="edit-notice" class="notice"></div>
          </form>
        </article>
        <aside class="card span-5">
          <h2>页面路由</h2>
          <p class="muted">当前页面地址是 <code>/users/${id}</code>，数据请求地址是 <code>/api/users/${id}</code>。</p>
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
          setNotice('正在加载用户信息...');
          const response = await fetch('/api/users/' + userId);
          const result = await response.json();

          if (!response.ok) {
            setNotice(result.message ?? '用户不存在或加载失败。');
            form.style.display = 'none';
            return;
          }

          nameInput.value = result.data.name;
          emailInput.value = result.data.email;
          setNotice('用户信息已加载。');
        };

        form.addEventListener('submit', async (event) => {
          event.preventDefault();
          setNotice('正在保存修改...');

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
          setNotice(result.message ?? (response.ok ? '保存成功。' : '保存失败。'));
        });

        deleteButton.addEventListener('click', async () => {
          const confirmed = window.confirm('确认删除这个用户吗？');
          if (!confirmed) return;

          setNotice('正在删除用户...');
          const response = await fetch('/api/users/' + userId, {
            method: 'DELETE',
          });
          const result = await response.json();

          if (!response.ok) {
            setNotice(result.message ?? '删除失败。');
            return;
          }

          window.location.href = '/users';
        });

        loadUser().catch(() => {
          setNotice('加载失败，请确认服务和数据库连接正常。');
        });
      </script>
    `,
  });

export const webRoutes = new Elysia()
  .get('/', () => html(homePage()))
  .get('/users', () => html(usersPage()))
  .get('/users/new', () => html(newUserPage()))
  .get('/users/:id', ({ params }) => html(userDetailPage(params.id)));
