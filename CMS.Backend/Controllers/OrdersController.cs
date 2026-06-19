using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.Backend.Controllers
{
    public class OrdersController : Controller
    {
        private readonly ApplicationDbContext _context;

        public OrdersController(ApplicationDbContext context) => _context = context;

        // 1. Danh sách đơn hàng
        public async Task<IActionResult> Index()
        {
            var orders = await _context.Orders
                                       .Include(o => o.Customer)
                                       .OrderByDescending(o => o.OrderDate)
                                       .ToListAsync();
            return View(orders);
        }

        // 2. Edit trạng thái đơn hàng (GET)
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null) return NotFound();
            var order = await _context.Orders.FindAsync(id);
            if (order == null) return NotFound();
            return View(order);
        }

        // 3. Xử lý lưu trạng thái đơn hàng (POST)
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, Order model)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order == null) return NotFound();

            // Chỉ cập nhật các trường cần thiết để đảm bảo an toàn
            order.Status = model.Status;
            order.Notes = model.Notes;

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        // 4. Chi tiết đơn hàng và In hóa đơn (GET)
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null) return NotFound();
            
            var order = await _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Product) // Load thông tin sản phẩm
                .FirstOrDefaultAsync(m => m.Id == id);
                
            if (order == null) return NotFound();
            
            return View(order);
        }
    }
}