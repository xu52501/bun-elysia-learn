import { Elysia } from 'elysia';
import { html, renderPage } from '../../views/page-renderer.js';

export const webRoutes = new Elysia()
  .get('/', () =>
    html(
      renderPage({
        title: '首页',
        heading: '更清晰的 Elysia 项目骨架',
        description:
          '服务端 API 和前端页面已经拆分完成。你现在可以直接在浏览器里管理用户，也可以继续沿用 /api 路由对接前端或其他服务。',
        bodyTemplate: 'home',
      }),
    ),
  )
  .get('/users', () =>
    html(
      renderPage({
        title: '用户列表',
        heading: '浏览并进入用户详情',
        description:
          '这个页面会在浏览器里请求后端接口，再把用户列表渲染出来。点击单个用户即可进入详情编辑页。',
        bodyTemplate: 'users',
      }),
    ),
  )
  .get('/users/new', () =>
    html(
      renderPage({
        title: '新建用户',
        heading: '创建一个新的用户记录',
        description:
          '表单会直接调用后端接口创建用户，成功后自动跳转到用户详情页。',
        bodyTemplate: 'new-user',
      }),
    ),
  )
  .get('/users/:id', ({ params }) =>
    html(
      renderPage({
        title: `用户 #${params.id}`,
        heading: `编辑用户 #${params.id}`,
        description:
          '页面加载后会请求单个用户详情；你可以在这里更新信息，也可以直接删除该用户。',
        bodyTemplate: 'user-detail',
        bodyValues: {
          userIdHtml: params.id,
          userIdJson: JSON.stringify(params.id),
        },
      }),
    ),
  );
