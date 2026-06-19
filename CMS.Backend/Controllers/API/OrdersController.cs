using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authentication.JwtBearer;

namespace CMS.Backend.Controllers.API
{
    [Route("api/Orders")]
    [ApiController]
    public class OrdersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrdersApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/Orders - Lấy tất cả đơn hàng kèm thông tin khách hàng
        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _context.Orders
                .Include(o => o.Customer)
                .OrderByDescending(o => o.OrderDate)
                .ToList();
            return Ok(orders);
        }

        // 2. GET: api/Orders/{id} - Lấy chi tiết đơn hàng kèm chi tiết sản phẩm
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var order = _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails)
                .FirstOrDefault(o => o.Id == id);

            if (order == null) return NotFound(new { message = "Không tìm thấy đơn hàng." });
            return Ok(order);
        }

        // DTO nhận từ Frontend React
        public class CreateOrderRequest
        {
            public string CustomerFullName { get; set; }
            public string CustomerEmail { get; set; }
            public string CustomerPhone { get; set; }
            public string CustomerAddress { get; set; }
            public string? Notes { get; set; }
            public string PaymentMethod { get; set; } = "COD"; // "COD" hoặc "VNPAY"
            public List<OrderItemDto> Items { get; set; }
        }

        public class OrderItemDto
        {
            public int ProductId { get; set; }
            public int Quantity { get; set; }
            public decimal UnitPrice { get; set; }
        }

        // 3. POST: api/Orders - Tạo đơn hàng mới từ React Frontend (yêu cầu JWT)
        [HttpPost]
        public IActionResult Create([FromBody] CreateOrderRequest request)
        {
            if (request == null || request.Items == null || request.Items.Count == 0)
                return BadRequest(new { message = "Đơn hàng không hợp lệ." });

            try
            {
                // Tìm hoặc tạo khách hàng
                var customer = _context.Customers.FirstOrDefault(c => c.Email == request.CustomerEmail);
                if (customer == null)
                {
                    customer = new Customer
                    {
                        FullName = request.CustomerFullName,
                        Email = request.CustomerEmail,
                        Phone = request.CustomerPhone,
                        Address = request.CustomerAddress,
                        Password = "default123" // Mật khẩu mặc định cho khách vãng lai
                    };
                    _context.Customers.Add(customer);
                    _context.SaveChanges();
                }

                // Tạo đơn hàng
                var order = new Order
                {
                    CustomerId = customer.Id,
                    OrderDate = System.DateTime.Now,
                    Status = 0, // Chờ duyệt
                    Notes = request.Notes
                };
                _context.Orders.Add(order);
                _context.SaveChanges();

                // Tạo chi tiết đơn hàng
                decimal totalAmount = 0;
                foreach (var item in request.Items)
                {
                    var detail = new OrderDetail
                    {
                        OrderId = order.Id,
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UnitPrice = item.UnitPrice
                    };
                    totalAmount += (item.Quantity * item.UnitPrice);
                    _context.OrderDetails.Add(detail);
                }
                _context.SaveChanges();

                if (request.PaymentMethod == "VNPAY")
                {
                    // Giả lập URL của Cổng thanh toán VNPay (Trỏ về React)
                    string vnpayUrl = $"http://localhost:3000/vnpay-sandbox?orderId={order.Id}&amount={totalAmount}";
                    return Ok(new { message = "Đang chuyển hướng tới VNPay...", orderId = order.Id, vnpayUrl = vnpayUrl });
                }

                return Ok(new { message = "Đặt hàng thành công!", orderId = order.Id });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Lỗi khi tạo đơn hàng: " + ex.Message });
            }
        }

        // 4. PUT: api/Orders/{id} - Cập nhật trạng thái đơn hàng
        [HttpPut("{id}")]
        public IActionResult UpdateStatus(int id, [FromBody] int status)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();

            order.Status = status;
            _context.SaveChanges();
            return Ok(new { message = "Đã cập nhật trạng thái đơn hàng thành công." });
        }

        // 4.1. GET: api/Orders/{id}/vnpay-callback - Callback thanh toán thành công
        [HttpGet("{id}/vnpay-callback")]
        public IActionResult VnPayCallback(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound(new { message = "Đơn hàng không tồn tại." });

            order.Status = 1; // 1 = Đã thanh toán
            _context.SaveChanges();
            return Ok(new { message = "Thanh toán thành công." });
        }

        // 5. DELETE: api/Orders/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();

            _context.Orders.Remove(order);
            _context.SaveChanges();
            return Ok(new { message = "Đã xóa đơn hàng." });
        }
    }
}