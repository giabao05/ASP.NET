using CMS.Data;
using CMS.Data.Entitis;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Linq;

namespace CMS.Backend
{
    public static class DataSeeder
    {
        public static void Initialize(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            // 1. Seed Users (Tài khoản Quản trị)
            if (!context.Users.Any())
            {
                context.Users.AddRange(
                    new User { Username = "admin", PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456"), FullName = "Quản trị viên", Role = "Admin" },
                    new User { Username = "editor", PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456"), FullName = "Biên tập viên", Role = "User" }
                );
                context.SaveChanges();
            }
            
            // Force reset/tạo lại tài khoản admin để đảm bảo luôn đăng nhập được
            var adminUser = context.Users.FirstOrDefault(u => u.Username == "admin");
            if (adminUser == null)
            {
                adminUser = new User { Username = "admin", PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456"), FullName = "Quản trị viên", Role = "Admin" };
                context.Users.Add(adminUser);
            }
            else
            {
                adminUser.PasswordHash = BCrypt.Net.BCrypt.HashPassword("123456");
            }
            context.SaveChanges();

            // 2. Seed CategoryProducts & Products (Chuột máy tính)
            if (!context.CategoryProducts.Any())
            {
                var categories = new CategoryProduct[]
                {
                    new CategoryProduct { Name = "Chuột Gaming", Description = "Chuột chuyên dụng cho game thủ với độ nhạy cao" },
                    new CategoryProduct { Name = "Chuột Không Dây", Description = "Chuột bluetooth tiện dụng, nhỏ gọn" },
                    new CategoryProduct { Name = "Chuột Văn Phòng", Description = "Chuột phổ thông bền bỉ dùng cho công việc" }
                };
                context.CategoryProducts.AddRange(categories);
                context.SaveChanges();

                var gamingCat = context.CategoryProducts.First(c => c.Name == "Chuột Gaming");
                var wirelessCat = context.CategoryProducts.First(c => c.Name == "Chuột Không Dây");
                var officeCat = context.CategoryProducts.First(c => c.Name == "Chuột Văn Phòng");

                var products = new Product[]
                {
                    new Product { Name = "Logitech G Pro X Superlight", Price = 2990000m, StockQuantity = 50, Description = "Chuột siêu nhẹ, cảm biến HERO 25K.", ImageUrl = "https://images.unsplash.com/photo-1527814050087-379381547969?auto=format&fit=crop&q=80&w=500", CategoryProductId = gamingCat.Id },
                    new Product { Name = "Razer DeathAdder V3 Pro", Price = 3200000m, StockQuantity = 30, Description = "Thiết kế công thái học cực tốt cho tay phải.", ImageUrl = "https://images.unsplash.com/photo-1615663245857-ac93bb7c3c9c?auto=format&fit=crop&q=80&w=500", CategoryProductId = gamingCat.Id },
                    new Product { Name = "Logitech MX Master 3S", Price = 2500000m, StockQuantity = 100, Description = "Nâng cấp cuộn MagSpeed, mắt đọc 8000 DPI.", ImageUrl = "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&q=80&w=500", CategoryProductId = wirelessCat.Id },
                    new Product { Name = "Apple Magic Mouse 2", Price = 1990000m, StockQuantity = 80, Description = "Thiết kế tối giản sang trọng, chạm cảm ứng.", ImageUrl = "https://images.unsplash.com/photo-1512808061614-257a41ec0ecb?auto=format&fit=crop&q=80&w=500", CategoryProductId = wirelessCat.Id },
                    new Product { Name = "Dell MS116", Price = 150000m, StockQuantity = 500, Description = "Chuột có dây phổ thông cho công sở.", ImageUrl = "https://images.unsplash.com/photo-1605773527852-c546a8584ea3?auto=format&fit=crop&q=80&w=500", CategoryProductId = officeCat.Id },
                    new Product { Name = "Logitech M170", Price = 200000m, StockQuantity = 300, Description = "Chuột không dây giá rẻ, pin trâu 12 tháng.", ImageUrl = "https://images.unsplash.com/photo-1527814050087-379381547969?auto=format&fit=crop&q=80&w=500", CategoryProductId = officeCat.Id }
                };
                context.Products.AddRange(products);
                context.SaveChanges();
            }

            // 3. Seed Blog Categories & Posts (Danh mục bài viết & Bài viết)
            if (!context.Categories.Any())
            {
                var blogCategories = new Category[]
                {
                    new Category { Name = "Tin tức công nghệ", Description = "Cập nhật mới nhất về gear", ImageUrl = "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3" },
                    new Category { Name = "Khuyến mãi", Description = "Ưu đãi hấp dẫn", ImageUrl = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da" },
                    new Category { Name = "Đánh giá sản phẩm", Description = "Review chi tiết chuột", ImageUrl = "https://images.unsplash.com/photo-1588508065123-287b28e01397" }
                };
                context.Categories.AddRange(blogCategories);
                context.SaveChanges();

                var newsCat = context.Categories.First(c => c.Name == "Tin tức công nghệ");
                var reviewCat = context.Categories.First(c => c.Name == "Đánh giá sản phẩm");

                var posts = new Post[]
                {
                    new Post { Title = "Top 5 chuột gaming tốt nhất 2026", Content = "<p>Đây là danh sách những chú chuột được các game thủ chuyên nghiệp tin dùng nhất...</p>", CreatedDate = DateTime.Now, CategoryId = reviewCat.Id, ImageUrl = "https://images.unsplash.com/photo-1593640408182-31c70c8268f5" },
                    new Post { Title = "Razer ra mắt công nghệ cảm biến quang học mới", Content = "<p>Cảm biến Focus+ được nâng cấp với DPI lên tới 30.000...</p>", CreatedDate = DateTime.Now.AddDays(-2), CategoryId = newsCat.Id, ImageUrl = "https://images.unsplash.com/photo-1615663245857-ac93bb7c3c9c" }
                };
                context.Posts.AddRange(posts);
                context.SaveChanges();
            }

            // 4. Seed Customers (Khách hàng)
            if (!context.Customers.Any())
            {
                var customers = new Customer[]
                {
                    new Customer { FullName = "Nguyễn Văn A", Email = "nguyenvana@gmail.com", Phone = "0987654321", Address = "Hà Nội", Password = "hashedpassword" },
                    new Customer { FullName = "Trần Thị B", Email = "tranthib@gmail.com", Phone = "0123456789", Address = "TP. Hồ Chí Minh", Password = "hashedpassword" }
                };
                context.Customers.AddRange(customers);
                context.SaveChanges();
            }

            // 5. Seed Orders & OrderDetails (Đơn hàng & Chi tiết đơn hàng)
            if (!context.Orders.Any() && context.Customers.Any() && context.Products.Any())
            {
                var customerA = context.Customers.First(c => c.FullName == "Nguyễn Văn A");
                var customerB = context.Customers.First(c => c.FullName == "Trần Thị B");

                var product1 = context.Products.First();
                var product2 = context.Products.Skip(1).First();

                var orders = new Order[]
                {
                    new Order { CustomerId = customerA.Id, OrderDate = DateTime.Now.AddDays(-1), Status = 1, Notes = "Giao hàng giờ hành chính" },
                    new Order { CustomerId = customerB.Id, OrderDate = DateTime.Now.AddDays(-3), Status = 2, Notes = "Khách hàng thân thiết" }
                };
                context.Orders.AddRange(orders);
                context.SaveChanges();

                var order1 = context.Orders.First(o => o.CustomerId == customerA.Id);
                var order2 = context.Orders.First(o => o.CustomerId == customerB.Id);

                var orderDetails = new OrderDetail[]
                {
                    new OrderDetail { OrderId = order1.Id, ProductId = product1.Id, Quantity = 1, UnitPrice = product1.Price },
                    new OrderDetail { OrderId = order2.Id, ProductId = product2.Id, Quantity = 2, UnitPrice = product2.Price }
                };
                context.OrderDetails.AddRange(orderDetails);
                context.SaveChanges();
            }
        }
    }
}
