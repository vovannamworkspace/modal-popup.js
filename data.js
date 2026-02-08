export const modalData = [
  {
    id: 'login',
    title: 'Đăng nhập',
    content: `
      <form class="modal-form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Mật khẩu" />
        <button type="submit">Đăng nhập</button>
      </form>
    `
  },
  {
    id: 'register',
    title: 'Đăng ký',
    content: `
      <form class="modal-form">
        <input type="text" placeholder="Họ tên" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Mật khẩu" />
        <button type="submit">Tạo tài khoản</button>
      </form>
    `
  },
  {
    id: 'confirm',
    title: 'Xác nhận',
    content: `
      <p>Bạn có chắc chắn muốn xoá không?</p>
      <div class="modal-actions">
        <button data-action="cancel">Huỷ</button>
        <button data-action="confirm">Xoá</button>
      </div>
    `
  }
];
