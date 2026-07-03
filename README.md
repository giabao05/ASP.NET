# 📦 BaoCMS - Hệ thống Thương mại Điện tử (CMS Backend & React Frontend)

> **Sinh viên:** Lê Gia Bảo  
> **MSSV:** 2123110193 | **Lớp:** CCQ2311F  
> **Môn học:** Lập trình ASP.NET  
> **Thời gian thực hiện:** Buổi 1 → Buổi 10 (2026)

---

## 🏗️ Kiến trúc tổng quan

Dự án được xây dựng theo mô hình **Headless CMS / API-First**, tách biệt hoàn toàn giữa Backend (ASP.NET Core) và Frontend (ReactJS), kết nối với nhau thông qua RESTful API và xác thực bằng JWT (JSON Web Token).

```text
BaoCMS_Solution/
├── CMS.Backend/          ← Web App (MVC + API Controllers, Views, wwwroot)
│   ├── Controllers/      ← MVC Controllers (quản lý giao diện Admin)
│   │   ├── API/          ← REST API Controllers (phục vụ Frontend React)
│   │   ├── AccountController.cs, CategoryController.cs, ProductsController.cs...
│   ├── Views/            ← Razor Views (.cshtml) - Giao diện Admin quản trị
│   ├── wwwroot/          ← Static files (CSS, JS, hình ảnh upload sản phẩm/bài viết)
│   ├── DataSeeder.cs     ← Tự động tạo dữ liệu mẫu (Mock Data) khi khởi động DB
│   └── Program.cs        ← Cấu hình DI, Middleware, JWT, CORS, Pipeline
├── CMS.Data/             ← Tầng dữ liệu (Entity, DbContext, Migrations)
│   ├── Entitis/          ← Models định nghĩa DB Schema (Product, Order, Customer...)
│   ├── Migrations/       ← Lịch sử thay đổi cấu trúc Database (EF Core)
│   └── ApplicationDbContext.cs ← Cấu hình kết nối SQL Server & DbSet
└── cms.frontend/         ← Ứng dụng Frontend ReactJS (SPA)
    ├── src/
    │   ├── api/          ← Axios Client cấu hình base URL & Token Interceptor
    │   ├── components/   ← UI Components (Header, Footer, ProductCard, PostCard)
    │   ├── context/      ← React Context (AuthContext, CartContext) để quản lý Global State
    │   ├── pages/        ← Các trang SPA (home, shop, cart, checkout, profile, support, blog...)
    │   └── services/     ← Các hàm gọi API (Auth, Product, Category, Order...)
    └── package.json
```

---

## 🌟 Tính Năng Nổi Bật (Key Features)

Dự án là một hệ thống Ecommerce & CMS hoàn chỉnh, phục vụ cho hai đối tượng chính: Khách hàng mua sắm (Frontend) và Ban Quản Trị (Backend CMS).

### 🛒 Dành cho Khách hàng (Frontend ReactJS)
- **Giao diện Gaming (Dark Mode):** Thiết kế hiện đại, lấy tông màu tối và hiệu ứng Neon Red làm chủ đạo, đem lại cảm giác cao cấp và chuyên nghiệp.
- **Tìm kiếm thông minh bằng Hình ảnh (Image Search):** Khách hàng có thể upload một hình ảnh bất kỳ. Hệ thống sẽ sử dụng thuật toán Băm (MD5 Hashing) để so sánh cấu trúc ảnh gốc trên Server và chuyển hướng trực tiếp tới sản phẩm đó nếu khớp.
- **Giỏ hàng & Thanh toán (Cart & Checkout):** 
  - Quản lý trạng thái giỏ hàng toàn cục qua `CartContext` & LocalStorage.
  - Form Thanh toán đặt hàng tích hợp lưu thông tin tự động vào cơ sở dữ liệu.
- **Hồ sơ cá nhân & Theo dõi Đơn hàng:** Xem lịch sử mua hàng, trạng thái đơn (Đang giao, Chờ duyệt, Hoàn thành), thay đổi Avatar và Địa chỉ giao hàng.
- **Bảo mật Tài khoản (OTP & JWT):** 
  - Đăng nhập, Đăng ký bằng JWT Token an toàn.
  - **Quên mật khẩu & Đổi mật khẩu** gửi mã xác thực (OTP) qua Email thật (SMTP Gmail).
- **Tin tức & Liên hệ (Blog & Contact):** Đọc tin tức công nghệ đa nền tảng. Trang Liên hệ có tích hợp bản đồ Google Maps tương tác và tự động bắn form vào Email hệ thống.

### 🛡️ Dành cho Quản trị viên (Backend ASP.NET MVC)
- **Dashboard Thống kê (Bảng Điều Khiển):** Hiển thị tổng quan Doanh thu, số Đơn hàng, Khách hàng, Sản phẩm. Vẽ biểu đồ doanh thu theo tháng trực quan (sử dụng Chart.js) và vinh danh Top 5 Sản phẩm bán chạy nhất.
- **Quản lý Sản phẩm & Danh mục:** Đầy đủ thao tác Thêm/Xóa/Sửa. Hỗ trợ Upload file hình ảnh sản phẩm vật lý lưu trữ trực tiếp vào Server (`wwwroot/images`).
- **Quản lý Đơn hàng (Order Management):** Duyệt đơn hàng nhanh, xem chi tiết hóa đơn (Tên khách, sđt, địa chỉ, các món hàng đã mua, tổng tiền) và thay đổi trạng thái giao hàng.
- **Quản lý Tài khoản (Users/Customers):** Hệ thống phân quyền chặt chẽ bằng Cookie Authentication. Tự động đồng bộ hóa thông tin Khách hàng khi có thành viên mới đăng ký từ Frontend.
- **RESTful API Backend:** Cung cấp hàng chục API chuẩn REST cho Frontend, được tài liệu hóa rõ ràng qua **Swagger UI**.

---

## 🛠️ Công nghệ sử dụng xuyên suốt

| Thành phần | Công nghệ | Chi tiết ứng dụng trong dự án |
|---|---|---|
| **Backend Framework** | ASP.NET Core 8.0 | Xây dựng API và giao diện quản trị Admin bằng mô hình MVC. |
| **Frontend Framework** | ReactJS 18, SPA | Xây dựng giao diện người dùng mua hàng trực tuyến (Single Page App). |
| **Routing & HTTP** | React Router DOM, Axios | Chuyển trang không reload (React Router) & Gọi API Backend (Axios). |
| **ORM & Database** | EF Core 8.0, SQL Server | Quản lý cơ sở dữ liệu qua Code-First, tự động gen schema từ C# Model. |
| **Giao diện (UI)** | Bootstrap 5, CSS3 | Thiết kế Responsive, Grid layout, sử dụng Bootstrap Icons. |
| **Bảo mật & Xác thực**| BCrypt.Net, JWT Bearer | Mã hóa mật khẩu người dùng (BCrypt), cấp token truy cập API (JWT). |
| **Công cụ Dev** | VS 2022, VS Code, Git | Quản lý source code, debug và chạy song song 2 server. |

---

## 📚 Tiến trình thực hiện chi tiết (Từ Buổi 1 đến Buổi 10)

Dưới đây là tài liệu chi tiết bám sát vào từng dòng code và kiến trúc thực tế được phát triển qua 10 buổi thực hành:

### 🟢 BUỔI 1 — Khởi tạo Project & Thiết kế Cấu trúc Backend
- **Nội dung:** Thiết lập nền tảng dự án, chia tách project và thiết lập Entity Framework.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Khởi tạo Solution `BaoCMS_Solution` gồm hai Project `CMS.Backend` và `CMS.Data`.
  - Cấu hình chuỗi kết nối (Connection String) `BaoCMS_DB` tới SQL Server trong `appsettings.json`.
  - Xây dựng lớp `ApplicationDbContext` kế thừa `DbContext`.
  - Định nghĩa thực thể đầu tiên `Category` (Danh mục bài viết).
  - Áp dụng Code-First Migration (`InitialCreate`) để tự động khởi tạo bảng SQL.

### 🟢 BUỔI 2 — CRUD Danh mục Bài viết & Bài viết (Blog Module)
- **Nội dung:** Thực hiện thao tác thêm/xóa/sửa/xem cơ bản với MVC.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Tạo Entity `Post` (Bài viết) và cấu hình khóa ngoại `CategoryId` tạo quan hệ 1-Nhiều với `Category`.
  - Viết `CategoryController` và `PostController` để thực hiện Create, Read, Update, Delete.
  - Sử dụng Razor View (`Create.cshtml`, `Edit.cshtml`, `Index.cshtml`) để render form HTML và danh sách.
  - Xử lý Validation với Model State (ví dụ: Không được để trống Tiêu đề bài viết).

### 🟢 BUỔI 3 — Quản lý Sản phẩm, Danh mục & Xử lý Upload Ảnh
- **Nội dung:** Mở rộng sang Module E-commerce và xử lý file tĩnh.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Khai báo Entity `CategoryProduct` (Danh mục SP) và `Product` (Sản phẩm với thuộc tính Price, StockQuantity).
  - Viết logic Upload hình ảnh sử dụng `IFormFile` và `IWebHostEnvironment` trong `ProductsController`.
  - Lưu trữ file ảnh vật lý vào thư mục `wwwroot/images` và lưu tên file `ImageUrl` vào Database.
  - Tạo `CategoryProductsController` và giao diện Razor View tương ứng.

### 🟢 BUỔI 4 — Khởi tạo Dữ liệu (Data Seeding) & Giao diện Admin
- **Nội dung:** Xây dựng Layout quản trị và tự động hóa Data.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Viết tệp `DataSeeder.cs` (chứa 8900 bytes logic) để tự động Insert hàng chục bản ghi mẫu cho Categories, Products, Users, Posts khi chạy dự án.
  - Tích hợp Layout Template Bootstrap 5 vào `Views/Shared/_LayoutAdmin.cshtml`.
  - Xây dựng Menu Sidebar đa cấp, Breadcrumb, Dashboard hiển thị tổng quan.
  - Quản lý điều hướng URL bằng `asp-controller` và `asp-action`.

### 🟢 BUỔI 5 — Bảo mật: Cookie Authentication & Role
- **Nội dung:** Quản lý tài khoản Admin và bảo mật các trang quản trị.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Khai báo bảng `User` lưu trữ Username, PasswordHash và Role (Quản trị viên / Khách).
  - Tích hợp thư viện `BCrypt.Net` vào `AccountController` để Hash mật khẩu trước khi lưu và Verify khi Đăng nhập.
  - Đăng ký `AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)` trong `Program.cs`.
  - Khóa toàn bộ Route bằng Attribute `[Authorize]`, chỉ Admin mới truy cập được các Controller MVC quản lý dữ liệu.

### 🟢 BUỔI 6 — Quản lý Khách hàng & Quy trình Xử lý Đơn hàng
- **Nội dung:** Hoàn thiện sơ đồ thực thể E-commerce (Orders, Customers).
- **Chi tiết triển khai (Thực tế Source Code):**
  - Bổ sung 3 bảng quan trọng: `Customer` (Khách vãng lai/Thành viên), `Order` (Phiếu đặt hàng) và `OrderDetail` (Chi tiết các mặt hàng trong phiếu).
  - Viết `OrdersController` và `OrderDetailsController`.
  - Dùng `Include()` và `ThenInclude()` của LINQ để truy vấn Order kèm Customer và Product bên trong View `Details.cshtml`.
  - Cập nhật Enum trạng thái: Chờ xử lý, Đã thanh toán, Đang giao hàng, Hoàn thành.

### 🟢 BUỔI 7 — Xây dựng RESTful Web API & Cấu hình CORS
- **Nội dung:** Chuyển đổi ứng dụng để phục vụ kiến trúc Headless SPA.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Tạo thư mục `Controllers/API` riêng biệt với 9 Controller trả về JSON: `AuthController.cs`, `ProductsController.cs`, `OrdersController.cs`, `CategoryProductsController.cs` v.v.
  - Sử dụng Route chuẩn RESTful: `[Route("api/[controller]")]`.
  - Tích hợp Swagger (Swashbuckle) để cung cấp tài liệu API.
  - Đăng ký `AddCors` Policy để bỏ chặn lỗi Cross-Origin từ cổng `localhost:3000` của ReactJS.

### 🟢 BUỔI 8 — Khởi tạo Frontend ReactJS & Gọi API
- **Nội dung:** Bắt đầu phát triển giao diện người dùng với React.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Tạo React App `cms.frontend` bằng NPM.
  - Thiết lập cấu trúc module SPA trong thư mục `src/pages` bao gồm: `home`, `shop`, `blog`, `support`.
  - Cấu hình thư mục `src/api/` với axiosClient đính kèm `BaseURL`.
  - Khởi tạo Components tái sử dụng như `Header`, `Footer`, `ProductCard`, `PostCard`.
  - Fetch dữ liệu bằng `useEffect` từ `/api/products` và `/api/posts` để render màn hình Home và Shop.

### 🟢 BUỔI 9 — JWT Authentication & Chức năng Giỏ Hàng (Cart Context)
- **Nội dung:** Tích hợp xác thực Token và quản lý trạng thái mua hàng.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Ở Backend: Viết Endpoint `/api/auth/login` phát hành JWT Token với `JwtSecurityTokenHandler`.
  - Ở Frontend: Dùng React Context API (`AuthContext` & `CartContext`) tại thư mục `src/context/` để tạo Global State.
  - Lưu Token JWT và `CartItems` (giỏ hàng) vào LocalStorage.
  - Tạo Component trang Giỏ hàng (`pages/cart`) và Trang Thanh toán (`pages/checkout`).
  - Gọi API `POST /api/orders` với Header `Bearer {Token}` và Payload chứa thông tin giao hàng + Mảng sản phẩm đã chọn.

### 🟢 BUỔI 10 — Tối ưu Trải nghiệm (Lọc Sản Phẩm) & Hồ Sơ Người Dùng
- **Nội dung:** Hoàn thiện UX/UI và ra mắt hệ thống hoàn chỉnh.
- **Chi tiết triển khai (Thực tế Source Code):**
  - Trang Shop: Xây dựng `ShopSidebar` để fetch danh sách Category từ API và Lọc sản phẩm theo Category (Local Filtering kết hợp `useMemo`).
  - Trang Profile (`pages/profile/`): Hiển thị Lịch sử đơn hàng của User đang đăng nhập bằng việc parse JWT Payload lấy Email.
  - Chức năng Blogs & Bài viết chi tiết: Cho phép xem tin tức, chia trang `pages/blog-detail/`.
  - Xây dựng các trang tĩnh Hỗ trợ khách hàng: `pages/support/FAQ.jsx`.

### 🟢 BUỔI 11 — Mở rộng Tính năng Nâng cao & Fix Bugs
- **Nội dung:** Bổ sung các tính năng tiện ích thực tế, Email, Tìm kiếm thông minh và sửa lỗi hệ thống.
- **Chi tiết triển khai (Thực tế Source Code):**
  - **Liên hệ & Gửi Email:** Tích hợp SMTP Gmail (`EmailHelper`) để gửi Email thực tế khi khách hàng điền Form Liên hệ. Tích hợp gửi mã OTP khi người dùng Quên mật khẩu.
  - **Bản đồ Google Maps:** Nhúng vị trí chính xác của Trường Cao đẳng Công Thương TP.HCM vào trang Liên hệ.
  - **Tìm kiếm bằng Hình ảnh:** Viết API `POST /api/products/search-by-image` sử dụng thuật toán Băm (MD5 Hashing) để so sánh file ảnh khách tải lên với dữ liệu trong Server, từ đó chuyển hướng trực tiếp đến trang chi tiết sản phẩm.
  - **Giao diện Gaming (Dark Mode):** Cải tiến và đồng bộ hóa giao diện trang Tin tức (Blog) và Chi tiết tin tức theo phong cách Dark Mode/Neon Red cực "chiến".
  - **Đồng bộ hóa Dữ liệu Khách hàng:** Cập nhật luồng Đăng ký (`AuthController`), tự động sinh bản ghi vào bảng `Customers` khi một `User` mới đăng ký thành công.
  - **Xử lý Bugs:** Khắc phục lỗi Swagger (`[FromForm] IFormFile`), lỗi Connection Timeout của SQL Server Express, lỗi null khi tính tổng doanh thu trong Dashboard, và điều chỉnh đúng liên kết các nút chức năng (như Xem Chi tiết Đơn hàng).

---

## 🗄️ Sơ đồ Dữ Liệu Thực Thể (ERD)

Sơ đồ thể hiện cấu trúc các bảng trong SQL Server và mối quan hệ giữa chúng (Sử dụng Entity Framework Core).

```mermaid
erDiagram
    USERS {
        int Id PK
        string Username
        string PasswordHash
        string FullName
        string AvatarUrl
        string Role "Admin / User"
    }
    
    CATEGORY_PRODUCTS {
        int Id PK
        string Name
        string Description
        string ImageUrl
    }
    
    PRODUCTS {
        int Id PK
        string Name
        string Description
        decimal Price
        int StockQuantity
        string ImageUrl
        int CategoryProductId FK
    }
    
    CATEGORIES {
        int Id PK
        string Name
        string Description
        string ImageUrl
    }
    
    POSTS {
        int Id PK
        string Title
        string Content
        string ImageUrl
        datetime CreatedDate
        int CategoryId FK
    }
    
    CUSTOMERS {
        int Id PK
        string FullName
        string Email
        string Phone
        string Address
        string Password
    }
    
    ORDERS {
        int Id PK
        datetime OrderDate
        int Status "1:Chờ, 2:Đã TT, 3:Đang giao, 4:Hoàn thành, 5:Hủy"
        string Notes
        int CustomerId FK
    }
    
    ORDER_DETAILS {
        int Id PK
        int Quantity
        decimal UnitPrice
        int OrderId FK
        int ProductId FK
    }

    CATEGORY_PRODUCTS ||--o{ PRODUCTS : "contains"
    CATEGORIES ||--o{ POSTS : "contains"
    CUSTOMERS ||--o{ ORDERS : "places"
    ORDERS ||--o{ ORDER_DETAILS : "has"
    PRODUCTS ||--o{ ORDER_DETAILS : "included in"
```

---

## 📐 Sơ Đồ Kiến Trúc Hệ Thống (Architecture Diagram)

Sơ đồ mô tả luồng tương tác giữa Người dùng, Ứng dụng Frontend (React), Backend API (ASP.NET) và Database.

```mermaid
graph TD
    subgraph Client [Frontend - ReactJS SPA]
        UI[Giao diện React Router]
        Context[Context API: Auth, Cart]
        Axios[Axios HTTP Client]
        LocalStore[(LocalStorage: JWT, CartData)]
    end

    subgraph Server [Backend - ASP.NET Core 8]
        API[Web API Controllers]
        MVC[MVC Controllers - CMS Panel]
        Auth[JWT & Cookie Authentication]
        EF[Entity Framework Core]
    end

    subgraph Database [Cơ Sở Dữ Liệu]
        SQL[(SQL Server)]
    end

    %% Tương tác Frontend
    UI <-->|Quản lý trạng thái| Context
    UI -->|Gọi API| Axios
    Context <-->|Lưu JWT/Giỏ hàng| LocalStore

    %% Frontend gọi Backend
    Axios -- "HTTP (JSON) + JWT Bearer" --> API

    %% Tương tác Backend
    API <-->|Check Token| Auth
    MVC <-->|Check Cookie| Auth
    API <-->|Truy vấn dữ liệu| EF
    MVC <-->|Truy vấn dữ liệu| EF

    %% Backend gọi Database
    EF -- "LINQ / Sinh câu lệnh SQL tự động" <--> SQL

    %% Style
    classDef react fill:#61dafb,stroke:#333,stroke-width:2px,color:#000;
    classDef dotNet fill:#512bd4,stroke:#333,stroke-width:2px,color:#fff;
    classDef db fill:#f29111,stroke:#333,stroke-width:2px,color:#fff;
    
    class UI,Context,Axios,LocalStore react;
    class API,MVC,Auth,EF dotNet;
    class SQL db;
```

---

## 🛒 Quy Trình Đặt Hàng & Thanh Toán (Checkout Flow)

Sơ đồ luồng thể hiện các bước từ khi khách hàng chọn sản phẩm đến khi hệ thống lưu đơn hàng.

```mermaid
sequenceDiagram
    participant U as Khách hàng (React)
    participant C as Cart Context (React)
    participant A as Axios API Client
    participant B as ASP.NET Backend API
    participant DB as SQL Server
    
    U->>C: Nhấn "Thêm vào giỏ hàng"
    C-->>U: Cập nhật Icon Giỏ hàng (LocalStorage)
    U->>U: Vào trang Giỏ hàng & Điền form Checkout
    U->>A: Nhấn "Xác nhận đặt hàng"
    A->>B: POST /api/orders (Kèm JWT Token, Thông tin KH, Cart Items)
    B->>B: Validate dữ liệu & Xác thực Token
    B->>DB: Insert Customer (Nếu chưa có)
    B->>DB: Insert Order (CustomerId, Status=1)
    B->>DB: Insert OrderDetails (Lặp qua từng sản phẩm)
    B->>DB: Cập nhật StockQuantity (Trừ đi số lượng đã mua)
    DB-->>B: Trả về trạng thái thành công
    B-->>A: HTTP 200 OK (Kèm OrderId)
    A-->>C: Xóa giỏ hàng (Clear Cart)
    C-->>U: Chuyển hướng sang trang Thành Công
```

---

## 🚀 Hướng dẫn chạy dự án

### Yêu cầu hệ thống
- .NET SDK 8.0+
- Node.js & npm (để chạy React)
- SQL Server / SQL Express

### Các bước chạy Backend
```bash
# 1. Mở file BaoCMS_Solution.sln bằng Visual Studio
# 2. Cập nhật Connection String trong CMS.Backend/appsettings.json
# "DefaultConnection": "Server=TÊN_MÁY\\SQLEXPRESS;Database=BaoCMS_DB;..."

# 3. Tạo Database và chèn dữ liệu mẫu (nếu chưa có)
dotnet ef database update --project CMS.Data --startup-project CMS.Backend

# 4. Chạy ứng dụng Backend (Sẽ khởi động cổng 7130)
dotnet run --project CMS.Backend
```

### Các bước chạy Frontend
```bash
# 1. Di chuyển vào thư mục frontend
cd cms.frontend

# 2. Cài đặt thư viện
npm install

# 3. Chạy ứng dụng Frontend (Sẽ khởi động cổng 3000)
npm start
```

### 🔑 Tài khoản mặc định hệ thống
*Lưu ý: Chạy Backend sẽ tự động Seed dữ liệu các tài khoản này.*

| Phân hệ | Url | Tài khoản | Mật khẩu | Chức năng |
|---|---|---|---|---|
| **CMS Panel (Quản trị)** | `https://localhost:7130` | `admin1` | `123456` | Quản lý sản phẩm, đơn hàng |
| **React Shop (Khách hàng)** | `http://localhost:3000` | `khachhang@gmail.com` | `123456` | Mua hàng, xem lịch sử đơn |

---
*© 2026 - Đồ án Lập Trình ASP.NET - Lê Gia Bảo (CCQ2311F)*
