using System.Diagnostics;
using CMS.Data; // Bổ sung để nhận diện ApplicationDbContext
using CMS.Backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Linq;

namespace CMS.Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly ILogger<HomeController> _logger;
        private readonly ApplicationDbContext _context; // 1. BỔ SUNG KHAI BÁO _context

        // 2. BỔ SUNG ApplicationDbContext context vào hàm khởi tạo để hệ thống tiêm vào
        public HomeController(ILogger<HomeController> logger, ApplicationDbContext context)
        {
            _logger = logger;
            _context = context; // Gán kết nối từ hệ thống vào biến cục bộ
        }

        public IActionResult Index()
        {
            var currentYear = System.DateTime.Now.Year;

            var model = new DashboardViewModel
            {
                TotalOrders = _context.Orders.Count(),
                TotalProducts = _context.Products.Count(),
                TotalCustomers = _context.Customers.Count(),
                TotalRevenue = _context.OrderDetails.Sum(od => od.Quantity * od.UnitPrice)
            };

            // Tính doanh thu theo từng tháng trong năm nay
            var ordersThisYear = _context.Orders
                .Include(o => o.OrderDetails)
                .Where(o => o.OrderDate.Year == currentYear)
                .ToList();

            for (int i = 1; i <= 12; i++)
            {
                var revenueMonth = ordersThisYear
                    .Where(o => o.OrderDate.Month == i)
                    .SelectMany(o => o.OrderDetails)
                    .Sum(od => od.Quantity * od.UnitPrice);
                
                model.MonthlyRevenue[i - 1] = revenueMonth;
            }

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