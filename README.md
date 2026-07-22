# NoteFlow

NoteFlow là một ứng dụng quản lý ghi chú hiện đại, được xây dựng với React 19, TypeScript, và Redux Toolkit. Ứng dụng cung cấp giao diện thân thiện, tính năng tìm kiếm mạnh mẽ, hỗ trợ dark mode, và cho phép người dùng tổ chức ghi chú một cách hiệu quả.

## Tính Năng

- ✍️ **Tạo và Chỉnh Sửa Ghi Chú** - Thêm ghi chú mới với tiêu đề, nội dung, và tags
- 📌 **Ghim Ghi Chú** - Ghim các ghi chú quan trọng để dễ dàng truy cập
- 📦 **Lưu Trữ Ghi Chú** - Lưu trữ các ghi chú cũ mà không muốn xóa
- 🔍 **Tìm Kiếm** - Tìm kiếm ghi chú theo tiêu đề một cách nhanh chóng
- 🏷️ **Tags/Nhãn** - Gắn tags cho ghi chú để phân loại
- 🌓 **Dark Mode** - Hỗ trợ chế độ tối cho mắt thoải mái
- 📱 **Responsive Design** - Hoạt động tốt trên các thiết bị khác nhau
- 🎨 **Giao Diện Hiện Đại** - UI/UX đẹp và dễ sử dụng

## Công Nghệ Sử Dụng

### Frontend
- **React 19.2** - Thư viện UI
- **TypeScript 6.0** - Ngôn ngữ lập trình với type safety
- **Redux Toolkit 2.12** - Quản lý state toàn cục
- **React Router 7.18** - Định tuyến ứng dụng
- **Vite 8.1** - Build tool hiệu suất cao
- **Sass 1.101** - Preprocessor CSS

### Development Tools
- **oxlint 1.71** - Linting
- **TypeScript Compiler** - Type checking

## Cài Đặt

### Yêu Cầu
- Node.js 16+ hoặc phiên bản mới hơn
- npm hoặc yarn

### Bước Cài Đặt

1. Clone repository:
```bash
git clone <repository-url>
cd noteflow
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Khởi động development server:
```bash
npm run dev
```

4. Mở trình duyệt và truy cập: `http://localhost:5173`

## Các Lệnh Disponible

```bash
# Khởi động dev server
npm run dev

# Build production
npm run build

# Preview build
npm run preview

# Chạy linter
npm run lint
```

## Cấu Trúc Dự Án

```
noteflow/
├── src/
│   ├── app/
│   │   └── AppLayout.tsx              # Layout chính của ứng dụng
│   ├── components/
│   │   ├── atoms/                     # Các component cơ bản (Button, Input, Icon...)
│   │   ├── molecules/                 # Các component kết hợp (PageHeader, SearchBar...)
│   │   └── organisms/                 # Các component phức tạp (NoteForm, NoteCard, NoteList...)
│   ├── context/
│   │   └── ui/                        # UI context (theme, sidebar state...)
│   ├── features/
│   │   ├── notes/                     # Xử lý logic ghi chú
│   │   │   ├── NoteListPage.tsx       # Danh sách ghi chú
│   │   │   ├── NoteDetailPage.tsx     # Chi tiết ghi chú
│   │   │   ├── PinnedNotesPage.tsx    # Ghi chú đã ghim
│   │   │   ├── ArchivedNotesPage.tsx  # Ghi chú đã lưu trữ
│   │   │   ├── notesSlice.ts          # Redux slice
│   │   │   ├── api.ts                 # API calls
│   │   │   └── types.ts               # TypeScript types
│   │   └── filters/                   # Xử lý filter
│   ├── hooks/
│   │   └── useLocalStorageState.ts    # Custom hook cho local storage
│   ├── store/
│   │   └── store.ts                   # Redux store configuration
│   ├── styles/
│   │   ├── components/                # Styles của các component
│   │   ├── layout/                    # Layout styles
│   │   ├── theme/                     # Theme configuration
│   │   ├── _variables.scss            # SCSS variables
│   │   ├── _mixins.scss               # SCSS mixins
│   │   └── main.scss                  # Main stylesheet
│   ├── App.tsx                        # Main App component
│   └── main.tsx                       # Entry point
├── public/                            # Static assets
├── package.json                       # Dependencies
├── tsconfig.json                      # TypeScript configuration
└── vite.config.ts                     # Vite configuration
```

## Tính Năng Chi Tiết

### 1. Quản Lý Ghi Chú
- Tạo ghi chú mới với tiêu đề, nội dung chi tiết
- Chỉnh sửa ghi chú hiện có
- Xóa ghi chú
- Xem chi tiết từng ghi chú

### 2. Tổ Chức
- **Ghim**: Đánh dấu các ghi chú quan trọng để hiển thị trên top
- **Lưu Trữ**: Lưu trữ ghi chú cũ mà không xóa hoàn toàn
- **Tags**: Gắn nhiều tags cho mỗi ghi chú để dễ phân loại

### 3. Tìm Kiếm & Lọc
- Tìm kiếm theo tên ghi chú
- Xem riêng ghi chú đã ghim
- Xem riêng ghi chú đã lưu trữ
- Hiển thị tất cả ghi chú

### 4. Giao Diện
- **Light Mode**: Giao diện sáng
- **Dark Mode**: Giao diện tối bảo vệ mắt
- **Responsive**: Thích ứng với kích thước màn hình
- **Grid/List View**: Chuyển đổi giữa view dạng lưới và danh sách

## Kiến Trúc Ứng Dụng

### State Management
Ứng dụng sử dụng Redux Toolkit để quản lý state:
- **notesSlice**: Quản lý danh sách ghi chú, thêm, sửa, xóa
- **filtersSlice**: Quản lý filter tìm kiếm
- **UIContext**: Quản lý UI state (theme, sidebar, view mode)

### Component Architecture
Ứng dụng tuân theo Atomic Design:
- **Atoms**: Các component đơn lẻ (Button, Input, Icon)
- **Molecules**: Kết hợp atoms (PageHeader, SearchBar)
- **Organisms**: Các component lớn (NoteForm, NoteCard, NoteList)

### Styling
- Sử dụng SCSS với variables và mixins
- Theme system hỗ trợ light/dark mode
- Mobile-first responsive design

## API Mock
Ứng dụng hiện tại sử dụng mock data. Để kết nối với API thực:

1. Cập nhật file `src/features/notes/api.ts`
2. Thay đổi các function API để gọi backend thực tế
3. Cập nhật URL base và endpoints

## Local Storage
Ứng dụng sử dụng localStorage để lưu trữ:
- Danh sách ghi chú
- Trạng thái theme (light/dark)
- Trạng thái sidebar
- View mode (grid/list)

## Performance Optimization
- Lazy loading components
- Efficient re-renders với React 19
- Optimized SCSS compilation
- Tree-shaking với Vite

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port 5173 đang được sử dụng
```bash
# Vite sẽ tự động chuyển sang port khác
npm run dev
```

### Build thất bại
```bash
# Xóa cache và thử lại
rm -rf node_modules dist
npm install
npm run build
```

### TypeScript errors
```bash
# Type check toàn bộ project
npx tsc --noEmit
```

## Phát Triển Tiếp Theo
Các tính năng có thể thêm vào:
- [ ] Export ghi chú ra PDF
- [ ] Share ghi chú với người khác
- [ ] Collaboration realtime
- [ ] Markdown support
- [ ] Rich text editor
- [ ] OCR support
- [ ] Cloud synchronization
- [ ] Mobile app (React Native)

## Đóng Góp
Chúng tôi hoan nghênh mọi đóng góp. Vui lòng:
1. Fork repository
2. Tạo branch cho feature của bạn
3. Commit changes
4. Push lên branch
5. Tạo Pull Request

## License
MIT License - Xem file LICENSE để chi tiết

## Contact
Để có câu hỏi hoặc đề xuất, vui lòng liên hệ hoặc tạo issue trên GitHub.

---

**Version**: 1.0.0  
**Last Updated**: July 2026