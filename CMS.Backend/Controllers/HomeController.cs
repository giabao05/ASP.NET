using System.Diagnostics;
using CMS.Data;
using CMS.Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly ApplicationDbContext _context;

        public HomeController(ILogger<HomeController> logger, ApplicationDbContext context)
        {
            _logger = logger;
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            var currentYear = System.DateTime.Now.Year;

            var model = new DashboardViewModel
            {
                TotalOrders = await _context.Orders.CountAsync(),
                TotalProducts = await _context.Products.CountAsync(),
                TotalCustomers = await _context.Customers.CountAsync(),
                TotalRevenue = await _context.OrderDetails.SumAsync(od => (decimal?)(od.Quantity * od.UnitPrice)) ?? 0
            };

            // Tính doanh thu theo từng tháng trong năm nay
            var ordersThisYear = await _context.Orders
                .Include(o => o.OrderDetails)
                .Where(o => o.OrderDate.Year == currentYear)
                .ToListAsync();

            for (int i = 1; i <= 12; i++)
            {
                var revenueMonth = ordersThisYear
                    .Where(o => o.OrderDate.Month == i)
                    .SelectMany(o => o.OrderDetails)
                    .Sum(od => (decimal?)(od.Quantity * od.UnitPrice)) ?? 0;
                
                model.MonthlyRevenue[i - 1] = revenueMonth;
            }

            // Đơn hàng gần đây
            model.RecentOrders = await _context.Orders
                .Include(o => o.OrderDetails)
                .Include(o => o.Customer)
                .OrderByDescending(o => o.OrderDate)
                .Take(5)
                .ToListAsync();

            // Top Sản phẩm bán chạy
            model.TopSellingProducts = await _context.OrderDetails
                .Include(od => od.Product)
                .GroupBy(od => new { od.ProductId, od.Product.Name, od.Product.ImageUrl })
                .Select(g => new ProductSalesViewModel
                {
                    ProductId = g.Key.ProductId,
                    ProductName = g.Key.Name,
                    ImageUrl = g.Key.ImageUrl,
                    TotalQuantitySold = g.Sum(od => od.Quantity),
                    TotalRevenue = g.Sum(od => od.Quantity * od.UnitPrice)
                })
                .OrderByDescending(p => p.TotalQuantitySold)
                .Take(5)
                .ToListAsync();

            return View(model);
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}