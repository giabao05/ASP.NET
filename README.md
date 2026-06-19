# 📦 BaoCMS - Hệ thống Quản trị Nội dung (CMS Backend)

> **Sinh viên:** Lê Gia Bảo  
> **MSSV:** 2123110193 | **Lớp:** CCQ2311F  
> **Môn học:** Lập trình ASP.NET  
> **Thời gian thực hiện:** Buổi 1 → Buổi 8 (2026)

---

## 🏗️ Kiến trúc tổng quan

```
BaoCMS_Solution/
├── CMS.Backend/          ← Web App (MVC + API Controllers, Views, wwwroot)
│   ├── Controllers/      ← MVC Controllers (quản lý giao diện Admin)
│   │   └── API/          ← REST API Controllers (cho Frontend React)
│   ├── Views/            ← Razor Views (.cshtml)
│   ├── wwwroot/          ← Static files (CSS, JS, hình ảnh upload)
│   ├── DataSeeder.cs     ← Tự động tạo dữ liệu mẫu khi khởi động
│   └── Program.cs        ← Cấu hình DI, Middleware, Pipeline
└── CMS.Data/             ← Tầng dữ liệu (Entity, DbContext, Migrations)
    ├── Entitis/          ← Các lớp Model (Entity)
    ├── Migrations/       ← Lịch sử thay đổi cấu trúc Database
    └── ApplicationDbContext.cs
```

---

## 🛠️ Công nghệ sử dụng xuyên suốt

| Thành phần | Công nghệ |
|---|---|
| **Framework** | ASP.NET Core 8.0 (MVC) |
| **Ngôn ngữ** | C# |
| **ORM** | Entity Framework Core 8.0 |
| **Database** | SQL Server (LocalDB / SQL Express) |
| **View Engine** | Razor (.cshtml) |
| **CSS Framework** | Bootstrap 5, Bootstrap Icons |
| **Mã hóa mật khẩu** | BCrypt.Net |
| **Authentication** | Cookie Authentication + JWT Bearer |
| **API Documentation** | Swagger / OpenAPI |
| **IDE** | Visual Studio 2022 |

---

## 📚 Tiến trình học theo buổi

---

### 🟢 BUỔI 1 — Khởi tạo Project & Cấu trúc Solution

#### 🎯 Mục tiêu
Thiết lập nền tảng project, hiểu kiến trúc Solution nhiều tầng.

#### ⚙️ Công nghệ học
- ASP.NET Core MVC — mô hình MVC (Model - View - Controller)
- Solution với nhiều Project: `CMS.Backend` + `CMS.Data`
- Entity Framework Core — Code First approach
- SQL Server, Connection String trong `appsettings.json`

#### ✅ Chức năng thực hiện
- Tạo Solution `BaoCMS_Solution` gồm 2 project
- Tạo `ApplicationDbContext` kết nối SQL Server
- Định nghĩa entity đầu tiên: `Category` (Id, Name, Description)
- Chạy `dotnet ef migrations add InitialCreate` → tạo bảng DB
- Tạo trang chủ `HomeController` → `Index.cshtml`

#### 📁 Files tạo mới
```
CMS.Data/ApplicationDbContext.cs
CMS.Data/Entitis/Category.cs
CMS.Backend/Program.cs
CMS.Backend/Controllers/HomeController.cs
CMS.Backend/Views/Home/Index.cshtml
appsettings.json (ConnectionStrings)
```

---

### 🟢 BUỔI 2 — CRUD Danh mục Bài viết & Bài viết

#### 🎯 Mục tiêu
Thành thạo thao tác CRUD cơ bản với Entity Framework và Razor Views.

#### ⚙️ Công nghệ học
- CRUD với EF Core: `Add`, `SaveChanges`, `Find`, `Remove`
- Razor View: `asp-for`, `asp-action`, `asp-validation-for`
- `[HttpGet]` / `[HttpPost]` attributes
- `TempData` để hiển thị thông báo thành công
- `ModelState.IsValid` kiểm tra dữ liệu đầu vào
- `@Html.AntiForgeryToken()` — bảo mật form

#### ✅ Chức năng thực hiện
- **Danh mục bài viết (Category):** Xem danh sách, Thêm, Sửa, Xóa
- **Bài viết (Post):** Xem danh sách, Thêm, Sửa, Xóa
- Quan hệ 1-N: `Category` → `Post` (CategoryId)
- Lọc bài viết theo danh mục (query param `?id=`)
- Dropdown chọn chuyên mục khi tạo/sửa bài viết
- Hiển thị thông báo thành công bằng `TempData`

#### 📁 Files tạo mới
```
CMS.Data/Entitis/Post.cs
CMS.Backend/Controllers/CategoryController.cs
CMS.Backend/Controllers/PostController.cs
CMS.Backend/Views/Category/ (Index, Create, Edit)
CMS.Backend/Views/Post/ (Index, Create, Edit, Details)
```

#### 🔄 Thay đổi so với Buổi 1
- Thêm entity `Post` có quan hệ với `Category`
- Thêm 2 controller với đầy đủ CRUD
- Layout Admin (`_LayoutAdmin.cshtml`) bắt đầu được xây dựng

---

### 🟢 BUỔI 3 — Quản lý Sản phẩm & Danh mục Sản phẩm

#### 🎯 Mục tiêu
Mở rộng hệ thống sang module Thương mại điện tử, upload ảnh từ máy tính.

#### ⚙️ Công nghệ học
- `IFormFile` — upload file ảnh từ máy tính
- `IWebHostEnvironment` — lấy đường dẫn `wwwroot`
- `enctype="multipart/form-data"` trên form HTML
- `Guid.NewGuid()` — tạo tên file duy nhất
- `SelectListItem` — tạo dropdown chọn danh mục
- `[Bind]` attribute — giới hạn các trường được bind

#### ✅ Chức năng thực hiện
- **Danh mục sản phẩm (CategoryProduct):** CRUD đầy đủ
- **Sản phẩm (Product):** CRUD + upload ảnh từ máy tính
- Ảnh sản phẩm lưu vào `wwwroot/images/products/`
- Khi sửa sản phẩm: xóa ảnh cũ → upload ảnh mới
- Quan hệ 1-N: `CategoryProduct` → `Product`
- Hiển thị dropdown danh mục sản phẩm

#### 📁 Files tạo mới
```
CMS.Data/Entitis/CategoryProduct.cs
CMS.Data/Entitis/Product.cs
CMS.Backend/Controllers/CategoryProductsController.cs
CMS.Backend/Controllers/ProductsController.cs
CMS.Backend/Views/CategoryProducts/ (Index, Create, Edit)
CMS.Backend/Views/Products/ (Index, Create, Edit)
wwwroot/images/products/
```

#### 🔄 Thay đổi so với Buổi 2
- Hệ thống mở rộng sang module E-Commerce
- Upload ảnh thực từ máy tính thay vì nhập URL
- `IWebHostEnvironment` được inject vào controller

---

### 🟢 BUỔI 4 — Dữ liệu mẫu (DataSeeder) & Layout Admin

#### 🎯 Mục tiêu
Tự động khởi tạo dữ liệu mẫu, hoàn thiện giao diện Admin.

#### ⚙️ Công nghệ học
- `DataSeeder` pattern — seed dữ liệu khi khởi động
- `IServiceProvider` — lấy service trong static context
- Layout Razor (`_LayoutAdmin.cshtml`) — sidebar, navbar
- Shared Partial Views (`_ValidationScriptsPartial`)
- Bootstrap 5 — responsive admin panel

#### ✅ Chức năng thực hiện
- `DataSeeder.Initialize()` tự động tạo:
  - 2 tài khoản: `admin` / `editor`
  - 3 danh mục sản phẩm (Chuột Gaming, Không dây, Văn phòng)
  - 6 sản phẩm chuột máy tính mẫu
  - 3 danh mục bài viết + 2 bài viết mẫu
  - 2 khách hàng mẫu + đơn hàng mẫu
- Sidebar điều hướng đầy đủ cho Admin Panel
- Navbar hiển thị MSSV và tên đăng nhập

#### 📁 Files tạo/sửa
```
CMS.Backend/DataSeeder.cs           ← Mới
CMS.Backend/Views/Shared/_LayoutAdmin.cshtml  ← Hoàn thiện
Program.cs                          ← Gọi DataSeeder khi khởi động
```

#### 🔄 Thay đổi so với Buổi 3
- App tự có dữ liệu ngay khi chạy lần đầu
- Giao diện Admin thống nhất với sidebar và navbar

---

### 🟢 BUỔI 5 — Xác thực & Phân quyền (Authentication & Authorization)

#### 🎯 Mục tiêu
Bảo mật hệ thống với đăng nhập, đăng xuất, phân vai trò.

#### ⚙️ Công nghệ học
- **Cookie Authentication** — đăng nhập web admin
- `ClaimsIdentity` / `ClaimsPrincipal` — lưu thông tin user
- `[Authorize]` attribute — bảo vệ controller/action
- `[Authorize(Roles = "Admin")]` — phân quyền theo role
- `BCrypt.Net` — mã hóa mật khẩu an toàn (hash + verify)
- `HttpContext.SignInAsync` / `SignOutAsync`
- Anti-CSRF token (`[ValidateAntiForgeryToken]`)

#### ✅ Chức năng thực hiện
- **Đăng nhập** (`/Account/Login`) với username + password
- **Đăng ký** (`/Account/Register`) tài khoản mới
- **Đăng xuất** (`/Account/Logout`)
- **Phân quyền:** Chỉ Admin mới vào được `/User/*`
- Tất cả Controller có `[Authorize]` — redirect về Login nếu chưa đăng nhập
- `UserController` — quản lý thành viên (chỉ Admin)
  - Thêm / Sửa / Xóa thành viên
  - Đổi mật khẩu tùy chọn khi sửa
- Trang `AccessDenied` khi không đủ quyền
- Mật khẩu lưu DB dưới dạng BCrypt hash (không lưu plaintext)

#### 📁 Files tạo mới
```
CMS.Backend/Controllers/AccountController.cs
CMS.Backend/Controllers/UserController.cs
CMS.Backend/Views/Account/ (Login, Register, AccessDenied)
CMS.Backend/Views/User/ (Index, Create, Edit)
CMS.Data/Entitis/User.cs
Program.cs ← Thêm AddAuthentication Cookie
```

#### 🔄 Thay đổi so với Buổi 4
- Toàn bộ hệ thống được bảo vệ bằng Cookie Auth
- Thêm tầng phân quyền Role (Admin / User)
- Mật khẩu được mã hóa BCrypt

---

### 🟢 BUỔI 6 — Quản lý Khách hàng & Đơn hàng

#### 🎯 Mục tiêu
Xây dựng module quản lý đơn hàng thương mại điện tử.

#### ⚙️ Công nghệ học
- Quan hệ nhiều bảng: `Customer` → `Order` → `OrderDetail` → `Product`
- `Include().ThenInclude()` — eager loading nhiều cấp
- `OrderByDescending` — sắp xếp theo ngày tạo
- Cập nhật trạng thái đơn hàng (enum-like: 1=Chờ, 2=Xác nhận, 3=Giao, 4=Hoàn thành)

#### ✅ Chức năng thực hiện
- **Khách hàng (Customer):** Xem danh sách khách hàng
- **Đơn hàng (Orders):**
  - Xem danh sách đơn hàng kèm tên khách hàng
  - Cập nhật trạng thái đơn hàng + ghi chú
  - Xem chi tiết đơn hàng (danh sách sản phẩm, số lượng, đơn giá)
- **Chi tiết đơn hàng (OrderDetails):** Hiển thị trong trang Details
- In hóa đơn từ trang chi tiết đơn hàng

#### 📁 Files tạo mới
```
CMS.Data/Entitis/Customer.cs
CMS.Data/Entitis/Order.cs
CMS.Data/Entitis/OrderDetail.cs
CMS.Backend/Controllers/OrdersController.cs
CMS.Backend/Controllers/OrderDetailsController.cs
CMS.Backend/Controllers/CustomersController.cs
CMS.Backend/Views/Orders/ (Index, Edit, Details)
CMS.Backend/Views/Customers/ (Index)
```

#### 🔄 Thay đổi so với Buổi 5
- Mở rộng sang quan hệ 3 bảng lồng nhau
- Hệ thống đủ các module: Bài viết + Sản phẩm + Đơn hàng

---

### 🟢 BUỔI 7 — REST API & JWT Authentication

#### 🎯 Mục tiêu
Xây dựng lớp API cho phép Frontend (React) tương tác.

#### ⚙️ Công nghệ học
- **REST API** với `[ApiController]` + `[Route("api/[controller]")]`
- **JWT (JSON Web Token)** — xác thực stateless cho API
- `JwtSecurityToken` — tạo và ký token
- `[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]`
- **CORS** — cho phép React (`localhost:3000`) gọi API
- **Swagger/OpenAPI** — tài liệu hóa API tự động
- Chạy song song **Cookie Auth** (web admin) + **JWT** (API)
- `ReferenceHandler.IgnoreCycles` — tránh vòng lặp JSON

#### ✅ Chức năng thực hiện
Bộ REST API hoàn chỉnh:
| Endpoint | Mô tả |
|---|---|
| `POST /api/Auth/login` | Đăng nhập → trả về JWT Token |
| `POST /api/Auth/register` | Đăng ký tài khoản mới |
| `GET /api/Categories` | Lấy danh sách danh mục bài viết |
| `GET /api/Posts` | Lấy danh sách bài viết |
| `GET /api/CategoryProducts` | Lấy danh sách danh mục SP |
| `GET /api/Products` | Lấy danh sách sản phẩm |
| `GET /api/Customers` | Lấy danh sách khách hàng |
| `POST /api/Orders` | Tạo đơn hàng mới |
| `GET /api/Orders/{id}` | Xem chi tiết đơn hàng |
| `GET /api/Users` | Danh sách thành viên (Admin only) |

#### 📁 Files tạo mới
```
CMS.Backend/Controllers/API/AuthController.cs
CMS.Backend/Controllers/API/CategoriesController.cs
CMS.Backend/Controllers/API/PostsController.cs
CMS.Backend/Controllers/API/CategoryProductsController.cs
CMS.Backend/Controllers/API/ProductsController.cs
CMS.Backend/Controllers/API/CustomersController.cs
CMS.Backend/Controllers/API/OrdersController.cs
CMS.Backend/Controllers/API/UsersController.cs
Program.cs ← Thêm JWT, CORS, Swagger
appsettings.json ← Thêm Jwt:Key, Issuer, Audience
```

#### 🔄 Thay đổi so với Buổi 6
- Dự án có 2 lớp: MVC (admin web) + REST API (cho mobile/React)
- Bổ sung Swagger UI để test API tại `/swagger`
- CORS mở cho `http://localhost:3000`

---

### 🟢 BUỔI 8 — Upload Ảnh Thực từ Máy Tính & Hoàn thiện CMS

#### 🎯 Mục tiêu
Hoàn thiện tính năng upload ảnh thực từ máy tính, cập nhật đầy đủ tất cả module.

#### ⚙️ Công nghệ học
- `IFormFile` + `IWebHostEnvironment` — upload ảnh chuẩn production
- `FileReader API` (JavaScript) — xem trước ảnh ngay trên trình duyệt
- `enctype="multipart/form-data"` bắt buộc trên form upload
- `ModelState.Remove("ImageUrl")` — bỏ qua validation URL khi dùng file
- `dotnet ef migrations add` / `dotnet ef database update` — cập nhật schema DB
- `sqlcmd` — chạy SQL trực tiếp khi cần thêm cột không dừng server

#### ✅ Chức năng thực hiện

**📌 Module Bài viết (Post)**
- Trang **Thêm bài viết**: chọn ảnh từ máy tính + preview ngay
- Trang **Sửa bài viết**: hiển thị ảnh hiện tại + chọn ảnh mới từ máy
- Ảnh lưu vào `wwwroot/images/posts/`

**📌 Module Danh mục Bài viết (Category)**
- Trang **Thêm danh mục**: chọn ảnh từ máy + preview
- Trang **Sửa danh mục**: hiển thị ảnh cũ + chọn ảnh mới
- Ảnh lưu vào `wwwroot/images/categories/`

**📌 Module Danh mục Sản phẩm (CategoryProduct)**
- Thêm trường `ImageUrl` vào model + migration DB
- Trang **Thêm danh mục SP**: chọn ảnh từ máy + preview
- Trang **Sửa danh mục SP**: hiển thị ảnh cũ + chọn ảnh mới
- Trang **Danh sách**: hiển thị cột ảnh thumbnail (70×55px)
- Ảnh lưu vào `wwwroot/images/category-products/`

**📌 Tính năng chung cho tất cả Upload**
- Nút **Choose File** thay thế hoàn toàn ô nhập URL
- Preview ảnh ngay sau khi chọn (dùng `FileReader`)
- Nếu không chọn ảnh mới → **giữ nguyên ảnh cũ** trong DB
- Đường dẫn dùng `_env.WebRootPath` (chuẩn production)

#### 📁 Files sửa đổi
```
CMS.Data/Entitis/CategoryProduct.cs    ← Thêm ImageUrl
CMS.Data/Migrations/..._AddImageUrlToCategoryProduct.cs ← Migration mới
CMS.Backend/Controllers/PostController.cs           ← Inject IWebHostEnvironment
CMS.Backend/Controllers/CategoryController.cs       ← Inject IWebHostEnvironment
CMS.Backend/Controllers/CategoryProductsController.cs ← Inject IWebHostEnvironment + IFormFile
CMS.Backend/Views/Post/Create.cshtml               ← File upload + preview
CMS.Backend/Views/Post/Edit.cshtml                 ← File upload + ảnh cũ + preview
CMS.Backend/Views/Category/Create.cshtml           ← File upload + preview
CMS.Backend/Views/Category/Edit.cshtml             ← File upload + ảnh cũ + preview
CMS.Backend/Views/CategoryProducts/Create.cshtml   ← File upload + preview
CMS.Backend/Views/CategoryProducts/Edit.cshtml     ← File upload + ảnh cũ + preview
CMS.Backend/Views/CategoryProducts/Index.cshtml    ← Thêm cột Ảnh
```

#### 🔄 Thay đổi so với Buổi 7
- Thống nhất tất cả module dùng upload file thay vì nhập URL
- Thêm tính năng xem trước ảnh (preview) real-time
- Migration thêm cột `ImageUrl` cho bảng `CategoryProducts`
- Giao diện danh sách hiển thị ảnh thumbnail

---

## 🗄️ Sơ đồ Database

```
Users
├── Id (PK)
├── Username
├── PasswordHash (BCrypt)
├── FullName
└── Role (Admin / User)

Categories (Danh mục Bài viết)
├── Id (PK)
├── Name
├── Description
├── ImageUrl
└── Posts[] (1-N)

Posts (Bài viết)
├── Id (PK)
├── Title
├── Content
├── ImageUrl
├── CreatedDate
└── CategoryId (FK → Categories)

CategoryProducts (Danh mục Sản phẩm)
├── Id (PK)
├── Name
├── Description
├── ImageUrl          ← Thêm ở Buổi 8
└── Products[] (1-N)

Products (Sản phẩm)
├── Id (PK)
├── Name
├── Description
├── Price
├── StockQuantity
├── ImageUrl
└── CategoryProductId (FK → CategoryProducts)

Customers (Khách hàng)
├── Id (PK)
├── FullName
├── Email
├── Phone
├── Address
└── Password

Orders (Đơn hàng)
├── Id (PK)
├── OrderDate
├── Status (1=Chờ, 2=XN, 3=Giao, 4=Hoàn thành)
├── Notes
├── CustomerId (FK → Customers)
└── OrderDetails[] (1-N)

OrderDetails (Chi tiết đơn hàng)
├── Id (PK)
├── Quantity
├── UnitPrice
├── OrderId (FK → Orders)
└── ProductId (FK → Products)
```

---

## 🚀 Hướng dẫn chạy dự án

### Yêu cầu hệ thống
- .NET SDK 8.0+
- SQL Server / SQL Express
- Visual Studio 2022

### Các bước chạy

```bash
# 1. Clone / mở Solution
# Mở file BaoCMS_Solution.sln bằng Visual Studio

# 2. Cập nhật Connection String
# Sửa file CMS.Backend/appsettings.json
# "DefaultConnection": "Server=TÊN_MÁY\\SQLEXPRESS;Database=BaoCMS_DB;..."

# 3. Tạo Database
dotnet ef database update --project CMS.Data --startup-project CMS.Backend

# 4. Chạy ứng dụng
# Nhấn F5 trong Visual Studio hoặc:
dotnet run --project CMS.Backend
```

### Tài khoản mặc định
| Tài khoản | Mật khẩu | Vai trò |
|---|---|---|
| `admin` | `123456` | Admin (toàn quyền) |
| `editor` | `123456` | User (xem + đăng bài) |

### Swagger API
Truy cập `https://localhost:{port}/swagger` để xem và test tất cả API.

---

## 📂 Cấu trúc thư mục ảnh upload

```
wwwroot/
└── images/
    ├── posts/              ← Ảnh bài viết
    ├── categories/         ← Ảnh danh mục bài viết
    ├── category-products/  ← Ảnh danh mục sản phẩm
    └── products/           ← Ảnh sản phẩm
```

---

## 📈 Tóm tắt tiến trình phát triển

| Buổi | Tính năng chính | Số bảng DB | Công nghệ mới |
|---|---|---|---|
| 1 | Khởi tạo, Category CRUD | 1 | EF Core, MVC, Migration |
| 2 | Post CRUD, quan hệ 1-N | 2 | ModelState, TempData, AntiForgery |
| 3 | Sản phẩm + Upload ảnh | 4 | IFormFile, IWebHostEnvironment |
| 4 | DataSeeder, Layout Admin | 4 | DataSeeder, Razor Layout |
| 5 | Đăng nhập, Phân quyền | 5 | Cookie Auth, BCrypt, [Authorize] |
| 6 | Khách hàng, Đơn hàng | 8 | Include().ThenInclude(), Relations |
| 7 | REST API + JWT | 8 | JWT, CORS, Swagger, ApiController |
| 8 | Upload ảnh toàn hệ thống | 8+migration | FileReader JS, Preview, WebRootPath |

---

*© 2026 - CMS Backend - Sinh viên: Lê Gia Bảo (CCQ2311F)*
