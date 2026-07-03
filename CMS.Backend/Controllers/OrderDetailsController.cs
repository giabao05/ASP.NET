using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using System.Linq;

namespace CMS.Backend.Controllers
{
    public class OrderDetailsController : Controller
    {
        private readonly ApplicationDbContext _context;

        public OrderDetailsController(ApplicationDbContext context) => _context = context;

        // GET: OrderDetails
        public IActionResult Index(int? orderId)
        {
            var query = _context.OrderDetails
                                .Include(od => od.Order) // Lấy thông tin đơn hàng
                                .Include(od => od.Product) // Lấy thông tin sản phẩm
                                .AsQueryable();

            if (orderId.HasValue)
            {
                query = query.Where(od => od.OrderId == orderId.Value);
            }

            return View(query.ToList());
        }
    }
}