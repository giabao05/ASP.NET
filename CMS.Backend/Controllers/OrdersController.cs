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
        public async Task<IActionResult> Index(int? status, string search)
        {
            var query = _context.Orders
                                .Include(o => o.Customer)
                                .Include(o => o.OrderDetails) // Thêm OrderDetails để tính tổng tiền
                                .AsQueryable();

            if (status.HasValue && status.Value != -1)
            {
                query = query.Where(o => o.Status == status.Value);
            }

            if (!string.IsNullOrEmpty(search))
            {
                search = search.ToLower();
                query = query.Where(o => o.Id.ToString() == search || 
                                         (o.Customer != null && (o.Customer.FullName.ToLower().Contains(search) || 
                                                                 (o.Customer.Phone != null && o.Customer.Phone.Contains(search)))));
            }

            var orders = await query.OrderByDescending(o => o.OrderDate).ToListAsync();

            ViewBag.CurrentStatus = status ?? -1;
            ViewBag.CurrentSearch = search;

            return View(orders);
        }

        // Cập nhật trạng thái nhanh (Quick Update)
        [HttpPost]
        public async Task<IActionResult> QuickUpdateStatus(int id, int newStatus)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order == null) return NotFound(new { success = false, message = "Không tìm thấy đơn hàng." });

            // Ràng buộc logic cơ bản (Ví dụ: Đã hoàn thành/Hủy thì không thể lùi về Chờ duyệt)
            if (order.Status == 3 || order.Status == 4) 
            {
                TempData["ErrorMessage"] = "Không thể thay đổi trạng thái của đơn hàng đã Hoàn thành hoặc Đã hủy!";
                return RedirectToAction(nameof(Index));
            }

            order.Status = newStatus;
            await _context.SaveChangesAsync();

            TempData["SuccessMessage"] = $"Cập nhật trạng thái đơn hàng #{id} thành công!";
            return RedirectToAction(nameof(Index));
        }

        // 2. Edit trạng thái đơn hàng (GET)
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null) return NotFound();
            var order = await _context.Orders.FindAsync(id);
            if (order == null) return NotFound();
            
            ViewBag.CustomerId = new Microsoft.AspNetCore.Mvc.Rendering.SelectList(_context.Customers, "Id", "FullName", order.CustomerId);
            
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
            order.CustomerId = model.CustomerId;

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